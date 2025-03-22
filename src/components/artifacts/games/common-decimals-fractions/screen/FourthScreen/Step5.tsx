import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import Dialogbox4 from '../../components/dialogbox4';
import { useEffect, useRef, useState } from 'react';
import Dialogbox5 from '../../components/dialogbox5';


export default function Screen4Step5({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state4.key.numerator;
  const a = gameStateRef.current.state4.key.denominator_1;
  const b = gameStateRef.current.state4.key.denominator_2;


  const [nextStep, setNextStep] = useState(false);

  const narration = useNarrations();

  const hasGameStarted = useRef(false);

  useEffect(() => {
    if (!hasGameStarted.current) {
      hasGameStarted.current = true;
      if (narration.Screen3Step5Message1.send) {
        narration.Screen3Step5Message1.send = false;
        sendAdminMessage(narration.Screen3Step5Message1.role, narration.Screen3Step5Message1.content);
      }
    }
  }, []);

  useEffect(() => {
    if (nextStep) {
      if (narration.Screen3Step5Message2.send) {
        narration.Screen3Step5Message2.send = false;
        sendAdminMessage(narration.Screen3Step5Message2.role, narration.Screen3Step5Message2.content);
      }
    }
  }, [nextStep]);

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }} className='hover:cursor-pointer hover:scale-[1.1] z-10 transition-all duration-300 absolute right-[3vh] select-none top-[3vh] text-[4vh] w-[7vh] h-[6.5vh] pb-[0.7vh] flex justify-center items-center text-[#8A1900]'>
        ?
      </div>

      <div className={`inset-0 absolute ${nextStep ? 'opacity-0' : 'opacity-100 z-10'}`}>
        <Dialogbox4 onNext={() => { setNextStep(true); }} numerator={n} denominator={a * b} sendAdminMessage={sendAdminMessage} />
      </div>

      <div className={`inset-0 absolute ${nextStep ? 'opacity-100 z-10' : 'opacity-0'}`}>
        <Dialogbox5 onNext={() => { goToStep('fourth', setGameStateRef, 6); }} onPrevious={() => { setNextStep(false); }} numerator={n} denominator={a * b} sendAdminMessage={sendAdminMessage} />
      </div>

      <div className='relative h-full min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
        <img src={images.chest}
          className='absolute scale-[1.2] h-[52vh] w-auto z-10'
          alt="chest"
        />

        <div className='flex flex-wrap content-start absolute -translate-y-[1.5vh] translate-x-[3.7vh] w-[17vh] h-[17vh] z-20'>
          {Array.from({ length: (10 / b) * n }, (_, i) => (
            true && (
              <img
                key={`numerator-${i}`}
                style={{ height: `${100 / a}%` }}
                className='w-[1.7vh]'
                src={images.yellowKeyBar}
                alt="numerator"
              />
            )
          ))}
        </div>
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>
      </div>
    </div>
  );
}