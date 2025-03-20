import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import background1 from '../../assets/bg-big-without-chest.png'
import chestclose from '../../assets/chest-with-border.png'
import { goToStep } from '../../utils/helper';

export default function Screen2Step0({ sendAdminMessage }: BaseProps) {

  const decimalClassName = 'w-[4vh] h-[4vh] py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();

  const n = gameStateRef.current.state2.key.numerator;
  const a = gameStateRef.current.state2.key.denominator_1;
  const b = gameStateRef.current.state2.key.denominator_2;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if(narration.Screen1Step0Message1.send){
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content, () => {
          goToStep('second', setGameStateRef, 1)
        });
      }
    }
  }, []);


  return (
    <div className="mx-auto max-h-screen overflow-hidden" style={{ backgroundImage: `url(${background1.src})`, backgroundSize: '100% 100%' }}>

      <div className='min-h-screen min-w-full pr-[5vw] translate-y-[10vh] flex flex-col justify-center items-center'>
        <img src={chestclose.src}
          className='absolute scale-[1.2] z-10 w-[83vh] h-auto'
          alt="chest"
        />
        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10  translate-x-[3.2vh] -translate-y-[24.2vh]`}>
          <div className={decimalClassName}></div>
          <div className='border-4 h-0 rounded-full border-white'></div>
          <div className={decimalClassName}></div>
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-x-[22.5vh] text-[3.5vh]'>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>?</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh]  text-center rounded-[0.6vw] border border-black leading-none'>?</div>
        </div>
      </div>
    </div>
  );
}