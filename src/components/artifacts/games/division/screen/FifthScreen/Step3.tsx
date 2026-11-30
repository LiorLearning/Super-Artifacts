import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';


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


      <div className='relative top-[15cqh]'>
        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex) => (
          <div
            key={`penguin-${penguinIndex}`}
            className="absolute transition-all duration-500 animate-float w-[3cqw] h-[8cqh]"
            style={{
              width: '3cqw',
              height: '8cqh',
              top: currentPositions[penguinIndex].top,
              left: currentPositions[penguinIndex].left,
              backgroundImage: `url(${images.penguin})`,
              backgroundSize: '100% 100%',
              zIndex: 1
            }}
          />
        ))}
      </div>


      <div className={`mt-[30cqh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]  transition-all duration-1000 ${animate ? 'translate-x-[50%] opacity-0' : 'translate-x-0 opacity-100'}`}>
          <div className='flex items-center justify-center gap-[3cqw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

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
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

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