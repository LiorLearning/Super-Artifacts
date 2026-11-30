import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToScreen } from '../../utils/helper';




export default function Screen4Step6({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();

  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state1;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      if (narration.Screen1Step3Message1.send) {
        sendAdminMessage(narration.Screen1Step3Message1.role, narration.Screen1Step3Message1.content);
      }
    }
  }, []);


  return (
    <div className="mx-auto h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">


      <div className="fixed inset-0 bg-[#2089CA]/80 z-50 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5cqh]">
        <div className='text-[6cqh] text-white'>LEVEL 4 COMPLETE</div>
          
          <button 
            className="bg-white text-[#1C648F] text-[3cqh] py-[2cqh] w-[15cqw] rounded-tl-[1cqw] border-[0.2cqw] border-[#1C648F] shadow-[0cqh_0.8cqh_0_0_#3391bb] rounded-br-[1cqw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5cqh_0.5cqh_0_0_#3391bb]"
            onClick={() => {
             goToScreen('fifth', setGameStateRef);
            }}
          >
            NEXT LEVEL
          </button>
      </div>

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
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