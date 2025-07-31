
export const soundFiles = {
  actor_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/actor_wrong2.mp3',
  actor: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/actor.mp3',
  alligator_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/alligator_wrong2.mp3',
  alligator: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/alligator.mp3',
  apple_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple_wrong2.mp3',
  apple: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/apple.mp3',
  astronaut_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/astronaut_wrong2.mp3',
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
  sun_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/sun_wrong2.mp3',
  sun: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/sun.mp3',
  trainwhistle: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/trainwhistle.mp3',
  wrongclicked: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/wrongclicked.mp3',
  book_wrong: 'https://dxbcnhbg1fyy3.cloudfront.net/sound/sound-train/book_wrong2.mp3',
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

// Enhanced global audio control system
let bgmAudio: HTMLAudioElement;
let musicVolume = 0.2; // Default music volume
let instructionalVolume = 1.0; // Default instructional volume
let isMuted = false;

// Store references to currently playing instructional audio
let activeInstructionalAudio: HTMLAudioElement[] = [];

// Global audio control interface that can be accessed from anywhere
if (typeof window !== 'undefined') {
  bgmAudio = new Audio(soundFiles.bgm);
  bgmAudio.loop = true;
  bgmAudio.volume = musicVolume;
  
  // Create or update global audio controls on window object for universal access
  if (!(window as any).globalAudioControls) {
    console.log('🎵 Creating globalAudioControls from sound.tsx');
    (window as any).globalAudioControls = {
      musicVolume: musicVolume,
      instructionalVolume: instructionalVolume,
      mutedState: isMuted,
      setMusicVolume: (volume: number) => {
        musicVolume = Math.max(0, Math.min(1, volume));
        (window as any).globalAudioControls.musicVolume = musicVolume;
        if (bgmAudio) {
          bgmAudio.volume = (window as any).globalAudioControls.mutedState ? 0 : musicVolume;
        }
      },
      setInstructionalVolume: (volume: number) => {
        instructionalVolume = Math.max(0, Math.min(1, volume));
        (window as any).globalAudioControls.instructionalVolume = instructionalVolume;
        
        // Update volume of all currently playing instructional audio
        const finalVolume = (window as any).globalAudioControls.mutedState ? 0 : instructionalVolume;
        activeInstructionalAudio.forEach(audio => {
          if (audio && !audio.ended && !audio.paused) {
            audio.volume = finalVolume;
            console.log('🎵 Updated active audio volume to:', finalVolume);
          }
        });
        
        // Clean up ended audio references
        activeInstructionalAudio = activeInstructionalAudio.filter(audio => 
          audio && !audio.ended
        );
      },
      getMusicVolume: () => (window as any).globalAudioControls.musicVolume,
      getInstructionalVolume: () => (window as any).globalAudioControls.instructionalVolume,
      setMuted: (muted: boolean) => {
        isMuted = muted;
        (window as any).globalAudioControls.mutedState = muted;
        if (bgmAudio) {
          bgmAudio.volume = muted ? 0 : (window as any).globalAudioControls.musicVolume;
        }
        
        // Update volume of all currently playing instructional audio
        const finalVolume = muted ? 0 : (window as any).globalAudioControls.instructionalVolume;
        activeInstructionalAudio.forEach(audio => {
          if (audio && !audio.ended && !audio.paused) {
            audio.volume = finalVolume;
            console.log('🎵 Updated active audio mute state, volume:', finalVolume);
          }
        });
        
        // Clean up ended audio references
        activeInstructionalAudio = activeInstructionalAudio.filter(audio => 
          audio && !audio.ended
        );
      },
      isMuted: () => (window as any).globalAudioControls.mutedState,
    };
  } else {
    console.log('🎵 globalAudioControls already exists, syncing values');
    // Sync existing values
    musicVolume = (window as any).globalAudioControls.musicVolume || musicVolume;
    instructionalVolume = (window as any).globalAudioControls.instructionalVolume || instructionalVolume;
    isMuted = (window as any).globalAudioControls.mutedState || isMuted;
  }
}

// Helper function to register and play instructional audio with real-time volume control
const playInstructionalAudio = (audioFile: string, label: string) => {
  if (typeof window !== 'undefined') {
    const audio = new Audio(audioFile);
    const currentVolume = getInstructionalVolume();
    audio.volume = currentVolume;
    
    // Register this audio for real-time volume updates
    activeInstructionalAudio.push(audio);
    
    console.log(`🎵 Playing ${label} with instructional volume:`, currentVolume);
    
    // Clean up when audio ends
    audio.addEventListener('ended', () => {
      const index = activeInstructionalAudio.indexOf(audio);
      if (index > -1) {
        activeInstructionalAudio.splice(index, 1);
        console.log(`🎵 ${label} finished, removed from active audio list`);
      }
    });
    
    audio.play().catch(e => console.log('Audio play failed:', e));
    return audio;
  }
  return null;
};

// Helper function to get current instructional volume
const getInstructionalVolume = () => {
  if (typeof window !== 'undefined' && (window as any).globalAudioControls) {
    const muted = (window as any).globalAudioControls.isMuted();
    const volume = (window as any).globalAudioControls.getInstructionalVolume();
    console.log('🎵 getInstructionalVolume: muted =', muted, ', volume =', volume, ', final =', muted ? 0 : volume);
    return muted ? 0 : volume;
  }
  console.log('🎵 getInstructionalVolume: No global controls, using fallback =', isMuted ? 0 : instructionalVolume);
  return isMuted ? 0 : instructionalVolume;
};

// Helper function to get current music volume
const getMusicVolume = () => {
  if (typeof window !== 'undefined' && (window as any).globalAudioControls) {
    return (window as any).globalAudioControls.isMuted() ? 0 : (window as any).globalAudioControls.getMusicVolume();
  }
  return isMuted ? 0 : musicVolume;
};

// Enhanced audio controls (maintaining backward compatibility)
export const audioControls = {
  setMusicVolume: (volume: number) => {
    musicVolume = Math.max(0, Math.min(1, volume));
    if (typeof window !== 'undefined') {
      if ((window as any).globalAudioControls) {
        (window as any).globalAudioControls.setMusicVolume(volume);
      }
      if (bgmAudio) {
        bgmAudio.volume = isMuted ? 0 : musicVolume;
      }
    }
  },
  setInstructionalVolume: (volume: number) => {
    instructionalVolume = Math.max(0, Math.min(1, volume));
    if (typeof window !== 'undefined' && (window as any).globalAudioControls) {
      (window as any).globalAudioControls.setInstructionalVolume(volume);
    }
  },
  getMusicVolume: () => getMusicVolume(),
  getInstructionalVolume: () => getInstructionalVolume(),
  setMuted: (muted: boolean) => {
    isMuted = muted;
    if (typeof window !== 'undefined') {
      if ((window as any).globalAudioControls) {
        (window as any).globalAudioControls.setMuted(muted);
      }
      if (bgmAudio) {
        bgmAudio.volume = muted ? 0 : musicVolume;
      }
    }
  },
  isMuted: () => {
    if (typeof window !== 'undefined' && (window as any).globalAudioControls) {
      return (window as any).globalAudioControls.isMuted();
    }
    return isMuted;
  },
};

export const sounds = {
  bgm: () => {
    if (typeof window !== 'undefined') {
      bgmAudio.volume = getMusicVolume();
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
    playInstructionalAudio(soundFiles.actor_wrong, 'actor_wrong');
  },
  actor: () => {
    playInstructionalAudio(soundFiles.actor, 'actor');
  },
  alligator_wrong: () => {
    playInstructionalAudio(soundFiles.alligator_wrong, 'alligator_wrong');
  },
  alligator: () => {
    playInstructionalAudio(soundFiles.alligator, 'alligator');
  },
  apple_wrong: () => {
    playInstructionalAudio(soundFiles.apple_wrong, 'apple_wrong');
  },
  apple: () => {
    playInstructionalAudio(soundFiles.apple, 'apple');
  },
  astronaut_wrong: () => {
    playInstructionalAudio(soundFiles.astronaut_wrong, 'astronaut_wrong');
  },
  astronaut: () => {
    playInstructionalAudio(soundFiles.astronaut, 'astronaut');
  },
  book: () => {
    playInstructionalAudio(soundFiles.book, 'book');
  },
  click: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.click);
      audio.volume = audioControls.isMuted() ? 0 : soundVolumes.click;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  icondrop: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.icondrop);
      audio.volume = audioControls.isMuted() ? 0 : soundVolumes.icondrop;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  nextstep: () => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(soundFiles.nextstep);
      audio.volume = audioControls.isMuted() ? 0 : soundVolumes.nextstep;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  },
  Step0: () => {
    playInstructionalAudio(soundFiles.Step0, 'Step0');
  },
  Step1: () => {
    playInstructionalAudio(soundFiles.Step1, 'Step1');
  },
  Step2: () => {
    playInstructionalAudio(soundFiles.Step2, 'Step2');
  },
  Step3: () => {
    playInstructionalAudio(soundFiles.Step3, 'Step3');
  },
  Step4: () => {
    playInstructionalAudio(soundFiles.Step4, 'Step4');
  },
  Step6: () => {
    playInstructionalAudio(soundFiles.Step6, 'Step6');
  },
  sun_wrong: () => {
    playInstructionalAudio(soundFiles.sun_wrong, 'sun_wrong');
  },
  sun: () => {
    playInstructionalAudio(soundFiles.sun, 'sun');
  },
  trainwhistle: () => {
    playInstructionalAudio(soundFiles.trainwhistle, 'trainwhistle');
  },
  wrongclicked: () => {
    playInstructionalAudio(soundFiles.wrongclicked, 'wrongclicked');
  },
  book_wrong: () => {
    playInstructionalAudio(soundFiles.book_wrong, 'book_wrong');
  }
};
