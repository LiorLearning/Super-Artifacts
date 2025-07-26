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
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen1Step1Props extends BaseProps {

}

export default function Screen1Step1({ sendAdminMessage }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const successAnnouncementRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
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


  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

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

      setShowCaption(true);
      setMessage("Let's start with our first Sound Train!")
      sounds.Step1();
      sounds.trainwhistle();
      setTimeout(() => {
        setShowCaption(false);
        setMessage(null);
      }, 1500)

      const timeout2 = timingManager.setTimeout(() => {
        console.log('Timing manager timeout - Playing apple sound');
        setShowCaption(true);
        setMessage("Apple, it starts with the /æ/. Repeat after me, Apple")
        sounds.apple();
        setTimeout(() => {
          setShowCaption(false);
          setMessage(null);
        }, 5000)
        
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
    
    // Focus the hidden success announcement element for clean VoiceOver announcement
    setTimeout(() => {
      successAnnouncementRef.current?.focus();
    }, 100);
    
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
        
        // Focus Next button when it becomes visible
        setTimeout(() => {
          nextButtonRef.current?.focus();
        }, 100);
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
      <>
        {/* Hidden success announcement element - outside main landmarks */}
        <div 
          ref={successAnnouncementRef}
          className="sr-only"
          tabIndex={-1}
          aria-label="Apple successfully dropped at the station, good job."
          role="status"
        ></div>

        <div className="mx-auto overflow-hidden relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">
      
      {/* Immediate and success feedback */}
      <div aria-live="assertive" aria-atomic="true" className="sr-only">
        {iconClicked && !success && 'Apple successfully dropped at the station, good job.'}
        {success && 'Great job! You correctly identified that apple starts with the A sound.'}
      </div>

      {showNext && <NextButton ref={nextButtonRef} onClick={() => {
        sounds.click();
        goToStep('first', setGameStateRef, 2);
      }} tabIndex={10} />}

      {success && <SuccessAnimation />}

      <Background highlightStation={highlightStation} />

      <div
        className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
        style={getTrainStyles()}
      >

          <div className="relative h-[34vh] w-[18.5vw]" style={{ transform: 'translateZ(0)' }}>
            <img src={images.coach} alt="Train coach car carrying the apple word icon" className="h-full w-full" />

            {!iconDone && (
              <button
                type="button"
                onClick={() => {
                  iconClicked ? undefined : handleIconClick();
                }}
                onKeyDown={handleIconKeyDown}
                style={{ animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
                className="focus-coach  absolute top-[15%] left-[23%] h-[55%] w-[55%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
                aria-label="A train has arrived at the station, bringing an apple in its coach. Apple starts with an A sound. Click the apple to select this word and drop it at the station."
                tabIndex={8}
                disabled={iconClicked}
              >
                <img
                  src={images.apple}
                  alt=""
                  className="h-full w-full pointer-events-none"
                  style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                  role="presentation"
                />
              </button>
            )}


            {iconDone && (
              <div className="absolute top-[15%] left-[23%] h-[55%] w-[55%] z-40 opacity-0">
                                  <img
                    src={images.apple}
                    alt=""
                    className="h-full w-full"
                    style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                    role="presentation"
                  />
              </div>
            )}

            {highlightIcon && (
              <button
                type="button"
                onClick={handleIconClick}
                onKeyDown={handleClickIconKeyDown}
                                                                     className="focus-hand absolute top-[45%] left-[40%] h-[50%] w-[50%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
                aria-label="Click to interact with the apple"
                tabIndex={9}
              >
                <img src={images.click} alt="" className="h-full w-full pointer-events-none" role="presentation" />
              </button>
            )}

          </div>

          <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

          <img src={images.train} alt="Train engine pulling the coach cars" className="h-[45vh] w-auto mb-[10vh]" />
        </div>

      {iconAnimation && (
        <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={images.apple}
            alt="Apple being delivered to train station"
            style={{ 
              animation: 'moveicon 3s ease-in-out 1',
              filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
            }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[19vh] w-[11vw] z-40"
          />
        </div>
      )}

      {(showCaption && captionsEnabled) && <CaptionDisplay message={message} />}

      <style jsx>{`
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
      </>
  );
}