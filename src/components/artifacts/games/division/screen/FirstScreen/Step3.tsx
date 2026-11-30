import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';




export default function Screen1Step3({ sendAdminMessage }: BaseProps) {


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

  function handlePlayAgain() {
    const totalIceBlocks = Math.floor(Math.random() * 5) + 2; // Random number between 2 and 6

    // Generate a number between 6 and 20 that is divisible by totalIceBlocks
    let totalPenguins;
    do {
      // Generate a random multiplier between 1 and 10
      const multiplier = Math.floor(Math.random() * 6) + 2;
      totalPenguins = totalIceBlocks * multiplier;
    } while (totalPenguins < 6 || totalPenguins > 20);
    
    // Update the game state with the new values
    setGameStateRef(prev => ({
      ...prev,
      state1: {
        ...prev.state1,
        totalPenguins,
        totalSmallIceBlocks: totalIceBlocks
      }
    }));

    goToStep('first', setGameStateRef, 1);
  }

  return (
    <div className="mx-auto h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">


      <div className="fixed inset-0 bg-[#2089CA]/80 z-50 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5cqh]">
        <div className='text-[6cqh] text-white'>LEVEL 1 COMPLETE</div>
          {/* <button 
            className="bg-white text-[#1C648F] text-[3cqh] py-[2cqh] w-[15cqw] rounded-tl-[1cqw] border-[0.2cqw] border-[#1C648F] shadow-[0cqh_0.8cqh_0_0_#3391bb] rounded-br-[1cqw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5cqh_0.5cqh_0_0_#3391bb]"
            onClick={() => {
              handlePlayAgain();
            }}
          >
            PLAY AGAIN
          </button> */}
          
          <button 
            className="bg-white text-[#1C648F] text-[3cqh] py-[2cqh] w-[15cqw] rounded-tl-[1cqw] border-[0.2cqw] border-[#1C648F] shadow-[0cqh_0.8cqh_0_0_#3391bb] rounded-br-[1cqw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5cqh_0.5cqh_0_0_#3391bb]"
            onClick={() => {
              // Navigate to the next level
              setGameStateRef(prev => ({
                ...prev,
                screen: 'second',
                state2: {
                  ...prev.state2,
                  step: 0
                }
              }));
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