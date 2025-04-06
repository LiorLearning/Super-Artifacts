import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { formatMessage, goToStep } from '../../utils/helper';

interface Screen6Step0Props extends BaseProps {
  penguinPositions: Array<{ top: string, left: string }>;
}

export default function Screen6Step0({ sendAdminMessage, penguinPositions }: Screen6Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state6;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);

      if (narration.Screen6Step0Message1.send) {
        sendAdminMessage(narration.Screen6Step0Message1.role, formatMessage(narration.Screen6Step0Message1.content, { a: totalPenguins }));
      }

      // setTimeout(() => {
      //   goToStep('sixth', setGameStateRef, 1);
      // }, 6000);
    }
  }, []);



  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      {true && <div className='absolute z-40 top-[2vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{totalPenguins}</div>
      </div>}
      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30vh] absolute' />
      </div>


      <div className='relative top-[18vh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>

      <div className='relative top-[15vh]'>
        {penguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          return (
            <div
              key={index}
              className={`absolute animate-float w-[3vw] h-[8vh] transition-all duration-1000`}
              style={{
                position: 'absolute',
                width: '3vw',
                height: '8vh',
                top: penguinPositions[index].top,
                left: animate ? penguinPositions[index].left : '-4vw',
                backgroundImage: `url(${images.penguin})`,
                backgroundSize: '100% 100%'
              }}>
            </div>
          );

        })}
      </div>

      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh]'>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh]'>
              </div>
            ))}
          </div>}
        </div>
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