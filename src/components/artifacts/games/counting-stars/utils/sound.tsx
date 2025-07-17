export const soundFiles = {
  // BGM from sound-train
  bgm: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/bgm.mp3',
  // Button click from sound-train
  click: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/click.mp3',
  // Local counting stars sounds
  path: '/counting-stars-assets/sound/path.mp3',
  complete: '/counting-stars-assets/sound/complete.mp3',
};

const soundVolumes: { [key: string]: number } = {
  // between 0 and 1
  bgm: 0.2,
  click: 0.6,
  path: 0.7,
  complete: 0.8,
};

let bgmAudio: HTMLAudioElement;

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = soundVolumes.bgm;
}

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined') {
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
};