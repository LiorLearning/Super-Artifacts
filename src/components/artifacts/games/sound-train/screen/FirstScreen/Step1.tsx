import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';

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
  const [ , set ] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        sounds.Step1();
        sounds.trainwhistle();

        setTimeout(() => {
        
          sounds.apple();
          setTimeout(() => {
            setHighlightIcon(true);
          }, 4000);
        }, 3000);

      }, 1000);
    }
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
    set (true);
    setIconAnimation(true);
    sounds.click();
    setTimeout(() => {
      setIconAnimation(false);
      sounds.icondrop();
    }, 3000);
    
    setHighlightIcon(false);
    setIconDone(true);

    setTimeout(() => {
      setHighlightStation(true);
      setEnd(true);
      setSuccess(true);
      sounds.nextstep();
      setTimeout(() => {
        setShowNext(true);
      }, 3000);
    }, 3000);
  }

  return (
    <div className="mx-auto overflow-hidden  w-full relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">

      {iconAnimation && (
        <div className="fixed inset-0 w-full h-full bg-black/50 z-20 pointer-events-none">
          <img
            src={images.apple}
            alt="apple"
            style={{ animation: 'moveicon 3s ease-in-out 1' }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[15.75vh] w-[9vw] z-40"
          />
        </div>
      )}

      {showNext && <NextButton onClick={() => {
        sounds.click();
        goToStep('first', setGameStateRef, 2);
      }} />}


      <Background highlightStation={highlightStation} />

      <div
        className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
        style={getTrainStyles()}>

        <div className="relative h-[35vh] w-[20vw]" style={{ transform: 'translateZ(0)' }}>
          <img src={images.coach} alt="coach" className="h-full w-full" />

          <button
            type="button"
            aria-label="apple"
            disabled={!highlightIcon || iconDone}
            onClick={() => {
              if (highlightIcon && !iconDone) handleIconClick();
            }}
            className={`absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 p-0 m-0 border-none bg-transparent focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.7vh] focus:rounded-[1vh] ${iconDone ? 'opacity-0 pointer-events-none' : 'hover:cursor-pointer'}`}
            style={{ animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
            tabIndex={highlightIcon && !iconDone ? 0 : -1}
          >
            <img
              src={images.apple}
              alt="apple"
              className="h-full w-full"
              draggable={false}
              aria-hidden="true"
            />
          </button>

          {highlightIcon && <img src={images.click}  onClick={handleIconClick} alt="click" className="absolute top-[35%] left-[40%] h-[35%] w-[35%] z-40 hover:cursor-pointer" />}

        </div>

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[10vh]" />
      </div>

      {success && <SuccessAnimation />}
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