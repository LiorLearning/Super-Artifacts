import { Sun } from "lucide-react";

export const soundFiles = {
  actor: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/actor.mp3',
  alligator: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/alligator.mp3',
  apple: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/apple.mp3',
  astronaut: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/astronaut.mp3',
  bgm: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/bgm.mp3',
  book: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/book.mp3',
  icondrop: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/icondrop.mp3',
  nextstep: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/nextstep.mp3',
  sun: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/sun.mp3',
  trainwhistle: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/trainwhistle.mp3',
  wrongclicked: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/wrongclicked.mp3',
};

const soundVolumes: { [key: string]: number } = {
  //between 0 and 1
  bgm: 0.2,
  actor: 1,
  alligator: 1,
  apple: 1,
  astronaut: 1,
  book: 1,
  icondrop: 1,
  nextstep: 1,
  sun: 1,
  trainwhistle: 1,
  wrongclicked: 1,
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
  actor: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.actor);
      audio.volume = soundVolumes.actor;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  alligator: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.alligator);
      audio.volume = soundVolumes.alligator;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  apple: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.apple);
      audio.volume = soundVolumes.apple;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  astronaut: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.astronaut);
      audio.volume = soundVolumes.astronaut;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  book: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.book);
      audio.volume = soundVolumes.book;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  icondrop: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.icondrop);
      audio.volume = soundVolumes.icondrop;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  nextstep: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.nextstep);
      audio.volume = soundVolumes.nextstep;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  wrongclicked: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wrongclicked);
      audio.volume = soundVolumes.wrongclicked;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  trainwhistle: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.trainwhistle);
      audio.volume = soundVolumes.trainwhistle;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun);
      audio.volume = soundVolumes.sun;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}
