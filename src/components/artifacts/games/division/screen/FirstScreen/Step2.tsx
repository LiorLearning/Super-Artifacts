import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';


interface Screen1Step1Props extends BaseProps {
  //current original penguin positions
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
  currentPositions: Array<{ top: string, left: string }>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{ top: string, left: string }>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
}

export default function Screen1Step2({ sendAdminMessage, shuffledPenguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);



  const totalPenguins = 10;
  const totalSmallIceBlocks = 2 as number;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen1Step1Message1.send) {
        // sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content);
      }
    }
  }, []);

  function handleDoneClick() {
    goToStep('first', setGameStateRef, 3);
  }

  // Get all penguins that aren't in any group
  const ungroupedPenguins = Array.from({ length: totalPenguins })
    .map((_, i) => i)
    .filter(index => !groupedPenguins.some(group => group.includes(index)));

  return (
    <div className="mx-auto h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30vh] absolute' />
      </div>


      <div className='relative top-[18vh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>

      <div className='relative top-[15vh]'>
        {/* Render grouped penguins */}
        {groupedPenguins.map((group, groupIdx) => {

          const firstPenguinLeft = parseFloat(currentPositions[group[0]].left);

          return (
            <div
              key={`group-${groupIdx}`}
              className="h-fit w-fit absolute flex flex-col items-center justify-center gap-[1vh]"
              style={{
                top: `${parseFloat(currentPositions[group[0]].top) - 4.5}vh`,
                left: firstPenguinLeft + 'vw'
              }}>

              {/* Group counter */}
              <div className=" bg-[#2f729c] text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold"
                style={{
                  zIndex: 20
                }}>
                {group.length}
              </div>

              {/* Render penguins in this group */}
              <div className='flex items-center justify-center space-x-[-1.5vw]'>
                {group.map((penguinIndex, i) => {
                  return (
                    <div
                      key={`penguin-${penguinIndex}`}
                      className={'transition-all duration-500 animate-float w-[3vw] h-[8vh]'}
                      style={{
                        width: '3vw',
                        height: '8vh',
                        backgroundImage: `url(${images.penguin})`,
                        backgroundSize: '100% 100%',
                        zIndex: i === 0 ? 10 : 1,
                      }}>
                    </div>
                  )
                })}
              </div>
            </div>
          );
        })}

        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex) => (
          <div
            key={`penguin-${penguinIndex}`}
            className="absolute transition-all duration-500 animate-float w-[3vw] h-[8vh]"
            style={{
              width: '3vw',
              height: '8vh',
              top: currentPositions[penguinIndex].top,
              left: currentPositions[penguinIndex].left,
              backgroundImage: `url(${images.penguin})`,
              backgroundSize: '100% 100%',
              zIndex: 1
            }}
          />
        ))}
      </div>

      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks === 2 ? 2 : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 2 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[12vw] h-[14vh]'>
              </div>
            ))}
          </div>}
        </div>


        <div className='absolute bottom-0 translate-y-[-5vh] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[2vw]'>
          <button onClick={handleDoneClick} className='bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb]'>DONE</button>
          <button onClick={() => goToStep('first', setGameStateRef, 1)} className='bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb]'>TRY AGAIN</button>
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
        
        .group-container {
          position: relative;
        }
      `}</style>
    </div>
  );
}