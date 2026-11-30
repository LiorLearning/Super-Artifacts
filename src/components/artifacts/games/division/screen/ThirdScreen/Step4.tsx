import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';




export default function Screen3Step4({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();






  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state3;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sendAdminMessage('agent', narration.Screen3Step4Message1.content)
    }
  }, []);

  const [buttonPressed, setButtonPressed] = useState({
    A: false,
    B: false,
    C: false,
  });







  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">



      <div className="absolute z-10 inset-0 bg-[#2089CA]/90 flex flex-col items-center justify-center right-0  gap-[3cqh] text-white">
        <div className='flex justify-center items-center gap-[1.5cqw] scale-110 my-[4cqh]'>
          <div className='text-[2cqw] text-black bg-white w-[4cqw] h-[8cqh] flex justify-center items-center'>{totalPenguins}</div>
          <div className='text-[3cqw] text-white'>÷</div>
          <div className='text-[2cqw] text-black bg-white w-[4cqw] h-[8cqh] flex justify-center items-center'>{totalSmallIceBlocks}</div>
          <div className='text-[2.5cqw] text-white'>=</div>
          <div className='text-[2cqw] text-black bg-white w-[4cqw] h-[8cqh] flex justify-center items-center'>{totalPenguins / totalSmallIceBlocks}</div>
        </div>

        <div className='text-[2cqw] text-white'>How will we read this equation?</div>

        <button disabled={buttonPressed.A} onClick={() => {
          setButtonPressed({ ...buttonPressed, A: true })
          setTimeout(() => {
            goToStep('third', setGameStateRef, 5)
          }, 2000)

        }} className='flex justify-center items-center gap-[0.5cqw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75cqw] text-black  w-[3.5cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.A ? 'bg-green-200' : 'bg-white'}`}>A</div>
          <div className={`text-[1.5cqw] text-black w-[40cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.A ? 'bg-green-200' : 'bg-white'}`}>{totalPenguins} penguins divided into {totalSmallIceBlocks} groups gives {totalPenguins / totalSmallIceBlocks} in each group</div>
        </button>
        <button disabled={buttonPressed.B || buttonPressed.A} onClick={() => setButtonPressed({ ...buttonPressed, B: true })} className='flex justify-center items-center gap-[0.5cqw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75cqw] text-black  w-[3.5cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.B ? 'bg-red-200' : 'bg-white'}`}>B</div>
          <div className={`text-[1.5cqw] text-black w-[40cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.B ? 'bg-red-200' : 'bg-white'}`}>{totalSmallIceBlocks} penguins divided into {totalPenguins} groups gives {totalPenguins / totalSmallIceBlocks} in each group</div>
        </button>
        <button disabled={buttonPressed.C || buttonPressed.A} onClick={() => setButtonPressed({ ...buttonPressed, C: true })} className='flex justify-center items-center gap-[0.5cqw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75cqw] text-black  w-[3.5cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.C ? 'bg-red-200' : 'bg-white'}`}>C</div>
          <div className={`text-[1.5cqw] text-black w-[40cqw] h-[6cqh] rounded-[0.5cqw] flex justify-center items-center ${buttonPressed.C ? 'bg-red-200' : 'bg-white'}`}>{totalPenguins / totalSmallIceBlocks} penguins divided into {totalSmallIceBlocks} groups gives {totalPenguins} in each group</div>
        </button>

      </div>








      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>


      <div className={`mt-[30cqh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]  transition-all duration-1000`}>
          <div className={`flex items-center justify-center gap-[3cqw]`}>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5cqw]`}>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float  w-[3cqw] h-[8cqh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className={`flex items-center justify-center gap-[3cqw]`}>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5cqw]`}>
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

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 0, 0.8));
          }
          100% {
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
        }
        
        .animate-highlight {
          animation: highlight 1.5s ease-in-out infinite;
        }
      `}</style>


    </div>
  );
}