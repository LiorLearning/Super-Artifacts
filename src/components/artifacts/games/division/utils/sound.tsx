export const soundFiles = {
  correct: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/common-decimals/correct.mp3',
  incorrect: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/common-decimals/incorrect.mp3',
  break: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/common-decimals/break.mp3',
  drop: '/sounds/DragAndDrop.mp3',
};

function playSound(url: string) {
  if (typeof window === 'undefined') return;

  const audio = new Audio(url);
  audio.play().catch((error) => console.warn('Division audio play failed:', error));
}

export const sounds = {
  correct: () => playSound(soundFiles.correct),
  incorrect: () => playSound(soundFiles.incorrect),
  break: () => playSound(soundFiles.break),
  drop: () => playSound(soundFiles.drop),
};
