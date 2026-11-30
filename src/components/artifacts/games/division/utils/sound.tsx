export const soundFiles = {
  correct: '/sounds/CorrectAnswer2.mp3',
  break: '/sounds/chocolate-break.mp3',
  drop: '/sounds/DragAndDrop.mp3',
};

function playSound(url: string) {
  if (typeof window === 'undefined') return;

  const audio = new Audio(url);
  audio.play().catch((error) => console.warn('Division audio play failed:', error));
}

function playIncorrect() {
  if (typeof window === 'undefined') return;

  const context = new AudioContext();
  const tone = context.createOscillator();
  const volume = context.createGain();
  const now = context.currentTime;

  tone.type = 'sine';
  tone.frequency.setValueAtTime(392, now);
  tone.frequency.setValueAtTime(294, now + 0.16);
  volume.gain.setValueAtTime(0.12, now);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
  tone.connect(volume).connect(context.destination);
  tone.start(now);
  tone.stop(now + 0.32);
  tone.onended = () => { void context.close(); };
}

export const sounds = {
  correct: () => playSound(soundFiles.correct),
  incorrect: playIncorrect,
  break: () => playSound(soundFiles.break),
  drop: () => playSound(soundFiles.drop),
};
