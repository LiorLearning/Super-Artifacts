import { useEffect, useRef, useState } from 'react';
import { BaseProps } from '../utils/types';
import { useGameState, useNarrations } from '../state-utils';
import { images } from '../utils/image';
import { formatMessage } from '../utils/helper';

interface DialogBox1Props extends BaseProps  {
  cross: boolean;
  numerator: number;
  denominator: number;
  onNext?: () => void;
  available?: boolean;
  onCross?: () => void;
}

export default function DialogBox1({ cross, numerator, denominator, sendAdminMessage, onNext, onCross }: DialogBox1Props) {

  const hasGameStartedRef = useRef(false);
  const {gameStateRef, setGameStateRef} = useGameState(); 
  const narration = useNarrations();
  
  const [showNextButton, setShowNextButton] = useState(false);
  const [transition, setTransition] = useState({
    part1: false,
    part2: false,
  });
  useEffect(() => {
    if (!hasGameStartedRef.current && !cross) {
      hasGameStartedRef.current = true;
      setTimeout(() => {
        setTransition((prev) => ({
          ...prev,
          part1: true,
        }));
      }, 1000);
      if(narration.Screen1Step1Message1.send){
        sendAdminMessage(narration.Screen1Step1Message1.role, formatMessage(narration.Screen1Step1Message1.content, {n: numerator, d: denominator}), () => {
          setTransition((prev) => ({
            ...prev,
            part2: true,
          }));
          if(narration.Screen1Step1Message2.send){
            sendAdminMessage(narration.Screen1Step1Message2.role, narration.Screen1Step1Message2.content, () => {
              setShowNextButton(true);
            });
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    if (cross) {
      setTransition(prev => ({
        part1: true,
        part2: true,
      }));
      setShowNextButton(true);
    }
  }, [cross]);

  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
      <div className={`bg-[#4d2c00] relative border-[1vh] rounded-[5vh] flex flex-col items-center w-[85%] p-[3vh] text-white justify-center`}>

        {cross && <div className='absolute top-[1vw] right-[2vw] text-[2vw] z-50 hover:scale-[1.2] transition-all duration-300 cursor-pointer'
          onClick={() => {
            onCross?.();
          }}>X</div>}


        <div className={`flex items-center text-[#8A1900] justify-center h-[10vh] text-[2.4vh] w-[50vh] pb-[1vh] pl-[2vh]`}
          style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }}>
          FIND EQUIVALENT FRACTION
        </div>

        <div className={`flex items-center justify-center gap-[2.5vh] mt-[3vh] scale-[0.8]`}>
          <div className={`flex flex-col items-center justify-start relative transition-opacity duration-500 ${transition.part1 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.chestNoShadow})`, backgroundSize: '100% 100%' }} className={`w-[20vw] h-[12vw] mb-[4vw]`}></div>
            <div className='absolute top-[3.95vw] left-[1.58vw] flex flex-col justify-center items-center pb-[1.58vw] z-10 text-[1.84vw] scale-[0.5]'>
              <div className='bg-white p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>{numerator}</div>
              <div className='px-[2vw] border-b-[0.11vw] my-[0.26vw] border-white'></div>
              <div className='bg-white p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>{denominator}</div>
            </div>
          </div>

          <div className={`text-[3.68vw] pb-[2.5vw] transition-opacity duration-500 ${transition.part1 ? 'opacity-100' : 'opacity-0'}`}>+</div>

          <div className={`flex flex-col items-center justify-start relative -translate-y-[1vw] transition-opacity duration-500 ${transition.part1 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.Key})`, backgroundSize: '100% 100%' }} className={`w-[6.32vw] h-[10.53vw] mx-[1.05vw]`}></div>
            <div className={`text-[3.68vw] absolute top-[0.21vw] left-1/2 -translate-x-1/2`}>?</div>
          </div>

          <div className={`text-[3.68vw] pb-[2.5vw] transition-opacity duration-500 ${transition.part2 ? 'opacity-100' : 'opacity-0'}`}>=</div>


          <div className={`flex flex-col items-center justify-start relative transition-opacity duration-500 ${transition.part2 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.chestNoShadowKey})`, backgroundSize: '100% 100%' }} className={`w-[20vw] h-[15.79vw]`}></div>

            <div className='absolute top-[3.95vw] left-[1.58vw] flex flex-col justify-center items-center pb-[1.58vw] z-10 text-[1.84vw] scale-[0.5]'>
              <div className='bg-white p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>{numerator}</div>
              <div className='px-[2vw] border-b-[0.11vw] my-[0.26vw] border-white'></div>
              <div className='bg-white p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>{denominator}</div>
            </div>

            <div className='absolute top-[3.95vw] right-[5.2vw] flex flex-col justify-center items-center pb-[1.58vw] z-10 text-[1.84vw] scale-[0.5]'>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>?</div>
              <div className='px-[2vw] border-b-[0.11vw] my-[0.26vw] border-white'></div>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[0.53vw] w-[2.89vw] text-center rounded-[0.6vw] border border-black leading-none text-black'>?</div>
            </div>
          </div>
        </div>

        <button className={`bg-[#ffd700] border-[0.2vh] border-black px-[3.5vh] leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300 ${showNextButton  ? 'opacity-100' : 'opacity-50'}`}
          onClick={() => {
            if(showNextButton) {
              onNext?.();
            }
          }}>
          {'NEXT >>'}
        </button>

        <div className={'flex justify-center items-center  gap-[2vh] mt-[4vh]'}>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
          <div className={`w-[8vh] h-[0.7vh] bg-white`}></div>
        </div>
      </div>
    </div>
  );
}


