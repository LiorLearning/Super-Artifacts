import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';



interface Screen2Step1Props extends BaseProps {
  //current original penguin positions
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
  currentPositions: Array<{ top: string, left: string }>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{ top: string, left: string }>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
}

export default function Screen2Step1({ sendAdminMessage, shuffledPenguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins }: Screen2Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);



  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state2;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setCurrentPositions(shuffledPenguinPositions);
      setSelectedPenguins([]);
      setGroupedPenguins([]);

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen2Step1Message1.send && totalPenguins == 18 && totalSmallIceBlocks == 3) {
        sendAdminMessage(narration.Screen2Step1Message1.role, narration.Screen2Step1Message1.content);
      }
    }
  }, []);


  function handleGroupClick() {
    if (selectedPenguins.length < 2) return;

    const newPositions = [...currentPositions];

    // Calculate average top position from all selected penguins
    let totalTop = 0;
    let minLeft = Infinity;

    // Find the average top position and minimum left position
    selectedPenguins.forEach(index => {
      const position = currentPositions[index];
      totalTop += parseFloat(position.top);
      const leftValue = parseFloat(position.left);
      if (leftValue < minLeft) {
        minLeft = leftValue;
      }
    });

    const averageTop = totalTop / selectedPenguins.length;

    // Update positions for all selected penguins
    selectedPenguins.forEach((index, i) => {
      const offsetLeft = i * 1.5; // Increment by 1.5vw for each subsequent penguin
      newPositions[index] = {
        top: `${averageTop}vh`,
        left: `${minLeft + offsetLeft}vw`
      };
    });

    setCurrentPositions(newPositions);
    setGroupedPenguins((prev: number[][]) => [...prev, [...selectedPenguins]]);
    setSelectedPenguins([]); // Clear selection after grouping
  }

  function handleUnGroupClick() {
    setCurrentPositions(shuffledPenguinPositions);
    setSelectedPenguins([]);
    setGroupedPenguins([]);
  }

  function handlePenguinClick(index: number) {
    // Check if penguin is already in any group
    const isInAnyGroup = groupedPenguins.some(group => group.includes(index));
    if (isInAnyGroup) return;

    setSelectedPenguins(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        return [...prev, index];
      }
    });
  }

  function handleDoneClick() {
    if (groupedPenguins.length < totalSmallIceBlocks) {
      sendAdminMessage('agent', narration.Screen1Step1Message2.content);
      return;
    }
    goToStep('second', setGameStateRef, 2);
  }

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
        {currentPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          if (index < currentPositions.length) {
            const groupIndex = groupedPenguins.findIndex(group => group.includes(index));
            const isFirstInGroup = groupIndex !== -1 && groupedPenguins[groupIndex][0] === index;

            let numberLeftPosition = '';
            if (isFirstInGroup) {
              const group = groupedPenguins[groupIndex];
              const firstPenguinLeft = parseFloat(currentPositions[group[0]].left);
              const lastPenguinLeft = parseFloat(currentPositions[group[group.length - 1]].left);
              numberLeftPosition = `${((firstPenguinLeft + lastPenguinLeft) / 2) - firstPenguinLeft}vw`;
            }

            return (
              <div
                key={index}
                onClick={() => handlePenguinClick(index)}
                className={`absolute transition-all duration-500 animate-float w-[3vw] h-[8vh] 
                  ${selectedPenguins.includes(index) ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}
                style={{
                  position: 'absolute',
                  width: '3vw',
                  height: '8vh',
                  top: currentPositions[index].top,
                  left: currentPositions[index].left,
                  backgroundImage: `url(${images.penguin})`,
                  backgroundSize: '100% 100%',
                  zIndex: groupedPenguins.some(group => group.includes(index)) ? (isFirstInGroup ? 10 : 1) : 20
                }}>
                {isFirstInGroup && (
                  <div className="absolute top-[-4.5vh] bg-[#2f729c]  text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold"
                    style={{
                      left: numberLeftPosition,
                      transform: 'translateX(50%)',
                      zIndex: 30
                    }}>
                    {groupedPenguins[groupIndex].length}
                  </div>
                )}
              </div>
            );
          }
          return null;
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


        <div className='absolute bottom-0 translate-y-[-5vh] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[2vw]'>
          <button onClick={handleGroupClick} className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb] ${selectedPenguins.length < 2 ? 'opacity-50' : ''}`}>GROUP</button>
          <button onClick={handleUnGroupClick} className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb] ${groupedPenguins.length === 0 ? 'opacity-50' : ''}`}>UNGROUP</button>
          <button onClick={handleDoneClick} className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb] ${groupedPenguins.length < totalSmallIceBlocks ? 'opacity-50' : ''}`}>DONE</button>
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