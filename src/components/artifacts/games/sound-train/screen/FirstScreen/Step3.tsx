import { useEffect, useRef, useState } from 'react';
import { KeyboardEvent } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen, goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { Coach2 } from '../../components/Coach';
import { sounds } from '../../utils/sound';
import { useTimingManager } from '../../utils/timing';
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen1Step3Props extends BaseProps {

}

export default function Screen1Step3({ sendAdminMessage }: Screen1Step3Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const successAnnouncementRef = useRef<HTMLDivElement>(null);
  const transitionAnnouncementRef = useRef<HTMLDivElement>(null);
  const completionAnnouncementRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const sunRef = useRef<HTMLButtonElement>(null);
  const words = gameStateRef.current.state1.words;
  const letter = gameStateRef.current.state1.letter;
  const [start, setStart] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [end, setEnd] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1 for words[3], words[4] 
  const [highlighSkip, setHighlighSkip] = useState(false);
  const [iconClicked, setIconClicked] = useState(true);

  // Destructure timing settings so React can detect changes
  const { isPaused, speed } = gameStateRef.current.timingSettings;
  const timingSettings = { isPaused, speed };
  
  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(timingSettings);
  const timeoutRefs = useRef<string[]>([]);

  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('Step3 - Timing settings changed:', timingSettings);
    console.log('Step3 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      // Start the game automatically with a delay to ensure proper mounting
      setTimeout(() => {
        handleStart();
      }, 500);

      // Clear any existing timeouts when component unmounts
      return () => {
        timeoutRefs.current.forEach(timeoutId => {
          timingManager.clearTimeout(timeoutId);
        });
      };
    }
  }, []);

  function handleStart() {
    console.log('Step3 COMPONENT MOUNTED');
    
    console.log('Step3 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('Step3 - About to create timing manager timeout');
    setStart(true);
    sounds.trainwhistle();

    setShowCaption(true);
    setMessage("Good going! Now let's checkout some words that don't start with /æ/ sound.")
    sounds.Step3();

    setTimeout(() => {
      setMessage(null);
      setShowCaption(false);
    }, 7000)

    // Clear any existing timeouts
    timeoutRefs.current.forEach(timeoutId => {
      timingManager.clearTimeout(timeoutId);
    });
    timeoutRefs.current = [];

    const timeout1 = timingManager.setTimeout(() => {
      console.log('Step3 - Playing book sound');

      setShowCaption(true)
      setMessage("Book doesn't start with the /æ/, so we won't drop it. Let's tap the skip button.")
      sounds.book_wrong();
      setTimeout(() => {
        setMessage(null);
        setShowCaption(false);
      }, 8000)
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('Step3 - Setting up skip highlighting');
        
        const timeout3 = timingManager.setTimeout(() => {
          console.log('Step3 - Setting highlight skip to true');
          setHighlighSkip(true);
          setIconClicked(false);
        }, 2000, 'step3-highlight-skip');
        
        timeoutRefs.current.push(timeout3);
      }, 3000, 'step3-second-message');
      
      timeoutRefs.current.push(timeout2);
    }, 8000, 'step3-book-sound');
    
    console.log('Step3 - Created timing manager timeout with ID:', timeout1);
    timeoutRefs.current.push(timeout1);
  }

  // Cleanup function that only runs on unmount
  useEffect(() => {
    return () => {
      console.log('Step3 COMPONENT UNMOUNTING - cleanup running');
      // Clean up timing manager timeouts
      timeoutRefs.current.forEach(timeoutId => {
        timingManager.clearTimeout(timeoutId);
      });
      timeoutRefs.current = [];
    };
  }, []);

  const handleWordClick = (wordIndex: number) => {
    // Only show red light, no animation, no word change since word doesn't start with target letter
  };

  const handleSkipClick = (wordIndex: number) => {
    setIconClicked(true);
    sounds.click();
    setHighlighSkip(false);
    
    // Focus the hidden success announcement element for clean VoiceOver announcement
    setTimeout(() => {
      successAnnouncementRef.current?.focus();
    }, 100);

    const timeout1 = timingManager.setTimeout(() => {
      setCurrentWord(wordIndex + 1);
      sounds.trainwhistle();

      if (wordIndex < 1) {
        // Transition announcement before next word
        const timeout2 = timingManager.setTimeout(() => {
          // Focus transition element to explain what's happening
          setTimeout(() => {
            transitionAnnouncementRef.current?.focus();
          }, 100);
        }, 1500, `step3-transition-announcement-${wordIndex}`);
        
        timeoutRefs.current.push(timeout2);

        setShowCaption(true);
        setMessage("Sun doesn't start with the /æ/, so we won't drop it. Let's tap the skip button.");
        sounds.sun_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 6000)
        
        const timeout3 = timingManager.setTimeout(() => {
          console.log('Step3 - Setting up skip highlighting for sun');
          
          const timeout4 = timingManager.setTimeout(() => {
            setHighlighSkip(true);
            setIconClicked(false);
            
            // Focus the next word (sun) for intuitive VoiceOver navigation
            setTimeout(() => {
              if (sunRef.current) {
                sunRef.current.focus();
              }
            }, 500);
          }, 2000, `step3-highlight-skip-next-${wordIndex}`);
          
          timeoutRefs.current.push(timeout4);
        }, 3000, `step3-next-message-${wordIndex}`);
        
        timeoutRefs.current.push(timeout3);
      } else {
        // All words completed, move to end
        setEnd(true);
        sounds.nextstep();
        setShowSuccess(true);
        
        // Announce completion
        setTimeout(() => {
          completionAnnouncementRef.current?.focus();
        }, 1000);
        
        const timeout5 = timingManager.setTimeout(() => {
          setShowNext(true);
          
                  // Focus Next button when it becomes visible
        setTimeout(() => {
          nextButtonRef.current?.focus();
        }, 100);
        }, 3000, 'step3-show-next');
        
        timeoutRefs.current.push(timeout5);
      }
    }, 100, `step3-skip-transition-${wordIndex}`);
    
    timeoutRefs.current.push(timeout1);
  };

  const handleSkipKeyDown = (e: KeyboardEvent<HTMLImageElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!iconClicked) {
        handleSkipClick(currentWord);
      }
    }
  };

  const handleNextKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sounds.click();
      goToScreen('second', setGameStateRef);
    }
  };

  // Custom animation styles with two center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(120%)'; // Move to right end
    } else if (start) {
      // Two center positions for book and sun
      const centerPositions = ['translateX(19%)', 'translateX(46.5%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };


  return (
    <>
      {/* Hidden success announcement element - outside main landmarks */}
      <div 
        ref={successAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label={currentWord === 0 ? "Good job skipping book! Book does not start with A sound." : "Good job skipping sun! Sun does not start with A sound."}
        role="status"
      ></div>

      {/* Hidden transition announcement element - outside main landmarks */}
      <div 
        ref={transitionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="Next object arriving in train, please wait..."
        role="status"
      ></div>

      {/* Hidden completion announcement element - outside main landmarks */}
      <div 
        ref={completionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="All words skipped! Good job learning to skip words that don't start with A sound."
        role="status"
      ></div>

      <div className="mx-auto overflow-hidden relative h-full select-none">


      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img src={images.master} alt="Game master character guiding the learning experience" className="h-[25vh] w-auto " />
        <button
          ref={nextButtonRef}
          onClick={() => {
            sounds.click();
            goToScreen('second', setGameStateRef)
          }}
          onKeyDown={handleNextKeyDown}
          className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#08746c] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] focus-visible:animate-pulse"
          aria-label="Continue to next step"
          tabIndex={11}
        >
          <img src={images.next} alt="" className="h-full w-[20vw] pointer-events-none" role="presentation" />
        </button>
      </div>}

      {!end && (
        <img 
          src={images.skip} 
          alt="Skip button. Press enter to skip this word."
          onClick={() => iconClicked ? undefined : handleSkipClick(currentWord)}
          onKeyDown={handleSkipKeyDown}
          className="focus-skip absolute z-20 bottom-[2vh] translate-x-[41vw] scale-[1.15] h-[12vh] w-auto transition duration-300 hover:cursor-pointer hover:drop-shadow-[4px_4px_0_rgb(139,0,0)] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] focus-visible:animate-pulse"
          style={{
            animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none',
            opacity: iconClicked ? 0.5 : 1,
            pointerEvents: iconClicked ? 'none' : 'auto'
          }}
          tabIndex={iconClicked ? -1 : 10}
          role="button"
        />
      )}

      <Background />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Second Coach - Sun */}
        <Coach2
          ref={sunRef}
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="Sun - does not start with A sound"
          onWordClick={() => handleWordClick(1)}
          currentWord={currentWord === 1}
          tabIndex={9}
          ariaLabel="Second object is a sun. Sun does not begin with A sound so we will skip this. Press tab to navigate to skip button."
        />

        <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20.7vh] z-10" />

        {/* First Coach - Book */}
        <Coach2
          word={words[3]}
          iconSrc={images.book}
          iconAlt="Book - does not start with A sound"
          onWordClick={() => handleWordClick(0)}
          currentWord={currentWord === 0}
          tabIndex={8}
          ariaLabel="Train has arrived carrying two objects. First object is a book. Book does not begin with A sound so we will skip this. Press tab to navigate to skip button."
        />

        <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20.2vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="Train engine pulling coach cars with words to skip" className="h-[45vh] w-auto mb-[10vh]" />
      </div>

      {showSuccess && <SuccessAnimation />}

      {showCaption && captionsEnabled && <CaptionDisplay message={message} />}


      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 20px yellow);
          animation: highlight 1.5s ease-in-out infinite;
        }

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 5px yellow) drop-shadow(0 0 7px yellow);
          }
          50% {
            filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 15px yellow) drop-shadow(0 0 20px yellow);
          }
          100% {
            filter: drop-shadow(0 0 5px yellow) drop-shadow(0 0 7px yellow);
          }
        }

        @keyframes moveicon {
          0% {
            position: absolute;
            transform: translate(0, 0) scale(1);
            rotate: 0deg;
            opacity: 1;
          }
          100% {
            position: absolute;
            transform: translate(5vw, -50vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }

        .moveicon {
          animation: moveicon 1s ease-out 1;
        }
      `}</style>
      </div>
    </>
  );
}