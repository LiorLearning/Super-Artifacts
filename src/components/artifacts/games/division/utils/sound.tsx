export const soundFiles = {
  bgm: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/division/bgm.mp3',
  mouseclick: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/division/mouseclick.mp3',
  onselect: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/division/on select.mp3',
  ongroup: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/division/ongroup.mp3',
};

const soundVolumes: { [key: string]: number } = {
  bgm: 0.5,
  mouseclick: 1,
  onselect: 1,
  ongroup: 1,
};

let bgmAudio: HTMLAudioElement | undefined;

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = soundVolumes.bgm;
}

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined' && bgmAudio) {
      const playPromise = bgmAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log('Audio play failed:', e));
      }
    }
  },
  stopBgm: () => {
    if (typeof window !== 'undefined' && bgmAudio) {
      bgmAudio.pause();
      bgmAudio.currentTime = 0;
    }
  },
  mouseclick: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.mouseclick);
      audio.volume = soundVolumes.mouseclick;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  onselect: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.onselect);
      audio.volume = soundVolumes.onselect;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  ongroup: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.ongroup);
      audio.volume = soundVolumes.ongroup;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
};
