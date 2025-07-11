
export const soundFiles = {
  click: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiply-mono-with-bino/click.mp3',
  correct: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiply-mono-with-bino/correct.mp3',
  drop: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiply-mono-with-bino/drop.mp3',
  wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/multiply-mono-with-bino/wrong.mp3',
};

const soundVolumes: { [key: string]: number } = {
  click: 1,
  correct: 1,
  drop: 1,
  wrong: 1,
};


export const sounds = {
  click: () => {
    if (typeof window !== 'undefined') {
      const playPromise = new Audio(soundFiles.click).play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log('Audio play failed:', e));
      }
    }
  },  
  correct: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.correct);
      audio.volume = soundVolumes.correct;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  drop: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.drop);
      audio.volume = soundVolumes.drop;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wrong);
      audio.volume = soundVolumes.wrong;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}; 
