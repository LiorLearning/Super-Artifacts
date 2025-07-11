
export const soundFiles = {
  actor_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/actor_wrong.mp3',
  actor: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/actor.mp3',
  alligator_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/alligator_wrong.mp3',
  alligator: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/alligator.mp3',
  apple_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/apple_wrong.mp3',
  apple: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/apple.mp3',
  astronaut_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/astronaut_wrong.mp3',
  astronaut: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/astronaut.mp3',
  bgm: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/bgm.mp3',
  book: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/book.mp3',
  click: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/click.mp3',
  icondrop: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/icondrop.mp3',
  nextstep: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/nextstep.mp3',
  Step0: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step0.mp3',
  Step1: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step1.mp3',
  Step2: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step2.mp3',
  Step3: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step3.mp3',
  Step4: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step4.mp3',
  Step6: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/Step6.mp3',
  sun_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/sun_wrong.mp3',
  sun: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/sun.mp3',
  trainwhistle: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/trainwhistle.mp3',
  wrongclicked: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/wrongclicked.mp3',
  book_wrong: 'https://mathkraft-artifacts.s3.us-east-1.amazonaws.com/sound/sound-train/book_wrong.mp3',
};

const soundVolumes: { [key: string]: number } = {
  //between 0 and 1
  bgm: 0.2,
  actor_wrong: 1,
  actor: 1,
  alligator_wrong: 1,
  alligator: 1,
  apple_wrong: 1,
  apple: 1,
  astronaut_wrong: 1,
  astronaut: 1,
  book: 1,
  click: 1,
  icondrop: 1,
  nextstep: 1,
  Step0: 1,
  Step1: 1,
  Step2: 1,
  Step3: 1,
  Step4: 1,
  Step6: 1,
  sun_wrong: 1,
  sun: 1,
  trainwhistle: 1,
  wrongclicked: 1,
  book_wrong: 1,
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
  actor_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.actor_wrong);
      audio.volume = soundVolumes.actor_wrong;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  actor: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.actor);
      audio.volume = soundVolumes.actor;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  alligator_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.alligator_wrong);
      audio.volume = soundVolumes.alligator_wrong;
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
  apple_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.apple_wrong);
      audio.volume = soundVolumes.apple_wrong;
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
  astronaut_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.astronaut_wrong);
      audio.volume = soundVolumes.astronaut_wrong;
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
  click: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.click);
      audio.volume = soundVolumes.click;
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
  Step0: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step0);
      audio.volume = soundVolumes.Step0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step1: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step1);
      audio.volume = soundVolumes.Step1;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step2: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step2);
      audio.volume = soundVolumes.Step2;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step3: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step3);
      audio.volume = soundVolumes.Step3;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step4: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step4);
      audio.volume = soundVolumes.Step4;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step6: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step6);
      audio.volume = soundVolumes.Step6;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun_wrong);
      audio.volume = soundVolumes.sun_wrong;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun);
      audio.volume = soundVolumes.sun;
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
  wrongclicked: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wrongclicked);
      audio.volume = soundVolumes.wrongclicked;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  book_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.book_wrong);
      audio.volume = soundVolumes.book_wrong;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}
