import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';



interface Screen6Step1Props extends BaseProps {
  //current original penguin positions
  penguinPositions: Array<{ top: string, left: string }>;
  currentPositions: Array<{ top: string, left: string }>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{ top: string, left: string }>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
  tryAgain: boolean;
}

export default function Screen6Step1({ sendAdminMessage, penguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins, tryAgain }: Screen6Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);
  const [num, setNum] = useState(0);
  const [groupSize, setGroupSize] = useState(0);
  const [start, setStart] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);

  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state6;
  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setCurrentPositions(penguinPositions);
      setSelectedPenguins([]);
      setGroupedPenguins([]);

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen6Step1Message1.send && !tryAgain) {
        sendAdminMessage(narration.Screen6Step1Message1.role, narration.Screen6Step1Message1.content);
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
    setCurrentPositions(penguinPositions);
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

    if (groupedPenguins.length !== totalSmallIceBlocks) {
      sendAdminMessage('agent', narration.Screen1Step1Message2.content);
      return;
    }
    goToStep('fourth', setGameStateRef, 2);
  }

  function buttonClick(size: number) {
    handleUnGroupClick(); // Clear existing groups
    setGroupSize(size); // Set the group size
    setNum(0); // Start from first group
    setStart(true);
  }

  useEffect(() => {
    if (!start) return;
    handleGroupClick();
    if (selectedPenguins.length > 0) {
    }
  }, [selectedPenguins, start]);

  useEffect(() => {
    if (!start) return;
    const totalGroups = Math.floor(totalPenguins/groupSize);
    let groupMembers = [];
    if (num < totalGroups) {
      groupMembers = Array.from({length: groupSize}, (_, i) => num*groupSize + i);
      setSelectedPenguins(groupMembers);
      setNum(prev => prev + 1);
    }
  }, [num, groupSize, start]);

  function handleDoubleClick(index: number) {
    
    setSelectedGroup(index);
    
    setTimeout(() => {
      setAnimate(false);
    }, 3000);

    setTimeout(() => {
      goToStep('sixth', setGameStateRef, 2);
    }, 4000);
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
              numberLeftPosition = `${((firstPenguinLeft + lastPenguinLeft) / 2)}vw`;
            }

            return (<>
              <div
                key={index}
                onClick={() => handlePenguinClick(index)}
                className={`absolute transition-all duration-500 animate-float w-[3vw] h-[8vh]`}
                style={{
                  position: 'absolute',
                  width: '3vw',
                  height: '8vh',
                  top: currentPositions[index].top,
                  left: currentPositions[index].left,
                  backgroundImage: `url(${images.penguin})`,
                  backgroundSize: '100% 100%',
                  zIndex: isFirstInGroup ? 1 : 10
                }}>
              </div>
              {isFirstInGroup && (
                <div key={`number-${index}`} className="absolute bg-[#2f729c] text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold"
                  style={{
                    left: numberLeftPosition,
                    top: parseFloat(currentPositions[index].top) - 5 + 'vh',
                    transform: 'translateX(50%)',
                    zIndex: 20
                  }}>
                  {groupedPenguins[groupIndex].length}
                </div>
              )}
            </>
            );
          }
          return null;
        })}
      </div>

      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]`}>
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


        <div className={`absolute w-full bottom-0  bg-[#1c6491] border-[0.15vw] border-white border-b-0 rounded-t-[1vw] p-[3vh] pb-[4vh] gap-[2vh] flex flex-col items-center justify-start transition-all duration-1000 ${animate ? 'opacity-100 translate-y-[1vh]' : 'opacity-0 translate-y-[10vh]'}`}>
          <div className="flex items-center justify-center gap-[1vw] text-[1.6vw] text-white">CLICK OPTION TO GROUP</div>
          <div className='flex items-center justify-center gap-[2vw]'>
            <button 
              onDoubleClick={() => handleDoubleClick(2)}
              onClick={() => buttonClick(2)} 
              className={`text-[2vw] ${selectedGroup === 2 ? 'bg-[#009eff] border-white text-white' : 'text-black bg-white border-[#009eff]'} w-[8vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] hover:scale-110 transition-all duration-300`}>2</button>
            <button 
              onDoubleClick={() => handleDoubleClick(3)}
              onClick={() => buttonClick(3)} 
              className={`text-[2vw] ${selectedGroup === 3 ? 'bg-[#009eff] border-white text-white' : 'text-black bg-white border-[#009eff]'} w-[8vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] hover:scale-110 transition-all duration-300`}>3</button>
            <button 
              onDoubleClick={() => handleDoubleClick(4)}
              onClick={() => buttonClick(4)} 
              className={`text-[2vw] ${selectedGroup === 4 ? 'bg-[#009eff] border-white text-white' : 'text-black bg-white border-[#009eff]'} w-[8vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] hover:scale-110 transition-all duration-300`}>4</button>  
            <button 
              onDoubleClick={() => handleDoubleClick(5)}
              onClick={() => buttonClick(5)} 
              className={`text-[2vw] ${selectedGroup === 5 ? 'bg-[#009eff] border-white text-white' : 'text-black bg-white border-[#009eff]'} w-[8vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] hover:scale-110 transition-all duration-300`}>5</button>
            <button 
              onDoubleClick={() => handleDoubleClick(6)}
              onClick={() => buttonClick(6)} 
              className={`text-[2vw] ${selectedGroup === 6 ? 'bg-[#009eff] border-white text-white' : 'text-black bg-white border-[#009eff]'} w-[8vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] hover:scale-110 transition-all duration-300`}>6</button>
          </div>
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