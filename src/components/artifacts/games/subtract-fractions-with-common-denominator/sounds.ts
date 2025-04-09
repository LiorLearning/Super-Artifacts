'use client'

const soundFiles = {
  drop: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/join.mp3',
  correct: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/join.mp3',
  wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/chocolate-break.mp3',
  complete: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/join.mp3',
};

const soundVolumes: { [key: string]: number } = {
  drop: 0.5,
  correct: 0.6,
  wrong: 0.4,
  complete: 0.8,
};

export const useSoundEffects = () => {
  const soundEffects = Object.entries(soundFiles).reduce((acc, [name, path]) => {
    const audio = new Audio(path);
    audio.volume = soundVolumes[name];
    acc[name as keyof typeof soundFiles] = {
      play: () => audio.play(),
      sound: audio
    };
    return acc;
  }, {} as {
    [K in keyof typeof soundFiles]: {
      play: () => Promise<void>,
      sound: HTMLAudioElement
    }
  });
  return soundEffects;
}; 