import { useEffect, useRef, useState } from 'react';
import { KeyboardEvent } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { useTimingManager } from '../../utils/timing';

interface Screen1Step1Props extends BaseProps {

}

export default function Screen1Step1({ sendAdminMessage }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.words[0];
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);
  const [highlightIcon, setHighlightIcon] = useState(false);
  const [iconDone, setIconDone] = useState(false);
  const [iconAnimation, setIconAnimation] = useState(false);
  const [iconClicked, setIconClicked] = useState(false);
  const [success, setSuccess] = useState(false);

  // Destructure timing settings so React can detect changes
  const { isPaused, speed } = gameStateRef.current.timingSettings;
  const timingSettings = { isPaused, speed };
  
  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(timingSettings);
  const timeoutRefs = useRef<string[]>([]);

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('Step1 - Timing settings changed:', timingSettings);
    console.log('Step1 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  // Initialize once when component mounts
  useEffect(() => {
    console.log('Step1 useEffect running, hasGameStartedRef:', hasGameStartedRef.current);
    console.log('Step1 COMPONENT MOUNTED');
    
    // ALWAYS reset the ref to false when component mounts - this fixes the remounting issue
    hasGameStartedRef.current = false;
    
    console.log('Step1 - Initializing (reset ref to false)');
    hasGameStartedRef.current = true;
    
    console.log('Step1 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('Step1 - About to create timing manager timeout');
    const timeout1 = timingManager.setTimeout(() => {
      console.log('Timing manager timeout - Setting start to true');
      setStart(true);
      sounds.Step1();
      sounds.trainwhistle();

      const timeout2 = timingManager.setTimeout(() => {
        console.log('Timing manager timeout - Playing apple sound and sending message');
        sounds.apple();
        sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content);
        
        const timeout3 = timingManager.setTimeout(() => {
          console.log('Timing manager timeout - Setting highlight icon to true');
          setHighlightIcon(true);
        }, 4000, 'step1-highlight-icon');
        
        // Store timeout3 for cleanup
        timeoutRefs.current.push(timeout3);
      }, 3000, 'step1-apple-sound');
      
      // Store timeout2 for cleanup
      timeoutRefs.current.push(timeout2);
    }, 1000, 'step1-start');
    
    console.log('Step1 - Created timing manager timeout with ID:', timeout1);
    timeoutRefs.current.push(timeout1);
  }, []); // Empty dependency array means this only runs once when component mounts

  // Cleanup function that only runs on unmount
  useEffect(() => {
    return () => {
      console.log('Step1 COMPONENT UNMOUNTING - cleanup running');
      // Only clean up timing manager timeouts since we're no longer using regular setTimeout
      timeoutRefs.current.forEach(timeoutId => {
        timingManager.clearTimeout(timeoutId);
      });
      timeoutRefs.current = [];
    };
  }, []);

  // Custom animation styles
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(170%)'; // Move to right end
    } else if (start) {
      transform = 'translateX(61%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  const handleIconClick = () => {
    setIconClicked(true);
    setIconAnimation(true);
    sounds.click();
    
    const timeout1 = timingManager.setTimeout(() => {
      setIconAnimation(false);
      sounds.icondrop();
    }, 3000, 'step1-icon-animation');
    
    timeoutRefs.current.push(timeout1);
    
    setHighlightIcon(false);
    setIconDone(true);

    const timeout2 = timingManager.setTimeout(() => {
      setHighlightStation(true);
      setEnd(true);
      setSuccess(true);
      sounds.nextstep();
      
      const timeout3 = timingManager.setTimeout(() => {
        setShowNext(true);
      }, 3000, 'step1-show-next');
      
      timeoutRefs.current.push(timeout3);
    }, 3000, 'step1-success');
    
    timeoutRefs.current.push(timeout2);
  }

  const handleIconKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!iconClicked) {
        handleIconClick();
      }
    }
  };

  const handleClickIconKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleIconClick();
    }
  };

      return (
      <div className="mx-auto overflow-hidden relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">
      {/* Screen-specific heading structure */}
      <h2 className="sr-only">Step 1: Learn the A Sound</h2>
      <h3 className="sr-only">Interactive Word: Apple</h3>
      
      {/* Live region for step progress and feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Step 1 of 3 in learning phase: Click on the apple to hear it and learn the A sound
      </div>
      <div aria-live="assertive" aria-atomic="true" className="sr-only">
        {success && 'Great job! You correctly identified that apple starts with the A sound.'}
        {iconClicked && !success && 'Word selected. Listen and learn!'}
      </div>

      {/* Game State Context */}
      <div id="step-context" className="sr-only">
        This is the learning phase where you will discover words that start with the A sound.
        Click on the apple image to interact with it.
      </div>

      {showNext && <NextButton onClick={() => {
        sounds.click();
        goToStep('first', setGameStateRef, 2);
      }} />}

      {success && <SuccessAnimation />}

      <Background highlightStation={highlightStation} />

      {/* Word Interaction Group */}
      <div 
        role="group"
        aria-labelledby="word-interaction-heading"
        aria-describedby="step-context word-interaction-instructions"
      >
        <h4 id="word-interaction-heading" className="sr-only">Word Interaction: Apple</h4>
        <div id="word-interaction-instructions" className="sr-only">
          Click on the apple image in the train car to hear the word and learn that it starts with the A sound.
        </div>

        <div
          className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
          style={getTrainStyles()}
          role="group"
          aria-label="Train with word to learn"
        >

          <div className="relative h-[35vh] w-[20vw]" style={{ transform: 'translateZ(0)' }}>
            <img src={images.coach} alt="Train coach car carrying the apple word icon" className="h-full w-full" />

            {!iconDone && (
              <button
                type="button"
                onClick={() => {
                  iconClicked ? undefined : handleIconClick();
                }}
                onKeyDown={handleIconKeyDown}
                style={{ animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
                className="focus-coach absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-black focus:ring-offset-2 focus:ring-offset-white/80 bg-transparent border-none p-0 focus-visible:animate-pulse"
                aria-label="Apple - starts with A sound. Click to select this word."
                aria-describedby="apple-instructions apple-status"
                tabIndex={1}
                disabled={iconClicked}
              >
                <img
                  src={images.apple}
                  alt=""
                  className="h-full w-full pointer-events-none"
                  role="presentation"
                />
              </button>
            )}
            
            {/* Additional context for the apple interaction */}
            <div id="apple-instructions" className="sr-only">
              This apple represents a word that starts with the A sound. 
              Clicking it will help you learn to identify words that begin with this sound.
            </div>
            <div id="apple-status" className="sr-only">
              {iconClicked ? 'Apple selected - listen to learn!' : 'Ready to click and learn about the A sound'}
            </div>

            {iconDone && (
              <div className="absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 opacity-0">
                <img
                  src={images.apple}
                  alt=""
                  className="h-full w-full"
                  role="presentation"
                />
              </div>
            )}

            {highlightIcon && (
              <button
                type="button"
                onClick={handleIconClick}
                onKeyDown={handleClickIconKeyDown}
                className="focus-hand absolute top-[50%] left-[45%] h-[40%] w-[40%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-black focus:ring-offset-2 focus:ring-offset-white/90 bg-transparent border-none p-0 focus-visible:animate-pulse"
                aria-label="Click to interact with the apple"
                tabIndex={2}
              >
                <img src={images.click} alt="" className="h-full w-full pointer-events-none" role="presentation" />
              </button>
            )}

          </div>

          <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

          <img src={images.train} alt="Train engine pulling the coach cars" className="h-[45vh] w-auto mb-[10vh]" />
        </div>
      </div>

      {/* Learning Progress Information */}
      <div role="status" aria-live="polite" className="sr-only">
        {start && 'Starting to learn about the A sound with the word apple'}
        {end && 'Completed learning about apple. Ready to move to the next step.'}
      </div>

      {iconAnimation && (
        <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={images.apple}
            alt="Apple being delivered to train station"
            style={{ animation: 'moveicon 3s ease-in-out 1' }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[15.75vh] w-[9vw] z-40"
          />
        </div>
      )}

      <style jsx>{`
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
            transform: translate(0, 0) scale(1);
            rotate: 0deg;
            opacity: 1;
          }

          30% {
            transform: translate(0, -25vh) scale(0.9);
            rotate: 0deg;
            opacity: 1;
          }
          40% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: -5deg;
            opacity: 1;
          }
          50% {
            transform: translate(0, -25vh) scale(1);
            rotate: 0deg;
            opacity: 1;
          }
          60% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: 5deg;
            opacity: 1;
          }
          
          100% {
            transform: translate(-3vw, -22vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}