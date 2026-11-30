import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';



export default function Screen2Step3({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);



  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state2;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen2Step3Message1.send) {
        sendAdminMessage(narration.Screen2Step3Message1.role, narration.Screen2Step3Message1.content);
      }
      setTimeout(() => {
        goToStep('second', setGameStateRef, 4);
      }, 9000);
    }
  }, []);


  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      {true && <div className='absolute z-40 top-[2cqh] left-[2cqw]  flex items-center justify-center space-x-[-1cqw]'>
        <div className='text-[#1472ac] text-[1.5cqw] border-[0.15cqw] bg-white border-[#1472ac] px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw] pr-[1.5cqw]'>TOTAL</div>
        <div className='text-[1.5cqw] border-[0.15cqw] border-[#1472ac] bg-white text-black px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw]'>{totalPenguins}</div>
      </div>}

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>


      <div className={`mt-[30cqh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3cqw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-7.5cqh]'>
                  <div className="bg-white text-[#2f729c] px-[0.5cqw] py-[0.2cqh] rounded-full text-[1.2cqw] font-bold z-20">
                    {totalPenguins / totalSmallIceBlocks}
                  </div>
                  <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3cqw] h-[8cqh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3cqw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-7.5cqh]'>
                  <div className="bg-white text-[#2f729c] px-[0.5cqw] py-[0.2cqh] rounded-full text-[1.2cqw] font-bold z-20">
                    {totalPenguins / totalSmallIceBlocks}
                  </div>
                  <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3cqw] h-[8cqh]'>
                      </div>
                    ))}
                  </div>
                </div>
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