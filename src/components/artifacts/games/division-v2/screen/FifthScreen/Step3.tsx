import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { sounds } from '../../utils/sound';


interface Screen5Step3Props extends BaseProps {
  groupedPenguins: number[][];
  currentPositions: { top: string; left: string }[];
}

export default function Screen5Step3({ sendAdminMessage, groupedPenguins, currentPositions }: Screen5Step3Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);

  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state5;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      if (narration.Screen4Step3Message1.send) {
        if (totalPenguins % totalSmallIceBlocks == 1) {
          sendAdminMessage(narration.Screen4Step3Message1.role, narration.Screen4Step3Message1.content, () => {
            sendAdminMessage(narration.Screen4Step3Message2.role, narration.Screen4Step3Message2.content, () => {
              setAnimate(true);
              setTimeout(() => {
                goToStep('fifth', setGameStateRef, 4);
              }, 1500);
            });
          });
        } else {
          sendAdminMessage('agent', "These penguins are REMAINDER.", () => {
            sendAdminMessage(narration.Screen4Step3Message2.role, narration.Screen4Step3Message2.content, () => {
              setAnimate(true);
              setTimeout(() => {
                goToStep('fifth', setGameStateRef, 4);
              }, 1500);
            });
          });
        }
      }
    }
  }, []);

  const ungroupedPenguins = Array.from({ length: totalPenguins })
    .map((_, i) => i)
    .filter(index => !groupedPenguins.some(group => group.includes(index)));


  return (
    <div className="mx-auto relative h-full overflow-hidden select-none" style={{ backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%' }}>

      {true && <div className='absolute z-40 top-[2vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{totalPenguins}</div>
      </div>}

      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' />
          <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>

      <div className='relative top-[18vh]'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>

      <div className='relative top-[15vh]'>
        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex) => (
          <div
            key={`penguin-${penguinIndex}`}
            className="absolute transition-all duration-500 animate-float"
            style={{
              width: '2.8vw',
              height: '7.7vh',
              top: currentPositions[penguinIndex].top,
              left: currentPositions[penguinIndex].left,
              backgroundImage: `url(${images.NEWsad})`,
              backgroundSize: '100% 100%',
              zIndex: 1
            }}
          />
        ))}
      </div>

      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-[50%] opacity-0' : 'translate-x-0 opacity-100'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks === 2 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 2 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3vw] h-[8vh]'>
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