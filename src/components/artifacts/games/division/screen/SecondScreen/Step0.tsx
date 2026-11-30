import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { NewInput } from '@/components/ui/newinput';
import { goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
}

export default function Screen2Step0({ sendAdminMessage, shuffledPenguinPositions }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state2;
  const [value, setValue] = useState('');
  const [showTotal, setShowTotal] = useState(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen2Step0Message1.send) {
        sendAdminMessage(narration.Screen2Step0Message1.role, narration.Screen2Step0Message1.content);
      }
    }
  }, []);

  useEffect(() => {
    if (showTotal) {
      if (narration.Screen2Step0Message2.send) {
        sendAdminMessage(narration.Screen2Step0Message2.role, narration.Screen2Step0Message2.content);
        setTimeout(() => {
          goToStep('second', setGameStateRef, 1);
        }, 6000);
      }
    }
  }, [value]);


  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      {showTotal && <div className='absolute z-40 top-[2cqh] left-[2cqw]  flex items-center justify-center space-x-[-1cqw]'>
        <div className='text-[#1472ac] text-[1.5cqw] border-[0.15cqw] bg-white border-[#1472ac] px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw] pr-[1.5cqw]'>TOTAL</div>
        <div className='text-[1.5cqw] border-[0.15cqw] border-[#1472ac] bg-white text-black px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw]'>{totalPenguins}</div>
      </div>}
      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>

      <div className='relative top-[15cqh]'>
        {shuffledPenguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          return (
            <div
              key={index}
              className={`absolute animate-float w-[3cqw] h-[8cqh] transition-all duration-1000`}
              style={{
                position: 'absolute',
                width: '3cqw',
                height: '8cqh',
                top: shuffledPenguinPositions[index].top,
                left: animate ? shuffledPenguinPositions[index].left : '-4cqw',
                backgroundImage: `url(${images.penguin})`,
                backgroundSize: '100% 100%'
              }}>

            </div>
          );

        })}
      </div>

      <div className={`mt-[30cqh] h-[69%] relative flex flex-col items-center justify-center gap-[2.5cqh]`}>
        <div className='text-[2.5cqw] text-white'>How many penguins are waiting to cross?</div>
        <NewInput
          value={value}
          onValueChange={setValue}
          useColor={true}
          correctValue={totalPenguins.toString()}
          placeholder='?'
          onCorrect={() => {
            setShowTotal(true);
          }}
          className='text-[2cqw] bg-white text-[#74787f] placeholder:text-[#74787f] outline-none border-[0.3cqw] w-[10cqw] border-[#009eff] shadow-[0.2cqw_0.2cqw_0_0_#0f3b56] rounded-[0.5cqw] text-center'
        />
      </div>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-2px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        
        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }
      `}</style>


    </div>
  );
}