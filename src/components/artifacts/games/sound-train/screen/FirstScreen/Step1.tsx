import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';

interface Screen1Step1Props extends BaseProps {

}

export default function Screen1Step1({ sendAdminMessage }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.words[0];
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [moveIcon, setMoveIcon] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [highlightIcon, setHighlightIcon] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          setHighlightIcon(true);
        }, 3000);
        setTimeout(() => {
          sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content, () => {
            sendAdminMessage(narration.Screen1Step1Message2.role, narration.Screen1Step1Message2.content);
          });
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
      transform = 'translateX(62%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden  w-full relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">

      {/* Full screen overlay
      {false && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={images.apple}
            alt="apple"
            className="absolute bottom-[20vh] left-[50vw] h-[15.75vh] w-[9vw] z-40"
          />
        </div>
      )} */}

      {showNext && <NextButton onClick={() => goToStep('first', setGameStateRef, 2)} />}


      <Background highlightStation={highlightStation} />

      <div
        className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
        style={getTrainStyles()}>

        <div className="relative h-[35vh] w-[20vw] moveicon " style={{ transform: 'translateZ(0)' }}>
          <img src={images.coach} alt="coach" className="h-full w-full" />

          <img
            src={images.apple}
            alt="apple"
            style={{ animation: moveIcon ? 'moveicon 1.5s ease-in-out 1' : highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none'}}
            className={`absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 ${moveIcon ? 'opacity-0' : 'hover:cursor-pointer'} `}
            onClick={() => {
              setMoveIcon(!moveIcon);
              setHighlightIcon(false);

              setTimeout(() => {
                setHighlightStation(true);
                setEnd(true);
                setTimeout(() => {
                  setShowNext(true);
                }, 3000);
              }, 1000);
            }}
          />

        </div>

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[10vh]" />
      </div>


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
          100% {
            transform: translate(5vw, -50vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }

      `}</style>


    </div>
  );
}