import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { sounds } from '../../utils/sound';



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
      }, 2000);
      if (narration.Screen2Step3Message1.send) {
        sendAdminMessage(narration.Screen2Step3Message1.role, narration.Screen2Step3Message1.content);
      }
      setTimeout(() => {
        goToStep('second', setGameStateRef, 4);
      }, 9000);
    }
  }, []);


  return (
    <div className="mx-auto h-full overflow-hidden select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>

      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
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
                        <div key={`penguin-${penguinIndex}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%', animationDelay: `${adjustedIndex * 0.3 + penguinIndex * 0.1}s` }} className='animate-bounce w-[3vw] h-[8vh]'>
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
      `}</style>


    </div>
  );
}