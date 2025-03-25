export const soundFiles = {
  // bgm: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/common-decimals/bgm.mp3',
  // correct: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/common-decimals/correct.mp3',
  // incorrect: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/common-decimals/incorrect.mp3',
  // chestopen: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/common-decimals/chestopen.mp3',
  // break: 'https://mathtutor-images.s3.us-east-1.amazonaws.com/games/sound/common-decimals/break.mp3',
};

const soundVolumes: { [key: string]: number } = {
  bgm: 0.5,
  correct: 1,
  incorrect: 1,
  chestopen: 1,
  break: 1,
};

let bgmAudio: HTMLAudioElement;

// if (typeof window !== 'undefined') {
//   bgmAudio = new Audio(soundFiles.bgm);
//   bgmAudio.loop = true;
//   bgmAudio.volume = soundVolumes.bgm;
// }

export const sounds = {
  // bgm: () => {
  //   if (typeof window !== 'undefined') {
  //     const playPromise = bgmAudio.play();
  //     if (playPromise !== undefined) {
  //       playPromise.catch(e => console.log('Audio play failed:', e));
  //     }
  //   }
  // },
  // stopBgm: () => {
  //   if (typeof window !== 'undefined') {
  //     bgmAudio.pause();
  //     bgmAudio.currentTime = 0;
  //   }
  // },
  // correct: () => {
  //   if (typeof window !== 'undefined') {
  //     const audio = new Audio(soundFiles.correct);
  //     audio.volume = soundVolumes.correct;
  //     audio.play().catch(e => console.log('Audio play failed:', e));
  //   }
  // },  
  // incorrect: () => {
  //   if (typeof window !== 'undefined') {
  //     const audio = new Audio(soundFiles.incorrect);  
  //     audio.volume = soundVolumes.incorrect;
  //     audio.play().catch(e => console.log('Audio play failed:', e));
  //   }
  // },
  // break: () => {
  //   if (typeof window !== 'undefined') {
  //     const audio = new Audio(soundFiles.break);
  //     audio.volume = soundVolumes.break;
  //     audio.play().catch(e => console.log('Audio play failed:', e));
  //   }
  // },
  // chestopen: () => {
  //   if (typeof window !== 'undefined') {
  //     const audio = new Audio(soundFiles.chestopen);
  //     audio.volume = soundVolumes.chestopen;
  //     audio.play().catch(e => console.log('Audio play failed:', e));
  //   }
  // }
}; 
