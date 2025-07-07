
export const soundFiles = {
  bgm:'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiplying-2-digits-by-1-digit-with-partial-products/bgm.mp3',
  right: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiplying-2-digits-by-1-digit-with-partial-products/right.mp3',
};

const soundVolumes: { [key: string]: number } = {
  //between 0 and 1
  bgm: 0.5,
  right: 1, 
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
  right: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.right);
      audio.volume = soundVolumes.right;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}; 
