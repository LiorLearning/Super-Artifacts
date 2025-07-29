// pages/api/textToSpeech.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import { ElevenLabsClient } from 'elevenlabs';
import MathMLConverter from '@/lib/speech/mathml';
import { removeEmojis } from '@/lib/speech/remove_emoji';
import { removeImages } from '@/lib/speech/remove_image';
import { addSentencePauses } from '@/lib/speech/add_sentence_pauses';

const mathml = new MathMLConverter();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text, voiceId } = req.body;

  let refinedText = removeImages(text);
  refinedText = removeEmojis(refinedText);
  refinedText = mathml.convert_to_speech(refinedText);
  refinedText = addSentencePauses(refinedText); // Add sentence pauses for better flow
  
  if (!refinedText || !voiceId) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    // Initialize ElevenLabs client with your secure API key.
    const client = new ElevenLabsClient({ apiKey: process.env.ELEVENLABS_API_KEY! });

    const audioStream = await client.textToSpeech.convertAsStream(voiceId, {
      text: refinedText,
      model_id: 'eleven_turbo_v2_5',
      language_code: 'en',
      voice_settings: {
        speed: 0.8,  // Slowed down from 0.95 to 0.8 for better comprehension
        similarity_boost: 0.75,
        stability: 0.6,
        style: 0.3,
        use_speaker_boost: true,
      }
    });

    // Set up headers for a streaming response.
    res.writeHead(200, {
      'Content-Type': 'audio/mpeg', // Adjust the MIME type if needed.
      'Transfer-Encoding': 'chunked',
    });

    // Write each chunk as soon as it arrives.
    for await (const chunk of audioStream) {
      res.write(chunk);
    }
    res.end();
  } catch (error) {
    console.error('Error generating audio:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}