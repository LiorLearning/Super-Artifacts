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
    <div className="mx-auto relative h-full overflow-hidden select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>

      {showTotal && <div className='absolute z-40 top-[2vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{totalPenguins}</div>
      </div>}
      
      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="iceberg" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="iceberg" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="iceberg" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>


      <div className='relative top-[18vh]'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>

      <div className='relative top-[15vh]'>
        {shuffledPenguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          return (
            <div
              key={index}
              className={`absolute animate-float w-[3vw] h-[8vh] transition-all duration-1000`}
              style={{
                position: 'absolute',
                width: '3vw',
                height: '8vh',
                top: shuffledPenguinPositions[index].top,
                left: animate ? shuffledPenguinPositions[index].left : '-4vw',
                backgroundImage: `url(${images.penguin})`,
                backgroundSize: '100% 100%'
              }}>

            </div>
          );

        })}
      </div>

      <div className={`mt-[30vh] h-[69%] relative flex flex-col items-center justify-center gap-[2.5vh]`}>
        <div className='text-[2.5vw] text-white'>How many penguins are waiting to cross?</div>
        <NewInput
          value={value}
          onValueChange={setValue}
          useColor={true}
          correctValue={totalPenguins.toString()}
          placeholder='?'
          onCorrect={() => {
            setShowTotal(true);
          }}
          className='text-[2vw] bg-white text-[#74787f] placeholder:text-[#74787f] outline-none border-[0.3vw] w-[10vw] border-[#009eff] shadow-[0.2vw_0.2vw_0_0_#0f3b56] rounded-[0.5vw] text-center'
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