export const soundFiles = {
  complete: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/multiplying-2-digits-by-1-digit-with-partial-products/complete.mp3',
  right: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/multiplying-2-digits-by-1-digit-with-partial-products/right.mp3',
  wrong: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/multiplying-2-digits-by-1-digit-with-partial-products/wrong.mp3',
  wronginput: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/multiplying-2-digits-by-1-digit-with-partial-products/wronginput.mp3',
};

const soundVolumes: { [key: string]: number } = {
  complete: 1,
  right: 1, 
  wrong: 1,
  wronginput: 1,
};

export const sounds = {

  complete: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.complete);
      audio.volume = soundVolumes.complete;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },  
  right: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.right);
      audio.volume = soundVolumes.right;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wrong);  
      audio.volume = soundVolumes.wrong;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  wronginput: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wronginput);
      audio.volume = soundVolumes.wronginput;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}; 
