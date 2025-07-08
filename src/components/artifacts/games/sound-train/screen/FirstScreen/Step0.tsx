import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import Background from '../../components/background';
import NextButton from '../../components/NextButton';

interface Screen1Step0Props extends BaseProps {
  
}

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.words[0];
  const [showNext, setShowNext] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setShowNext(false);

      if (narration.Screen1Step0Message1.send) {
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content, () => {
          setShowNext(true);
        });
      }
    }
  }, []);

  return (
    <div className="mx-auto overflow-hidden  relative h-full select-none">

      {showNext && <NextButton onClick={() => goToStep('first', setGameStateRef, 1)} />}

      <Background />

      <img src={images.green_light} alt="green_light" className="absolute z-30 bottom-[35vh] left-0 h-[60vh] w-[18vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" />


      {/* <div 
        className="absolute bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}
      >

        <div className="relative h-[40vh] w-auto -mb-[1vh]">
          <img src={coach.src} alt="coach" className="h-full w-auto" />
          <img src={apple.src} alt="apple" className="absolute top-[18%] left-[18%] z-40 h-[50%] w-[65%]" />
        </div>
        
        <img src={joint.src} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        <img src={train.src} alt="train" className="h-[45vh] w-auto mb-[1vh]" />
      </div> */}

    </div>
  );
}