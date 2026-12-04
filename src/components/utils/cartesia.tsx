'use client';

import React, { createContext, useRef, ReactNode, useState, useContext, useEffect } from 'react';

interface AudioContextProps {
  isConnected: boolean;
  playAudio: (messageId: string, text: string, onComplete?: () => void) => void;
  stopAudio: (messageId?: string) => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
}

export const AudioContext = createContext<AudioContextProps | null>(null);

interface AudioProviderProps {
  children: ReactNode;
  clientId: string;
  setIsPlaying: (messageId: string, isPlaying: boolean) => void;
}

interface AudioState {
  audio: HTMLAudioElement;
  controller: AbortController | null;
  queue: { text: string; onComplete?: () => void }[];
  playing: boolean;
  // Web Audio API components for streaming
  audioContext?: AudioContext;
  gainNode?: GainNode;
  nextStartTime?: number;
  audioBuffers?: AudioBuffer[];
  sourceNodes?: AudioBufferSourceNode[];
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children, clientId, setIsPlaying }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    // Get initial volume from window.narrationVolume if it exists
    if (typeof window !== 'undefined' && (window as any).narrationVolume !== undefined) {
      return (window as any).narrationVolume;
    }
    return 1.0; // Default volume
  });
  const audioStatesRef = useRef<Record<string, AudioState>>({});
  const independentAudioRef = useRef<AudioState | null>(null);

  // Monitor volume changes from global controls
  useEffect(() => {
    const checkVolumeChange = () => {
      if (typeof window !== 'undefined' && (window as any).narrationVolume !== undefined) {
        const newVolume = (window as any).narrationVolume;
        if (newVolume !== volume) {
          setVolumeState(newVolume);
          updateAllGainNodes(newVolume);
        }
      }
    };

    const interval = setInterval(checkVolumeChange, 100); // Check every 100ms
    return () => clearInterval(interval);
  }, [volume]);

  const getAudioState = (messageId: string): AudioState => {
    if (!audioStatesRef.current[messageId]) {
      audioStatesRef.current[messageId] = {
        audio: new Audio(),
        controller: null,
        queue: [],
        playing: false,
        audioBuffers: [],
        sourceNodes: [],
      };
    }
    return audioStatesRef.current[messageId];
  };

  const getIndependentAudioState = (): AudioState => {
    if (!independentAudioRef.current) {
      independentAudioRef.current = {
        audio: new Audio(),
        controller: null,
        queue: [],
        playing: false,
        audioBuffers: [],
        sourceNodes: [],
      };
    }
    return independentAudioRef.current;
  };

  const stopOtherAudio = (currentMessageId: string) => {
    // Stop independent audio if it's playing
    if (independentAudioRef.current?.playing) {
      cleanupIndependentAudio();
    }
    
    Object.keys(audioStatesRef.current).forEach((id) => {
      if (id !== currentMessageId) cleanupAudioState(id);
    });
  };

  const stopAllMessageAudio = () => {
    Object.keys(audioStatesRef.current).forEach(cleanupAudioState);
  };

  const updateAllGainNodes = (newVolume: number) => {
    // Update gain nodes for all active audio states
    Object.values(audioStatesRef.current).forEach(state => {
      if (state.gainNode) {
        state.gainNode.gain.value = newVolume;
      }
    });
    
    // Update independent audio gain node
    if (independentAudioRef.current?.gainNode) {
      independentAudioRef.current.gainNode.gain.value = newVolume;
    }
  };

  const cleanupAudioState = (messageId: string) => {
    const state = audioStatesRef.current[messageId];
    if (!state) return;

    try {
      // Safely abort the controller only if it exists and is not already aborted
      if (state.controller && !state.controller.signal.aborted) {
        state.controller.abort();
      }
      state.controller = null;

      // Clean up Web Audio API components
      if (state.sourceNodes) {
        state.sourceNodes.forEach(node => {
          try {
            node.stop();
            node.disconnect();
          } catch (e) {
            // Node might already be stopped
          }
        });
        state.sourceNodes = [];
      }

      if (state.gainNode) {
        state.gainNode.disconnect();
        state.gainNode = undefined;
      }

      if (state.audioContext && state.audioContext.state !== 'closed') {
        state.audioContext.close();
        state.audioContext = undefined;
      }

      if (state.audio) {
        state.audio.onended = null;
        state.audio.onerror = null;
        state.audio.pause();
        // Revoke object URL if it exists
        if (state.audio.src && state.audio.src.startsWith('blob:')) {
          URL.revokeObjectURL(state.audio.src);
        }
        state.audio.src = '';
        state.audio.load();
      }

      state.queue = [];
      state.playing = false;
      state.audioBuffers = [];
      state.nextStartTime = undefined;
      setIsPlaying(messageId, false);
    } catch (error) {
      console.error(`Error cleaning up audio state for ${messageId}:`, error);
    }
  };

  const cleanupIndependentAudio = () => {
    const state = independentAudioRef.current;
    if (!state) return;

    try {
      if (state.controller && !state.controller.signal.aborted) {
        state.controller.abort();
      }
      state.controller = null;

      // Clean up Web Audio API components
      if (state.sourceNodes) {
        state.sourceNodes.forEach(node => {
          try {
            node.stop();
            node.disconnect();
          } catch (e) {
            // Node might already be stopped
          }
        });
        state.sourceNodes = [];
      }

      if (state.gainNode) {
        state.gainNode.disconnect();
        state.gainNode = undefined;
      }

      if (state.audioContext && state.audioContext.state !== 'closed') {
        state.audioContext.close();
        state.audioContext = undefined;
      }

      if (state.audio) {
        state.audio.onended = null;
        state.audio.onerror = null;
        state.audio.pause();
        // Revoke object URL if it exists
        if (state.audio.src && state.audio.src.startsWith('blob:')) {
          URL.revokeObjectURL(state.audio.src);
        }
        state.audio.src = '';
        state.audio.load();
      }

      state.queue = [];
      state.playing = false;
      state.audioBuffers = [];
      state.nextStartTime = undefined;
    } catch (error) {
      console.error('Error cleaning up independent audio state:', error);
    }
  };

  const processQueue = async (messageId: string) => {
    const state = audioStatesRef.current[messageId];
    if (!state || state.queue.length === 0) {
      cleanupAudioState(messageId);
      return;
    }
    const nextItem = state.queue.shift()!;
    await startAudioPlayback(messageId, nextItem.text, nextItem.onComplete);
  };

  const initializeWebAudio = async (state: AudioState) => {
    if (!state.audioContext) {
      state.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      state.gainNode = state.audioContext.createGain();
      state.gainNode.gain.value = volume; // Set initial volume
      state.gainNode.connect(state.audioContext.destination);
      state.nextStartTime = state.audioContext.currentTime;
      state.audioBuffers = [];
      state.sourceNodes = [];
    }
    
    // Ensure audio context is running
    if (state.audioContext.state === 'suspended') {
      await state.audioContext.resume();
    }
  };

  const playAudioBuffer = (state: AudioState, audioBuffer: AudioBuffer) => {
    if (!state.audioContext || !state.gainNode) return;

    const source = state.audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(state.gainNode);

    // Schedule the audio to play at the right time
    const startTime = Math.max(state.audioContext.currentTime, state.nextStartTime || 0);
    source.start(startTime);
    
    // Update next start time
    state.nextStartTime = startTime + audioBuffer.duration;
    
    // Keep track of source nodes for cleanup
    if (!state.sourceNodes) state.sourceNodes = [];
    state.sourceNodes.push(source);

    // Clean up finished source nodes
    source.onended = () => {
      source.disconnect();
      if (state.sourceNodes) {
        const index = state.sourceNodes.indexOf(source);
        if (index > -1) {
          state.sourceNodes.splice(index, 1);
        }
      }
    };
  };

  const processAudioChunk = async (state: AudioState, chunk: Uint8Array, isLast: boolean = false) => {
    if (!state.audioContext) return;

    try {
      // For raw PCM format, we can create audio buffers directly
      const sampleRate = 44100;
      const channels = 1; // Mono audio
      const bytesPerSample = 4; // 32-bit float
      const samplesPerChunk = chunk.length / bytesPerSample;
      
      // Create AudioBuffer from raw PCM data
      const audioBuffer = state.audioContext.createBuffer(channels, samplesPerChunk, sampleRate);
      const channelData = audioBuffer.getChannelData(0);
      
      // Convert bytes to float32 values
      const dataView = new DataView(chunk.buffer, chunk.byteOffset, chunk.byteLength);
      for (let i = 0; i < samplesPerChunk; i++) {
        channelData[i] = dataView.getFloat32(i * bytesPerSample, true); // little-endian
      }
      
      if (audioBuffer && audioBuffer.duration > 0) {
        playAudioBuffer(state, audioBuffer);
      }
    } catch (error) {
      console.error('🎵 Error processing PCM audio chunk:', error);
      // If individual chunk processing fails, we'll fall back to collecting chunks
      if (!state.audioBuffers) state.audioBuffers = [];
      state.audioBuffers.push(chunk as any); // Store for fallback
    }
  };

  const startAudioPlayback = async (messageId: string, text: string, onComplete?: () => void) => {
    if (!text.trim()) {
      onComplete?.();
      return;
    }

    const state = getAudioState(messageId);
    if (state.playing) {
      state.queue.push({ text, onComplete });
      return;
    }
    state.playing = true;
    setIsPlaying(messageId, true);
    setIsConnected(true);

    // Initialize Web Audio API
    await initializeWebAudio(state);

    state.controller = new AbortController();
    try {
      // Use default voice ID - you can change this to your preferred Cartesia voice
      const voiceId = "da69d796-4603-4419-8a95-293bfc5679eb"; // Default Cartesia voice
      
      // Get the speed setting from localStorage
      const savedSpeed = localStorage.getItem('audioSpeed') || 'medium';
      // Map speed settings to numerical values
      const speedValue = {
        'slow': 0.8,
        'medium': 1.0,
        'fast': 1.2
      }[savedSpeed] || 1.0;
      
      const response = await fetch('/api/textToSpeech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text, 
          voiceId, 
          speed: speedValue,
          clientId // Include clientId if your API needs it
        }),
        signal: state.controller.signal,
      });

      if (!response.ok) throw new Error(`Server error ${response.status}: ${response.statusText}`);
      if (!response.body) throw new Error('No response body from server');

      // Stream and process audio chunks as they arrive
      const reader = response.body.getReader();
      let chunkBuffer = new Uint8Array(0);
      const chunkSize = 4096; // Process in 4KB chunks for smooth streaming
      
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          // Append new data to buffer
          const newBuffer = new Uint8Array(chunkBuffer.length + value.length);
          newBuffer.set(chunkBuffer);
          newBuffer.set(value, chunkBuffer.length);
          chunkBuffer = newBuffer;

          // Process complete chunks (multiples of 4 bytes for 32-bit float PCM)
          while (chunkBuffer.length >= chunkSize && chunkBuffer.length % 4 === 0) {
            const processChunk = chunkBuffer.slice(0, chunkSize);
            chunkBuffer = chunkBuffer.slice(chunkSize);
            
            await processAudioChunk(state, processChunk);
          }
        }

        // Process any remaining data
        if (chunkBuffer.length > 0 && chunkBuffer.length % 4 === 0) {
          await processAudioChunk(state, chunkBuffer, true);
        }

        // Set up completion handler
        if (state.audioContext && state.nextStartTime) {
          const totalDuration = state.nextStartTime - state.audioContext.currentTime;
          setTimeout(() => {
            onComplete?.();
            processQueue(messageId);
          }, totalDuration * 1000 + 100); // Add small buffer
        }

      } finally {
        reader.releaseLock();
      }

    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error(`🎵 Error in streaming audio playback for ${messageId}:`, error);
      }
      onComplete?.();
      cleanupAudioState(messageId);
    }
  };

  /**
   * Initiates audio playback for a specific message.
   * @param messageId Unique identifier for the message.
   * @param text Text to be converted to speech.
   * @param onComplete Optional callback to be executed when audio playback is complete.
   */
  const playAudio = (messageId: string, text: string, onComplete?: () => void) => {
    // Stop independent audio if it's playing
    if (independentAudioRef.current?.playing) {
      cleanupIndependentAudio();
    }
    
    stopOtherAudio(messageId);
    startAudioPlayback(messageId, text, onComplete);
  };

  /**
   * Stops audio playback for a specific message or all messages.
   * @param messageId Optional message ID to stop. If not provided, stops all audio.
   */
  const stopAudio = (messageId?: string) => {
    try {
      // Always stop independent audio
      cleanupIndependentAudio();
      
      if (messageId) {
        cleanupAudioState(messageId);
      } else {
        // If no messageId is provided, stop all audio
        Object.keys(audioStatesRef.current).forEach(cleanupAudioState);
      }
      setIsConnected(false);
    } catch (error) {
      console.error('Error in stopAudio:', error);
    }
  };

  /**
   * Sets the volume for all audio playback.
   * @param newVolume Volume level from 0.0 (muted) to 1.0 (full volume).
   */
  const setVolume = (newVolume: number) => {
    // Clamp volume between 0.0 and 1.0
    const clampedVolume = Math.max(0.0, Math.min(1.0, newVolume));
    setVolumeState(clampedVolume);
    
    // Update window.narrationVolume for global access
    if (typeof window !== 'undefined') {
      (window as any).narrationVolume = clampedVolume;
    }
    
    // Update all gain nodes immediately
    updateAllGainNodes(clampedVolume);
  };

  /**
   * Gets the current volume level.
   * @returns Current volume level from 0.0 to 1.0.
   */
  const getVolume = (): number => {
    return volume;
  };

  return (
    <AudioContext.Provider
      value={{
        isConnected,
        playAudio,
        stopAudio,
        setVolume,
        getVolume,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
};