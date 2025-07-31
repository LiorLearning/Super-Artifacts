import { useEffect, useRef, useState } from 'react';
import { KeyboardEvent } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import NextButton from '../../components/NextButton';
import Background from '../../components/background';
import { useTimingManager } from '../../utils/timing';
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen1Step0Props extends BaseProps {

}

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const hasGameStartedRef = useRef(false);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const word = gameStateRef.current.state1.words[0];
  const [showNext, setShowNext] = useState(false);
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [highlightIcon, setHighlightIcon] = useState(false);
  const [startTrain, setStartTrain] = useState(false);
  const [iconDone, setIconDone] = useState(false);
  const [iconAnimation, setIconAnimation] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(gameStateRef.current.timingSettings);
  const timeoutRefs = useRef<string[]>([]);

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
    console.log('🚂 Starting train animation sequence');
    sounds.bgm();

    setShowCaption(true);
    sendAdminMessage("agent", "All aboard the Sound Train! Let's find words that start with same sound and drop them on the station.");
    setMessage("All aboard the Sound Train! Let's find words that start with same sound and drop them on the station.");
    setTimeout(() => {
      setShowCaption(false);
    }, 7000)
    // Step0 uses sendAdminMessage for narration
    
    setStart(true);
    setStartTrain(true);
    console.log('🚂 Train set to start moving to center');

    // Clear any existing timeouts
    timeoutRefs.current.forEach(timeoutId => {
      timingManager.clearTimeout(timeoutId);
    });
    timeoutRefs.current = [];

    //time to come train to center
    const timeout1 = timingManager.setTimeout(() => {
      console.log('🍎 Highlighting apple icon');
      setHighlightIcon(true);
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('🍎 Starting apple drop animation');
        setHighlightIcon(false);
        setIconAnimation(true);
        setIconDone(true);

        const timeout3 = timingManager.setTimeout(() => {
          console.log('🍎 Apple animation complete, highlighting station');
          setIconAnimation(false);
          setHighlightStation(true);
          sounds.icondrop();
          
          const timeout4 = timingManager.setTimeout(() => {
            setHighlightStation(false);
            setEnd(true);
            console.log('🚂 Train moving to end position');
            
            const timeout5 = timingManager.setTimeout(() => {
              console.log('✨ Showing next button with master');
              setShowNext(true);
              
              // Focus Next button when it becomes visible
              setTimeout(() => {
                nextButtonRef.current?.focus();
              }, 100);
            }, 3000, 'step0-show-next');
            
            timeoutRefs.current.push(timeout5);
          }, 1000, 'step0-highlight-station');
          
          timeoutRefs.current.push(timeout4);
        }, 3000, 'step0-icon-animation');
        
        timeoutRefs.current.push(timeout3);
      }, 2000, 'step0-highlight-icon');
      
      timeoutRefs.current.push(timeout2);
    }, 3000, 'step0-train-center');
    
    timeoutRefs.current.push(timeout1);
  }

  const handleNextKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sounds.click();
      goToStep('first', setGameStateRef, 1);
      sounds.stopBgm();
      sounds.bgm();
    }
  };


  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(170%)'; // Move to right end
    } else if (startTrain) {
      transform = 'translateX(61%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div 
      className="mx-auto overflow-hidden relative h-full select-none focus:outline-none focus:ring-4 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80"
      tabIndex={1}
      aria-label="Animation showing a train arriving at the station and dropping an apple. The train will drop all objects that begin with an 'A' sound, like apple"
    >

      {(showCaption && captionsEnabled) && <CaptionDisplay message={message} />}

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


      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img src={images.master} alt="Game master character guiding the learning experience" className="h-[25vh] w-auto "/>
        <button
          ref={nextButtonRef}
          onClick={() => {
            sounds.click();
            goToStep('first', setGameStateRef, 1)
            sounds.stopBgm();
            sounds.bgm();
          }}
          onKeyDown={handleNextKeyDown}
          className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#08746c] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] focus-visible:animate-pulse"
          aria-label="Continue to next step"
          tabIndex={11}
        >
          <img src={images.next} alt="" className="h-full w-[20vw] pointer-events-none" role="presentation" />
        </button>
      </div>}




      <Background highlightStation={highlightStation} />

      <div
        className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
        style={getTrainStyles()}>

        <div className="relative h-[34vh] w-[18.5vw]" style={{ transform: 'translateZ(0)' }}>
          <img src={images.coach} alt="Train coach car carrying the apple word icon" className="h-full w-full" />

          <img
            src={images.apple}
            alt=""
            style={{ 
              animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
              filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
            }}
            className={`absolute top-[15%] left-[23%] h-[55%] w-[55%] z-40 ${iconDone ? 'opacity-0' : 'hover:cursor-pointer'} `}
            role="presentation"
          />

        </div>

        <img src={images.joint} alt="" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="Train engine pulling the coach cars" className="h-[45vh] w-auto mb-[10vh]" />
      </div>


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
  );
}