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
  bgm: 0.1,
  click: 0.3,
  path: 1,
  complete: 1,
  correct: 1,
  stepComplete: 0.8,
};

let bgmAudio: HTMLAudioElement;
let isMuted = false;
let wasPlayingBeforeMute = false;

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = soundVolumes.bgm;
}

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined' && !isMuted) {
      const playPromise = bgmAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log('Audio play failed:', e));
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
            playPromise.catch(e => console.log('Audio play failed:', e));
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
    return !isMuted; // Return new mute state
  },
  isMuted: () => isMuted,
  click: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.click);
      audio.volume = soundVolumes.click;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  path: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.path);
      audio.volume = soundVolumes.path;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  complete: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.complete);
      audio.volume = soundVolumes.complete;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  correct: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.correct);
      audio.volume = soundVolumes.correct;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  stepComplete: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.stepComplete);
      audio.volume = soundVolumes.stepComplete;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
};