// pages/api/textToSpeech.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import MathMLConverter from '@/lib/speech/mathml';
import { removeEmojis } from '@/lib/speech/remove_emoji';
import { removeImages } from '@/lib/speech/remove_image';

const mathml = new MathMLConverter();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text, voiceId, speed = 'normal' } = req.body;

  let refinedText = removeImages(text);
  refinedText = removeEmojis(refinedText);
  refinedText = mathml.convert_to_speech(refinedText);
  
  if (!refinedText || !voiceId) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    let attempts = 0;
    const maxAttempts = 3;
    let lastError: any;

    while (attempts < maxAttempts) {
      try {
        // Call Cartesia TTS API
        const requestPayload = {
          transcript: refinedText,
          model_id: 'sonic-2',
          voice: {
            mode: 'id',
            id: voiceId
          },
          output_format: {
            container: 'raw',
            encoding: 'pcm_f32le',
            sample_rate: 44100
          }
        };

        const response = await fetch('https://api.cartesia.ai/tts/bytes', {
          method: 'POST',
          headers: {
            'Cartesia-Version': '2024-11-13',
            'X-API-Key': process.env.CARTESIA_API_KEY!,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestPayload),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.log('Error response:', errorText);
          throw new Error(`Cartesia API error: ${response.status} ${response.statusText} - ${errorText}`);
        }

        // Set up headers for a streaming response
        res.writeHead(200, {
          'Content-Type': 'audio/pcm',
          'Transfer-Encoding': 'chunked',
        });

        // Stream the response body
        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('No response body');
        }

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            res.write(value);
          }
        } finally {
          reader.releaseLock();
        }

        res.end();
        return; // Success - exit the function
      } catch (error) {
        lastError = error;
        attempts++;
        if (attempts < maxAttempts) {
          // Wait with exponential backoff (1s, 2s, 4s)
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempts - 1) * 1000));
          console.log(`Retry attempt ${attempts} of ${maxAttempts}`);
        }
      }
    }
    
    // If we get here, all retries failed
    console.error('Error generating audio after retries:', lastError);
    res.status(500).json({ error: 'Internal Server Error' });
  } catch (error) {
    console.error('Error generating audio:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}