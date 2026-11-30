import { Fragment, useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';



interface Screen1Step1Props extends BaseProps {
  //current original penguin positions
  shuffledPenguinPositions: Array<{top: string, left: string}>;
  currentPositions: Array<{top: string, left: string}>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{top: string, left: string}>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
}

export default function Screen1Step1({ sendAdminMessage, shuffledPenguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);



  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state1;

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
      if (narration.Screen1Step1Message1.send) {
        sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content);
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
    goToStep('first', setGameStateRef, 2);
  }

  // Keep the viewport-unit state used by Step 2, but map it into this panel for rendering.
  const sceneX = (position: string) => `${parseFloat(position) / 60 * 100}%`;
  const sceneY = (position: string) => `${parseFloat(position) * 4}%`;

  return (
    <div className="relative h-full min-h-[480px] w-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none" style={{ containerType: 'size' }}>
      <img src={images.mountain} alt="" className="absolute inset-x-0 top-0 h-[65%] w-full object-cover" />
      <img src={images.iceberg} alt="iceberg" className="animate-float absolute left-0 top-[23%] h-[35%] w-[78%]" />

      <div className="absolute inset-x-0 top-[28%] h-[30%]">
        {currentPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          if (index >= currentPositions.length) return null;
          const groupIndex = groupedPenguins.findIndex(group => group.includes(index));
          const isFirstInGroup = groupIndex !== -1 && groupedPenguins[groupIndex][0] === index;
          const group = isFirstInGroup ? groupedPenguins[groupIndex] : [];
          const groupCenter = isFirstInGroup
            ? `${((parseFloat(currentPositions[group[0]].left) + parseFloat(currentPositions[group[group.length - 1]].left)) / 2) / 60 * 100}%`
            : '0%';

          return (
            <Fragment key={index}>
              <div
                onClick={() => handlePenguinClick(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handlePenguinClick(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Penguin ${index + 1}`}
                className={`animate-float absolute cursor-pointer transition-all duration-500 ${selectedPenguins.includes(index) ? 'rounded-md ring-2 ring-green-400' : ''}`}
                style={{
                  width: 'clamp(28px, 3.5cqw, 68px)',
                  height: 'clamp(52px, 9cqh, 112px)',
                  top: sceneY(currentPositions[index].top),
                  left: sceneX(currentPositions[index].left),
                  backgroundImage: `url(${images.penguin})`,
                  backgroundSize: '100% 100%',
                  zIndex: isFirstInGroup ? 1 : 10
                }}
              />
              {isFirstInGroup && (
                <div
                  className="absolute rounded-full bg-[#2f729c] px-2 py-1 font-bold text-white"
                  style={{
                    left: groupCenter,
                    top: `calc(${sceneY(currentPositions[index].top)} - 3cqh)`,
                    transform: 'translateX(-50%)',
                    zIndex: 20
                  }}
                >
                  {group.length}
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      <div className={`absolute inset-x-0 bottom-[19%] flex flex-col items-center gap-[2cqh] transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : '-translate-x-1/2 opacity-0'}`}>
        <div className="flex items-center justify-center gap-[3cqw]">
          {Array.from({ length: totalSmallIceBlocks === 2 ? 2 : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
            <div key={`top-${index}`} className="animate-float" style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%', width: 'min(22cqw, 360px)', height: 'min(18cqh, 200px)' }} />
          ))}
        </div>
        {totalSmallIceBlocks > 2 && (
          <div className="flex items-center justify-center gap-[3cqw]">
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} className="animate-float" style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%', width: 'min(22cqw, 360px)', height: 'min(18cqh, 200px)' }} />
            ))}
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-[5%] flex items-center justify-center gap-[2cqw]">
        <button onClick={handleGroupClick} className={`rounded-lg border border-[#256887] bg-[#e8f1fe] px-4 py-2 text-[#3391bb] shadow-[0_6px_0_0_#3391bb] transition-transform hover:scale-105 ${selectedPenguins.length < 2 ? 'opacity-50' : ''}`} style={{ fontSize: 'clamp(14px, 1.5cqw, 24px)' }}>GROUP</button>
        <button onClick={handleUnGroupClick} className={`rounded-lg border border-[#256887] bg-[#e8f1fe] px-4 py-2 text-[#3391bb] shadow-[0_6px_0_0_#3391bb] transition-transform hover:scale-105 ${groupedPenguins.length === 0 ? 'opacity-50' : ''}`} style={{ fontSize: 'clamp(14px, 1.5cqw, 24px)' }}>UNGROUP</button>
        <button onClick={handleDoneClick} className={`rounded-lg border border-[#256887] bg-[#e8f1fe] px-4 py-2 text-[#3391bb] shadow-[0_6px_0_0_#3391bb] transition-transform hover:scale-105 ${groupedPenguins.length < totalSmallIceBlocks ? 'opacity-50' : ''}`} style={{ fontSize: 'clamp(14px, 1.5cqw, 24px)' }}>DONE</button>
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