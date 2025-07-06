import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import train from '../../images/train.png';
import coach from '../../images/coach.png';
import green_light from '../../images/green_light.png';
import joint from '../../images/joint.png';
import green_mountain1 from '../../images/green_mountain1.png';
import apple from '../../images/apple.png';
import callout from '../../images/callout.png';
import light from '../../images/light.png';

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
      transform = 'translateX(150%)'; // Move to right end
    } else if (start) {
      transform = 'translateX(36%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden  relative h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">

      <Background />

      {/* Light */}
      <img src={moveIcon ? green_light.src : light.src} alt="green_light" className="absolute z-30 bottom-[35vh] left-0 h-[56vh] w-[18vw]" />
      <img src={green_mountain1.src} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={green_mountain1.src} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" />


      {/* Train */}
      <div
        className="absolute bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}>

        <div className="relative h-[40vh] w-auto -mb-[1vh]">
          <img src={coach.src} alt="coach" className="h-full w-auto" />

          <img
            src={apple.src}
            alt="apple"
            style={{ animation: moveIcon ? 'moveicon 1.5s ease-in-out 1' : showCallout ? 'appleBlink 1.5s ease-in-out infinite' : 'none' }}
            className={`absolute top-[18%] left-[18%] z-40 h-[50%] w-[65%] ${moveIcon ? 'opacity-0' : 'hover:cursor-pointer'} `}
            onClick={() => {
              setMoveIcon(!moveIcon);
              setShowCallout(false);
              setTimeout(() => {
                setEnd(true);
                setTimeout(() => {
                  goToStep('first', setGameStateRef, 2);
                }, 3000);
              }, 1000);
            }}
          />

          <div style={{ backgroundImage: `url(${callout.src})`, backgroundSize: '100% 100%' }} className={`absolute z-50 top-[-30%] left-0 h-[12vh] min-w-[60%]  px-[12%] flex justify-center items-center text-[2.5vh] font-bold pb-[1vh] transition-opacity duration-1000 ${showCallout ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-[#6f2a14] w-auto">{word} it starts with /ā/</span>
          </div>
        </div>

        <img src={joint.src} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        <img src={train.src} alt="train" className="h-[45vh] w-auto mb-[1vh]" />
      </div>


      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px white) drop-shadow(0 0 20px white);
          animation: appleBlink 1.5s ease-in-out infinite;
        }

        @keyframes appleBlink {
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
          20% {
            position: absolute;
            transform: translate(1vw, -10vh) scale(0.8);
            rotate: 10deg;
            opacity: 0.9;
          }
          40% {
            position: absolute;
            transform: translate(2vw, -20vh) scale(0.6);
            rotate: 20deg;
            opacity: 0.8;
          }
          60% {
            position: absolute;
            transform: translate(3vw, -30vh) scale(0.4);
            rotate: 30deg;
            opacity: 0.7;
          }
          80% { 
            position: absolute;
            transform: translate(4vw, -40vh) scale(0.2);
            rotate: 40deg;
            opacity: 0.6;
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