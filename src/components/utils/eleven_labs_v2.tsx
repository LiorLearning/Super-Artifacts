import React, { useState, useRef, createContext, ReactNode, useContext, useEffect } from 'react';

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
  mediaSource: MediaSource | null;
  queue: { text: string; onComplete?: () => void }[];
  playing: boolean;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children, clientId, setIsPlaying }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    // Initialize with narration volume from global controls
    const getCurrentNarrationVolume = () => {
      if (typeof window !== 'undefined') {
        const globalControls = (window as any).globalAudioControls;
        if (globalControls && globalControls.getNarrationVolume) {
          return globalControls.getNarrationVolume();
        }
        if ((window as any).narrationVolume !== undefined) {
          return (window as any).narrationVolume;
        }
      }
      return 1.0; // Default volume
    };
    return getCurrentNarrationVolume();
  });
  const audioStatesRef = useRef<Record<string, AudioState>>({});
  const currentMessageIdRef = useRef<string | null>(null);

  // Monitor volume and mute changes from global controls
  useEffect(() => {
    const checkVolumeAndMuteChanges = () => {
      if (typeof window !== 'undefined') {
        const globalControls = (window as any).globalAudioControls;
        let newVolume = volume;
        let isMuted = false;

        // Get current narration volume
        if (globalControls && globalControls.getNarrationVolume) {
          newVolume = globalControls.getNarrationVolume();
        } else if ((window as any).narrationVolume !== undefined) {
          newVolume = (window as any).narrationVolume;
        }

        // Get current mute state
        if (globalControls && globalControls.isMuted) {
          isMuted = globalControls.isMuted();
        }

        // Apply mute state to volume
        const effectiveVolume = isMuted ? 0 : newVolume;

        // Update volume if changed
        if (effectiveVolume !== volume) {
          console.log('🗣️ ElevenLabs volume changed from', volume, 'to', effectiveVolume, '(muted:', isMuted, ')');
          setVolumeState(effectiveVolume);
          
          // Update all existing audio elements
          Object.values(audioStatesRef.current).forEach(state => {
            if (state.audio) {
              state.audio.volume = effectiveVolume;
              console.log('🗣️ Updated audio element volume to:', effectiveVolume);
            }
          });
        }
      }
    };

    const interval = setInterval(checkVolumeAndMuteChanges, 100); // Check every 100ms
    return () => clearInterval(interval);
  }, [volume]);

  // Get or create audio state for a message
  const getAudioState = (messageId: string): AudioState => {
    if (!audioStatesRef.current[messageId]) {
      const audio = new Audio();
      
      // Get current effective volume (considering mute state)
      let effectiveVolume = volume;
      if (typeof window !== 'undefined') {
        const globalControls = (window as any).globalAudioControls;
        if (globalControls && globalControls.isMuted && globalControls.isMuted()) {
          effectiveVolume = 0;
        }
      }
      
      audio.volume = effectiveVolume;
      console.log('🗣️ Creating new ElevenLabs audio element with volume:', effectiveVolume, 'for message:', messageId);
      
      audioStatesRef.current[messageId] = {
        audio,
        controller: null,
        mediaSource: null,
        queue: [],
        playing: false,
      };
    }
    return audioStatesRef.current[messageId];
  };

  // Stop any audio playing for other messages
  const stopOtherAudio = (currentMessageId: string) => {
    Object.keys(audioStatesRef.current).forEach((id) => {
      if (id !== currentMessageId) cleanupAudioState(id);
    });
  };

  // Clean up audio state when playback is stopped or completed
  const cleanupAudioState = (messageId: string) => {
    const state = audioStatesRef.current[messageId];
    if (!state) return;

    try {
      // Safely abort the controller only if it exists and is not already aborted
      if (state.controller && !state.controller.signal.aborted) {
        state.controller.abort();
      }
      state.controller = null;

      if (state.audio) {
        state.audio.onended = null;
        state.audio.onerror = null;
        state.audio.pause();
        state.audio.src = '';
        state.audio.load();
      }

      if (state.mediaSource?.readyState === 'open') {
        try {
          state.mediaSource.endOfStream();
        } catch (e) {
          console.warn('Error ending media stream:', e);
        }
      }

      state.queue = [];
      state.playing = false;
      setIsPlaying(messageId, false);

      if (currentMessageIdRef.current === messageId) {
        currentMessageIdRef.current = null;
      }
    } catch (error) {
      console.error(`Error cleaning up audio state for ${messageId}:`, error);
    }
  };

  // Process the next item in the queue
  const processQueue = async (messageId: string) => {
    const state = audioStatesRef.current[messageId];
    if (!state || state.queue.length === 0) {
      cleanupAudioState(messageId);
      return;
    }
    
    const nextItem = state.queue.shift()!;
    await startAudioPlayback(messageId, nextItem.text, nextItem.onComplete);
  };

  // Start audio playback for a message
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

    state.controller = new AbortController();
    try {
      // Get the selected voice from localStorage or use default
      const voiceId = "cgSgspJ2msm6clMCkdW9"; // Jessica
      
      const response = await fetch('/api/textToSpeech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text, 
          voiceId,
          clientId // Include clientId if your API needs it
        }),
        signal: state.controller.signal,
      });

      if (!response.ok) throw new Error(`Server error ${response.status}: ${response.statusText}`);
      if (!response.body) throw new Error('No response body from server');

      state.mediaSource = new MediaSource();
      state.audio.src = URL.createObjectURL(state.mediaSource);

      state.audio.onended = () => {
        onComplete?.();
        processQueue(messageId);
      };
      
      state.audio.onerror = (e) => {
        console.error('Playback error:', e);
        onComplete?.();
        cleanupAudioState(messageId);
      };

      state.mediaSource.addEventListener('sourceopen', async () => {
        const mimeCodec = 'audio/mpeg';
        let sourceBuffer;
        
        try {
          sourceBuffer = state.mediaSource!.addSourceBuffer(mimeCodec);
        } catch (e) {
          console.error('Failed to create source buffer:', e);
          onComplete?.();
          cleanupAudioState(messageId);
          return;
        }

        const reader = response.body!.getReader();
        
        const pump = async () => {
          try {
            const { done, value } = await reader.read();
            if (done) {
              state.mediaSource!.endOfStream();
              return;
            }
            
            sourceBuffer.appendBuffer(value);
            sourceBuffer.addEventListener('updateend', pump, { once: true });
          } catch (err) {
            if (err instanceof Error && err.name !== 'AbortError') {
              console.error('Stream read error:', err);
            }
            onComplete?.();
            cleanupAudioState(messageId);
          }
        };
        
        pump();
      });

      await state.audio.play();
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error(`Error playing audio for ${messageId}:`, error);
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
    currentMessageIdRef.current = messageId;
    stopOtherAudio(messageId);
    startAudioPlayback(messageId, text, onComplete);
  };

  /**
   * Stops audio playback for a specific message or all messages.
   * @param messageId Optional message ID to stop. If not provided, stops all audio.
   */
  const stopAudio = (messageId?: string) => {
    try {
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
    console.log('🗣️ ElevenLabs setVolume called with:', newVolume, 'clamped to:', clampedVolume);
    setVolumeState(clampedVolume);
    
    // Update global narration volume
    if (typeof window !== 'undefined') {
      (window as any).narrationVolume = clampedVolume;
      const globalControls = (window as any).globalAudioControls;
      if (globalControls && globalControls.setNarrationVolume) {
        globalControls.setNarrationVolume(clampedVolume);
      }
    }
    
    // Update volume for all existing audio elements (considering mute state)
    Object.values(audioStatesRef.current).forEach(state => {
      if (state.audio) {
        let effectiveVolume = clampedVolume;
        if (typeof window !== 'undefined') {
          const globalControls = (window as any).globalAudioControls;
          if (globalControls && globalControls.isMuted && globalControls.isMuted()) {
            effectiveVolume = 0;
          }
        }
        state.audio.volume = effectiveVolume;
        console.log('🗣️ Updated existing audio element volume to:', effectiveVolume);
      }
    });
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