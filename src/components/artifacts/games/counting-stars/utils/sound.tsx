export const soundFiles = {
  // BGM from sound-train
  bgm: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/bgm.mp3',
  // Button click from sound-train
  click: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/click.mp3',
  // Local counting stars sounds - now in public directory
  path: '/counting-stars-assets/sound/path.mp3',
  complete: '/counting-stars-assets/sound/complete.mp3',
  correct: '/counting-stars-assets/sound/correct.mp3',
  stepComplete: '/counting-stars-assets/sound/step-complete.mp3',
};

const soundVolumes: { [key: string]: number } = {
  // between 0 and 1
  bgm: 0.5,
  click: 0.3,
  path: 1,
  complete: 1,
  correct: 1,
  stepComplete: 0.8,
};

let bgmAudio: HTMLAudioElement;
let isMuted = false;
let wasPlayingBeforeMute = false;
let bgmVolume = soundVolumes.bgm; // Track BGM volume separately
let narrationVolume = 1.0; // Track narration volume separately (0.0 to 1.0)

// Simple subscription mechanism for volume/mute changes
const subscribers: Array<(changes: { volume?: number; muted?: boolean }) => void> = [];

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = bgmVolume;
  
  // Initialize global audio controls immediately
  (window as any).globalAudioControls = {
    musicVolume: bgmVolume,
    narrationVolume: narrationVolume,
    mutedState: isMuted,
    setMusicVolume: (volume: number) => {
      sounds.setBgmVolume(volume);
      (window as any).globalAudioControls.musicVolume = volume;
      console.log('🎵 Music volume set to:', volume);
    },
    setNarrationVolume: (volume: number) => {
      sounds.setNarrationVolume(volume);
      (window as any).globalAudioControls.narrationVolume = volume;
      console.log('🗣️ Narration volume set to:', volume);
    },
    setMuted: (muted: boolean) => {
      (window as any).globalAudioControls.mutedState = muted;
      console.log('🎵 Muted set to:', muted);
      
      // Actually apply mute/unmute to BGM
      if (muted) {
        sounds.muteBgm();
      } else {
        sounds.unmuteBgm();
      }
    },
    getMusicVolume: () => (window as any).globalAudioControls.musicVolume,
    getNarrationVolume: () => (window as any).globalAudioControls.narrationVolume,
    isMuted: () => (window as any).globalAudioControls.mutedState,
  };
}

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined' && !isMuted) {
      const playPromise = bgmAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {});
      }
    }
  },
  stopBgm: () => {
    if (typeof window !== 'undefined') {
      bgmAudio.pause();
      bgmAudio.currentTime = 0;
    }
  },
  muteBgm: () => {
    if (typeof window !== 'undefined') {
      if (!isMuted) {
        wasPlayingBeforeMute = !bgmAudio.paused;
        bgmAudio.pause();
        isMuted = true;
      }
    }
  },
  unmuteBgm: () => {
    if (typeof window !== 'undefined') {
      if (isMuted) {
        isMuted = false;
        if (wasPlayingBeforeMute) {
          const playPromise = bgmAudio.play();
          if (playPromise !== undefined) {
            playPromise.catch(e => {});
          }
        }
      }
    }
  },
  toggleMute: () => {
    const newMuteState = !isMuted;
    console.log('🎵 Toggling mute from', isMuted, 'to', newMuteState);
    
    if (newMuteState) {
      sounds.muteBgm();
    } else {
      sounds.unmuteBgm();
    }
    
    // Update global controls
    if (typeof window !== 'undefined' && (window as any).globalAudioControls) {
      (window as any).globalAudioControls.mutedState = newMuteState;
    }
    
    // Notify subscribers
    sounds.notifySubscribers({ muted: newMuteState });
    
    return newMuteState; // Return the new mute state
  },
  isMuted: () => isMuted,
  setBgmVolume: (volume: number) => {
    // Ensure volume is between 0 and 1
    const clampedVolume = Math.max(0, Math.min(1, volume));
    bgmVolume = clampedVolume;
    
    console.log('🎵 setBgmVolume called with:', volume, 'clamped to:', clampedVolume);
    
    if (typeof window !== 'undefined' && bgmAudio) {
      bgmAudio.volume = clampedVolume;
      console.log('🎵 BGM audio volume set to:', bgmAudio.volume);
    }
  },
  getBgmVolume: () => bgmVolume,
  setNarrationVolume: (volume: number) => {
    // Ensure volume is between 0 and 1
    const clampedVolume = Math.max(0, Math.min(1, volume));
    const previousVolume = narrationVolume;
    narrationVolume = clampedVolume;
    
    console.log('🗣️ setNarrationVolume called with:', volume, 'clamped to:', clampedVolume, 'previous:', previousVolume);
    
    // Update volume for any narration audio context if it exists
    if (typeof window !== 'undefined') {
      // This will be used by the text-to-speech system
      (window as any).narrationVolume = clampedVolume;
      console.log('🗣️ Updated window.narrationVolume to:', clampedVolume);
      
      // Trigger any audio providers listening for volume changes
      const event = new CustomEvent('narrationVolumeChanged', { 
        detail: { 
          volume: clampedVolume, 
          previousVolume: previousVolume 
        } 
      });
      window.dispatchEvent(event);
    }
    
    // Notify subscribers
    sounds.notifySubscribers({ volume: clampedVolume });
  },
  getNarrationVolume: () => {
    console.log('🗣️ getNarrationVolume called, returning:', narrationVolume);
    return narrationVolume;
  },
  // Subscription mechanism for volume/mute changes
  subscribe: (callback: (changes: { volume?: number; muted?: boolean }) => void) => {
    subscribers.push(callback);
    console.log('🔔 New subscriber added, total subscribers:', subscribers.length);
    return () => {
      const index = subscribers.indexOf(callback);
      if (index > -1) {
        subscribers.splice(index, 1);
        console.log('🔔 Subscriber removed, total subscribers:', subscribers.length);
      }
    };
  },
  notifySubscribers: (changes: { volume?: number; muted?: boolean }) => {
    console.log('🔔 Notifying', subscribers.length, 'subscribers of changes:', changes);
    subscribers.forEach(callback => {
      try {
        callback(changes);
      } catch (error) {
        console.error('🔔 Error in subscriber callback:', error);
      }
    });
  },
  click: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.click);
      audio.volume = soundVolumes.click;
      audio.play().catch(e => {});
    }
  },
  path: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.path);
      audio.volume = soundVolumes.path;
      audio.play().catch(e => {});
    }
  },
  complete: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.complete);
      audio.volume = soundVolumes.complete;
      audio.play().catch(e => {});
    }
  },
  correct: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.correct);
      audio.volume = soundVolumes.correct;
      audio.play().catch(e => {});
    }
  },
  stepComplete: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.stepComplete);
      audio.volume = soundVolumes.stepComplete;
      audio.play().catch(e => {});
    }
  },
};