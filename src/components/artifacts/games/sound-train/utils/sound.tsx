
export const soundFiles = {
  actor_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/actor_wrong.mp3',
  actor: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/actor.mp3',
  alligator_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/alligator_wrong.mp3',
  alligator: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/alligator.mp3',
  apple_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple_wrong.mp3',
  apple: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple.mp3',
  astronaut_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/astronaut_wrong.mp3',
  astronaut: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/astronaut.mp3',
  bgm: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/bgm.mp3',
  book: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/book.mp3',
  click: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/click.mp3',
  icondrop: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/icondrop.mp3',
  nextstep: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/nextstep.mp3',
  Step0: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step0.mp3',
  Step1: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step1.mp3',
  Step2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step2.mp3',
  Step3: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step3.mp3',
  Step4: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step4.mp3',
  Step6: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/Step6.mp3',
  sun_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/sun_wrong.mp3',
  sun: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/sun.mp3',
  trainwhistle: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/trainwhistle.mp3',
  wrongclicked: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/wrongclicked.mp3',
  book_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/book_wrong.mp3',
  apple_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple_wrong.mp3',
  astronaut_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/astronaut_wrong.mp3',
  alligator_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/alligator_wrong.mp3',
  actor_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/actor_wrong.mp3',
  sun_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/sun_wrong.mp3',
  book_wrong2: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/book_wrong.mp3',
  apple_wrong3: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple_wrong.mp3',
  astronaut_wrong3: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/astronaut_wrong.mp3',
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
  apple_wrong2: 1,
  astronaut_wrong2: 1,
  alligator_wrong2: 1,
  actor_wrong2: 1,
  sun_wrong2: 1,
  book_wrong2: 1,
  apple_wrong3: 1,
};

let bgmAudio: HTMLAudioElement;
let bgmVolume = 0.2;
let instructionalVolume = 1;

if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = bgmVolume;
}

export function setBgmVolume(vol: number) {
  bgmVolume = vol;
  if (typeof window !== 'undefined' && bgmAudio) {
    bgmAudio.volume = bgmVolume;
  }
}

export function setInstructionalVolume(vol: number) {
  instructionalVolume = vol;
}

const instructionalKeys = [
  'Step0', 'Step1', 'Step2', 'Step3', 'Step4', 'Step6',
  'actor', 'alligator', 'apple', 'astronaut', 'sun', 'book'
];

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined') {
      bgmAudio.volume = bgmVolume;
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
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  actor: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.actor);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  alligator_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.alligator_wrong);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  alligator: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.alligator);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  apple_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.apple_wrong);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  apple: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.apple);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  astronaut_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.astronaut_wrong);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  astronaut: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.astronaut);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  book: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.book);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  click: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.click);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  icondrop: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.icondrop);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  nextstep: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.nextstep);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step0: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step0);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step1: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step1);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step2: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step3: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step3);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step4: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step4);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step6: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.Step6);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun_wrong);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  trainwhistle: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.trainwhistle);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  wrongclicked: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.wrongclicked);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  book_wrong: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.book_wrong);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  apple_wrong2: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.apple_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  astronaut_wrong2: () => { 
    if(typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.astronaut_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  alligator_wrong2: () => {
    if(typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.alligator_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  actor_wrong2: () => {
    if(typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.actor_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  sun_wrong2: () => {
    if(typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.sun_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  book_wrong2: () => {
    if(typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.book_wrong2);
      audio.volume = instructionalVolume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  }
}
