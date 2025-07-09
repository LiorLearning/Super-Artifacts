import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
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

      {showNext && <NextButton onClick={() => {
        sounds.bgm();
        goToStep('first', setGameStateRef, 1)
      }} />}

      <img src={images.soundtrain_logo} alt="soundtrain_logo" className="absolute translate-x-[-50%] top-[8vh] left-1/2 z-10 h-[25vh]" />

      <img src={images.cloud} alt="cloud" className="absolute top-[10vh]  left-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[25vh]  left-[15%] z-10 h-[20vh]" /> 
      <img src={images.cloud} alt="cloud" className="absolute top-[28vh]  right-[25%] z-10 h-[20vh]" /> 
      <img src={images.cloud} alt="cloud" className="absolute top-[25vh]  right-[20%] z-10 h-[10vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[5vh]  right-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[2vh]  right-[22%] z-10 h-[15vh]" />

 

      <div className="absolute top-0 left-0 h-full w-full">
        <img src={images.blue_background} alt="platform" className="h-[85%] w-full" />
        
        <div style={{ backgroundImage: `url(${images.green_background})`, backgroundPosition: '100% 100%' }} 
          className="h-[20%] w-full flex flex-row justify-center items-center">

            <div style={{ backgroundImage: `url(${images.fence})`, backgroundSize: '100% 100%' }} 
              className="h-[12vh] w-[25vw] translate-y-[-10vh]">
            </div>
            
            <div style={{ backgroundImage: `url(${images.platform})`, backgroundSize: '100% 100%' }} 
              className="h-[18vh] w-[50vw] flex items-end justify-center translate-y-[-5vh]">

              <div className="w-[30%] flex items-center justify-center translate-y-[-8vh]">
                <img src={images.greenlight} alt="light" className="h-[25vh] w-auto" />
              </div>

              <div className="w-[60%] flex items-center justify-center translate-y-[-10vh]">
                <img src={images.station} alt="light" className={`h-[55vh] w-[25vw] `} />
              </div>
            </div>
            
            <div style={{ backgroundImage: `url(${images.fence})`, backgroundSize: '100% 100%' }} 
              className="h-[12vh] w-[25vw] translate-y-[-10vh]">
            </div>

        </div>
      </div>


    </div>
  );
}