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
  const [showCallout, setShowCallout] = useState(false);
  const [moveIcon, setMoveIcon] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);
  const [showNext, setShowNext] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          setShowCallout(true);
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
      transform = 'translateX(36%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden w-full relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">

      {showNext && <NextButton onClick={() => goToStep('first', setGameStateRef, 2)} />}


      <Background highlightStation={highlightStation} />

      {/* Light */}
      <img src={moveIcon ? images.green_light : images.light} alt="green_light" className="absolute z-30 bottom-[35vh] left-0 h-[56vh] w-[18vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" />


      {/* Train */}
      <div
        className="absolute bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}>

        <div className="relative h-[40vh] w-[19vw] -mb-[1vh]">
          <img src={images.coach} alt="coach" className="h-full w-auto" />

          <img
            src={images.apple}
            alt="apple"
            style={{ animation: moveIcon ? 'moveicon 1.5s ease-in-out 1' : showCallout ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
            className={`absolute top-[18%] left-[18%] z-40 h-[50%] w-[65%] ${moveIcon ? 'opacity-0' : 'hover:cursor-pointer'} `}
            onClick={() => {
              setMoveIcon(!moveIcon);
              setShowCallout(false);
              setTimeout(() => {
                setHighlightStation(true);

                setEnd(true);
                setTimeout(() => {
                  setShowNext(true);
                }, 3000);
              }, 1000);
            }}
          />

          <div style={{ backgroundImage: `url(${images.callout})`, backgroundSize: '100% 100%' }} className={`absolute z-50 top-[-30%] left-0 h-[12vh] min-w-[60%]  px-[12%] flex justify-center items-center text-[2.5vh] font-bold pb-[1vh] transition-opacity duration-1000 ${showCallout ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[#6f2a14] w-auto">{word} it starts with /ā/</span>
          </div>
        </div>

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[1vh]" />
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

      `}</style>


    </div>
  );
}