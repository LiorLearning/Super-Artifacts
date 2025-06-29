import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { sounds } from '../../utils/sound';




export default function Screen1Step3({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [showPopUp, setShowPopUp] = useState(false);
  const [animate, setAnimate] = useState(false);

  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state1;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setAnimate(true);

      setTimeout(() => {
        setShowPopUp(true);
        setAnimate(false);
      }, 3500);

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
    <div className="mx-auto h-full overflow-hidden  select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>


      {showPopUp && <div className="fixed inset-0 bg-[#2089CA]/80 z-50 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5vh]">
        <div className='text-[6vh] text-white'>LEVEL 1 COMPLETE</div>
        {/* <button 
            className="bg-white text-[#1C648F] text-[3vh] py-[2vh] w-[15vw] rounded-tl-[1vw] border-[0.2vw] border-[#1C648F] shadow-[0vh_0.8vh_0_0_#3391bb] rounded-br-[1vw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb]"
            onClick={() => {
              handlePlayAgain();
            }}
          >
            PLAY AGAIN
          </button> */}

        <button
          className="bg-white text-[#1C648F] text-[3vh] py-[2vh] w-[15vw] rounded-tl-[1vw] border-[0.2vw] border-[#1C648F] shadow-[0vh_0.8vh_0_0_#3391bb] rounded-br-[1vw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb]"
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
      </div>}

      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="iceberg" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="iceberg" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="iceberg" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>





      <div className='relative top-[18vh]'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh] scale-y-[1]' />
      </div>

      <div className={`mt-[30vh] h-[69%] relative z-20`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh] opacity-0 transition-all duration-100 ${animate ? 'animate-penguins-move' : ''}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%', animationDelay: `${index * 0.3}s` }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center animate-ice-block-group'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, penguinIndex) => (
                      <div key={`penguin-${penguinIndex}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%', animationDelay: `${index * 0.3 + penguinIndex * 0.1}s` }} className='w-[3vw] h-[8vh] animate-bounce'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => {
              const topRowCount = Math.floor(totalSmallIceBlocks / 2);
              const adjustedIndex = topRowCount + index;
              return (
                <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%', animationDelay: `${adjustedIndex * 0.3}s` }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center animate-ice-block-group'>
                  <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                    <div className='flex items-center justify-center space-x-[-1.5vw]'>
                      {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, penguinIndex) => (
                        <div key={`penguin-${penguinIndex}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%', animationDelay: `${adjustedIndex * 0.3 + penguinIndex * 0.1}s` }} className='animate-float w-[3vw] h-[8vh]'>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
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

        @keyframes penguins-move {
          0% {
            transform: translateX(-100%);
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 1;
          }
        }
        
        .animate-penguins-move {
          animation: penguins-move 8s ease-out;
        }

        .animate-ice-block-group {
          animation-fill-mode: both;
        }

        @keyframes high-bounce {
          0%, 100% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: translateY(-25px);
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }
        
        .animate-bounce {
          animation: high-bounce 1s infinite;
        }
      `}</style>


    </div>
  );
}