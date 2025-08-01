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

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = bgmVolume;
  
  // Initialize global audio controls immediately
  (window as any).globalAudioControls = {
    musicVolume: bgmVolume,
    mutedState: isMuted,
    setMusicVolume: (volume: number) => {
      sounds.setBgmVolume(volume);
      (window as any).globalAudioControls.musicVolume = volume;
      console.log('🎵 Music volume set to:', volume);
    },
    setMuted: (muted: boolean) => {
      (window as any).globalAudioControls.mutedState = muted;
      console.log('🎵 Muted set to:', muted);
    },
    getMusicVolume: () => (window as any).globalAudioControls.musicVolume,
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
    if (isMuted) {
      sounds.unmuteBgm();
    } else {
      sounds.muteBgm();
    }
    return isMuted; // Return the new mute state (after toggle)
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