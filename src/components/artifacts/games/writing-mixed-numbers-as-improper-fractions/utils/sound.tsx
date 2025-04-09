export const soundFiles = {
  join: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/join.mp3',
  correct: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/CorrectAnswer2.mp3',
  Drag: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/DragAndDrop.mp3',
  Knife: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/KnifeCut.mp3',
  LevelComplete: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/LevelComplete.mp3',
  PartComplete: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/PartComplete.mp3'
};

const soundVolumes: { [key: string]: number } = {
  join: 0.7,
  correct: 0.7,
  Drag: 0.7,
  Knife: 0.7,
  LevelComplete: 0.7,
  PartComplete: 0.7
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