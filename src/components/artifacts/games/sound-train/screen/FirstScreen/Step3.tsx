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

interface Screen1Step3Props extends BaseProps {

}

export default function Screen1Step3({ sendAdminMessage }: Screen1Step3Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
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

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('Step3 - Timing settings changed:', timingSettings);
    console.log('Step3 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  useEffect(() => {
    console.log('Step3 COMPONENT MOUNTED');
    
    // ALWAYS reset the ref to false when component mounts - this fixes the remounting issue
    hasGameStartedRef.current = false;
    
    console.log('Step3 - Initializing (reset ref to false)');
    hasGameStartedRef.current = true;
    
    console.log('Step3 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('Step3 - About to create timing manager timeout');
    setStart(true);
    sounds.trainwhistle();
    sounds.Step3();

    const timeout1 = timingManager.setTimeout(() => {
      console.log('Step3 - Playing book sound and sending message');
      sounds.book();
      sendAdminMessage(narration.Screen1Step3Message1.role, narration.Screen1Step3Message1.content);
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('Step3 - Sending second message');
        sendAdminMessage(narration.Screen1Step3Message2.role, narration.Screen1Step3Message2.content);
        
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
  }, []);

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

    const timeout1 = timingManager.setTimeout(() => {
      setCurrentWord(wordIndex + 1);
      sounds.trainwhistle();

      if (wordIndex < 1) {
        sounds.sun();
        sendAdminMessage(narration.Screen1Step3Message3.role, narration.Screen1Step3Message3.content);
        
        const timeout2 = timingManager.setTimeout(() => {
          sendAdminMessage(narration.Screen1Step3Message4.role, narration.Screen1Step3Message4.content);
          
          const timeout3 = timingManager.setTimeout(() => {
            setHighlighSkip(true);
            setIconClicked(false);
          }, 2000, `step3-highlight-skip-next-${wordIndex}`);
          
          timeoutRefs.current.push(timeout3);
        }, 3000, `step3-next-message-${wordIndex}`);
        
        timeoutRefs.current.push(timeout2);
      } else {
        // All words completed, move to end
        setEnd(true);
        sounds.nextstep();
        setShowSuccess(true);
        
        const timeout4 = timingManager.setTimeout(() => {
          setShowNext(true);
        }, 3000, 'step3-show-next');
        
        timeoutRefs.current.push(timeout4);
      }
    }, 3000, `step3-skip-transition-${wordIndex}`);
    
    timeoutRefs.current.push(timeout1);
  };

  const handleSkipKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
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
    <div className="mx-auto overflow-hidden relative h-full select-none">


      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img src={images.master} alt="Game master character celebrating level completion" className="h-[25vh] w-auto " />
        <button
          onClick={() => {
            sounds.click();
            goToScreen('second', setGameStateRef)
          }}
          onKeyDown={handleNextKeyDown}
          className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#226081] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#226081] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] focus-visible:animate-pulse"
          aria-label="Start Level 2"
          tabIndex={7}
        >
          <img src={images.startlevel2} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>

        <div className="text-[#d9c189] text-[4vh] font-balsamiq pt-[10vh]">Level 1 Completed !</div>
      </div>}

      {!end && (
        <button
          onClick={() => iconClicked ? undefined : handleSkipClick(currentWord)}
          onKeyDown={handleSkipKeyDown}
          className="focus-skip absolute z-20 bottom-[4vh] rounded-lg shadow-[0vh_0.5vh_0_0_#e4a150] translate-x-[41.5vw] h-[6vh] w-[8vw] transition duration-300 hover:cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#e4a150] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] bg-transparent border-none p-0 focus-visible:animate-pulse"
          style={{
            animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
          }}
          aria-label="Skip this word if you think it doesn't start with the A sound"
          tabIndex={6}
          disabled={iconClicked}
        >
          <img src={images.skip} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>
      )}

      <Background />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Second Coach - Sun */}
        <Coach2
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="Sun - does not start with A sound"
          onWordClick={() => handleWordClick(1)}
          currentWord={currentWord === 1}
          tabIndex={5}
        />

        <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20.7vh] z-10" />

        {/* First Coach - Book */}
        <Coach2
          word={words[3]}
          iconSrc={images.book}
          iconAlt="Book - does not start with A sound"
          onWordClick={() => handleWordClick(0)}
          currentWord={currentWord === 0}
          tabIndex={4}
        />

        <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20.2vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="Train engine pulling coach cars with words to skip" className="h-[45vh] w-auto mb-[10vh]" />
      </div>

      {showSuccess && <SuccessAnimation />}


      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px white) drop-shadow(0 0 20px white);
          animation: highlight 1.5s ease-in-out infinite;
        }

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
          }
          50% {
            filter: drop-shadow(0 0 10px white) drop-shadow(0 0 15px white) drop-shadow(0 0 20px white);
          }
          100% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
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
  );
}