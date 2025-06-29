import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { formatMessage, goToStep } from '../../utils/helper';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { sounds } from '../../utils/sound';

// Define item types for drag and drop
const ItemTypes = {
  PENGUIN_GROUP: 'penguinGroup'
};

interface Screen1Step1Props extends BaseProps {
  //current original penguin positions
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
  currentPositions: Array<{ top: string, left: string }>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{ top: string, left: string }>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
}

interface DraggablePenguinGroupProps {
  group: number[];
  groupIdx: number;
  position: { top: string, left: string };
  currentPositions: Array<{ top: string, left: string }>;
}

interface DragItem {
  groupIdx: number;
  type: string;
}

// Draggable penguin group component
const DraggablePenguinGroup = ({ group, groupIdx, position, currentPositions }: DraggablePenguinGroupProps) => {
  const [{ isDragging }, dragRef] = useDrag<DragItem, unknown, { isDragging: boolean }>({
    type: ItemTypes.PENGUIN_GROUP,
    item: { groupIdx, type: ItemTypes.PENGUIN_GROUP },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const firstPenguinLeft = parseFloat(currentPositions[group[0]].left);

  return (
    <div
      ref={dragRef as unknown as React.LegacyRef<HTMLDivElement>}
      key={`group-${groupIdx}`}
      className="h-fit w-fit absolute flex flex-col items-center justify-center gap-[1vh] cursor-grab"
      style={{
        top: `${parseFloat(currentPositions[group[0]].top) - 4.5}vh`,
        left: firstPenguinLeft + 'vw',
        opacity: isDragging ? 0.5 : 1,
      }}>

      {/* Group counter */}
      <div className="bg-[#2f729c] text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold"
        style={{
          zIndex: 20
        }}>
        {group.length}
      </div>

      {/* Render penguins in this group */}
      <div className='flex items-center justify-center space-x-[-1.5vw]'>
        {group.map((penguinIndex: number, i: number) => {
          return (
            <div
              ref={dragRef as unknown as React.LegacyRef<HTMLDivElement>}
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
};

interface DroppableIceBlockProps {
  index: number;
  onDrop: (groupIdx: number, iceBlockIdx: number) => void;
  placedGroups: { [key: number]: number[] };
  celebrateJump: boolean;
}

// Droppable ice block component
const DroppableIceBlock = ({ index, onDrop, placedGroups, celebrateJump }: DroppableIceBlockProps) => {
  const [{ isOver }, dropRef] = useDrop<DragItem, unknown, { isOver: boolean }>({
    accept: ItemTypes.PENGUIN_GROUP,
    drop: (item) => onDrop(item.groupIdx, index),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const placedGroup = placedGroups[index];

  return (
    <div
      ref={dropRef as unknown as React.LegacyRef<HTMLDivElement>}
      key={`ice-block-${index}`}
      style={{
        backgroundImage: `url(${images.NEWsmalliceberg})`,
        backgroundSize: '100% 100%',
        border: isOver ? '2px dashed white' : 'none'
      }}
      className={`animate-float w-[15vw] h-[14vh] flex items-center justify-center relative`}>

      {placedGroup !== undefined && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-[1vh] translate-y-[-14vh]">
          <div className="bg-white text-[#2f729c] px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold z-20">
            {placedGroup.length}
          </div>
          <div className={`flex items-center justify-center space-x-[-1.5vw] ${celebrateJump ? 'animate-celebrate-jump' : ''}`}>
            {placedGroup.map((penguinIndex: number, i: number) => (
              <div
                key={`ice-penguin-${penguinIndex} `}
                className={`transition-all duration-500 animate-float w-[3vw] h-[8vh]`}
                style={{
                  width: '3vw',
                  height: '8vh',
                  backgroundImage: `url(${images.penguin})`,
                  backgroundSize: '100% 100%',
                  zIndex: i === 0 ? 10 : 1,
                }}>
              </div>
            ))}
          </div>
        </div>
      )}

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

          @keyframes sink {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
            }
            20% {
              transform: translateY(0) rotate(10deg);
              opacity: 1;
            }
            100% {
              transform: translateY(20px) rotate(10deg);
              opacity: 0;
            }
          }
          
          .animate-float {
            animation: float 2.5s ease-in-out infinite;
          }

          .animate-sink {
            animation: sink 2.5s ease-in-out forwards;
          }
        `}</style>
    </div>
  );
};

export default function Screen1Step2({ sendAdminMessage, shuffledPenguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins }: Screen1Step1Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animateDone, setAnimateDone] = useState(false);
  const [placedGroups, setPlacedGroups] = useState<{ [key: number]: number[] }>({});
  const [sinkingGroups, setSinkingGroups] = useState<number[]>([]);
  const [highlightTryAgain, setHighlightTryAgain] = useState(false);
  const [showDoneButton, setShowDoneButton] = useState(true);
  const [showPopUp, setShowPopUp] = useState(false);
  const [celebrateJump, setCelebrateJump] = useState(false);

  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state1;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      if (narration.Screen1Step2Message1.send) {
        sendAdminMessage(narration.Screen1Step2Message1.role, narration.Screen1Step2Message1.content);
      }
    }
  }, []);

  function handleDoneClick() {
    sounds.mouseclick();  
    const allIceBlocksFilled = Object.keys(placedGroups).length === totalSmallIceBlocks;

    // Get all groups placed on ice blocks
    const allPlacedGroups = Object.values(placedGroups);

    console.log(allPlacedGroups);

    // Check if all groups have the same number of penguins
    const firstGroupSize = allPlacedGroups[0].length;
    const allGroupsEqual = allPlacedGroups.every(group => group.length === firstGroupSize);

    // Check if there are any ungrouped penguins
    const allPlacedPenguins = allPlacedGroups.flat();
    const hasUngroupedPenguins = Array.from({ length: totalPenguins })
      .map((_, i) => i)
      .some(index => !allPlacedPenguins.includes(index));

    if (!allIceBlocksFilled) {
      // Case 0: Not all ice blocks have penguins

      sendAdminMessage('agent', narration.Screen1Step2Message2.content);
    } else if (!allGroupsEqual) {
      // Case 1: Unequal groups
      // Find groups with more penguins to sink
      const minGroupSize = Math.min(...allPlacedGroups.map(group => group.length));
      const unequalGroupIndices = Object.entries(placedGroups)
        .filter(([_, group]) => group.length > minGroupSize)
        .map(([index]) => parseInt(index));

      setSinkingGroups(unequalGroupIndices);
      setShowDoneButton(false);
      setTimeout(() => {
        setShowPopUp(true);
        sendAdminMessage('agent', narration.Screen1Step2Message3.content);
      }, 3500)

    } else if (hasUngroupedPenguins) {
      // Case 2: Equal groups but some penguins left behind
      setHighlightTryAgain(true);
      setShowDoneButton(false);
      setAnimateDone(true);
      sendAdminMessage('agent', narration.Screen1Step2Message4.content);

    } else {
      // All conditions met, proceed to next step
      setCelebrateJump(true);
      setAnimateDone(true);
      
      // Stop celebration after animation
      setTimeout(() => {
        setCelebrateJump(false);
      }, 1000);
      
      if (narration.Screen1Step2Message5.send) {
        sendAdminMessage(narration.Screen1Step2Message5.role, formatMessage(narration.Screen1Step2Message5.content, { a: totalSmallIceBlocks, b: totalPenguins / totalSmallIceBlocks }));
        setTimeout(() => {
          goToStep('first', setGameStateRef, 3);
        }, 4000);
      }
    }
  }

  // Get all penguins that aren't in any group
  const ungroupedPenguins = Array.from({ length: totalPenguins })
    .map((_, i) => i)
    .filter(index => !groupedPenguins.some(group => group.includes(index)));

  // Handle dropping a penguin group onto an ice block
  const handleDrop = (groupIdx: number, iceBlockIdx: number) => {
    sounds.mouseclick();
    const updatedPlacements = { ...placedGroups };
    updatedPlacements[iceBlockIdx] = groupedPenguins[groupIdx];
    setPlacedGroups(updatedPlacements);
  };

  // Filter out groups that have been placed on ice blocks
  const availableGroups = groupedPenguins.filter((group) =>
    !Object.values(placedGroups).some(placedGroup =>
      group.length === placedGroup.length &&
      group.every(p => placedGroup.includes(p))
    )
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="mx-auto h-full overflow-hidden select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>

        {showPopUp && <div className="fixed inset-0 bg-[#2089CA]/60 z-50 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5vh]">
          <div className='flex flex-col items-center justify-center gap-[2vh] bg-[#2089ca] border-[0.5vw] border-white rounded-[1vw] p-[2vw] px-[5vw]'>
            <div className='text-[6vh] text-white'>UH.. OH!</div>
            <div className='text-[2.5vh] text-white w-[30vw] text-center'>Keep the number of penguins on floes equal, to save them from drowning</div>

            <div className='flex justify-center items-center gap-[1vw] py-[3vh]'>
              <img src={images.NEWsmalliceberg} alt="iceberg" className='w-[10vw] h-[10vh]' />
              <div className='text-[8vh] text-white '>=</div>
              <img src={images.NEWsmalliceberg} alt="iceberg" className='w-[10vw] h-[10vh]' />
              <div className='text-[8vh] text-white '>=</div>
              <img src={images.NEWsmalliceberg} alt="iceberg" className='w-[10vw] h-[10vh]' />
            </div>
            <button onClick={() => {setShowPopUp(false); goToStep('first', setGameStateRef, 1)}} className='bg-white border-[0.1vw] shadow-[0vw_0.2vw_0_0_#000000] hover:shadow-[0.2vw_0.2vw_0_0_#000000] rounded-[0.5vw] hover:scale-110 transition-all duration-500 border-black px-[1vw] py-[0.5vh] text-[1.2vw] text-black'>{'TRY AGAIN >'}</button>
          </div>

        </div>}

        <div className='relative top-0'>
          <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
            <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
            <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' /> 
            <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
          </div>
        </div>

        <div className='relative top-[18vh] left-0'>
          <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
        </div>

        <div className='relative top-[15vh]'>
          {/* Render draggable penguin groups that haven't been placed yet */}
          {availableGroups.map((group, idx) => {
            const originalIdx = groupedPenguins.findIndex(g =>
              g.length === group.length && g.every(p => group.includes(p))
            );
            return (
              <DraggablePenguinGroup
                key={`draggable-group-${originalIdx}`}
                group={group}
                groupIdx={originalIdx}
                position={currentPositions[group[0]]}
                currentPositions={currentPositions}
              />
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
                backgroundImage: `url(${images.NEWsad})`,
                backgroundSize: '100% 100%',
                zIndex: 1
              }}
            />
          ))}
        </div>

        <div className={`mt-[30vh] h-[69%] relative`}>
          <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] transition-all duration-1000 ${animateDone ? 'translate-x-[50%] opacity-0' : 'translate-x-0 opacity-100'}`}>
            <div className='flex items-center justify-center gap-[3vw]'>
              {Array.from({ length: totalSmallIceBlocks === 2 ? 2 : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => {
                const isSinking = sinkingGroups.includes(index);
                return (
                  <div key={`ice-block-container-top-${index}`} className={isSinking ? 'animate-sink' : ''}>
                    <DroppableIceBlock
                      key={`ice-block-${index}`}
                      index={index}
                      onDrop={handleDrop}
                      placedGroups={placedGroups}
                      celebrateJump={celebrateJump}
                    />
                  </div>
                );
              })}
            </div>
            {totalSmallIceBlocks > 2 && <div className='flex items-center justify-center gap-[3vw]'>
              {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => {
                const blockIndex = index + Math.floor(totalSmallIceBlocks / 2);
                const isSinking = sinkingGroups.includes(blockIndex);
                return (
                  <div key={`ice-block-container-${blockIndex}`} className={isSinking ? 'animate-sink' : ''}>
                    <DroppableIceBlock
                      key={`ice-block-bottom-${blockIndex}`}
                      index={blockIndex}
                      onDrop={handleDrop}
                      placedGroups={placedGroups}
                      celebrateJump={celebrateJump}
                    />
                  </div>
                );
              })}
            </div>}
          </div>

          <div className='absolute bottom-0 translate-y-[-5vh] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[2vw]'>
            <button
              onClick={handleDoneClick}
              className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb] ${Object.keys(placedGroups).length === totalSmallIceBlocks ? '' : 'opacity-50 cursor-not-allowed hover:scale-100'}`}
              disabled={!showDoneButton}
            >
              DONE
            </button>
            <button onClick={() => goToStep('first', setGameStateRef, 1)}
              className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb] ${highlightTryAgain ? 'animate-bounce' : ''}`}
            >
              TRY AGAIN
            </button>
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

          @keyframes sink {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
            }
            20% {
              transform: translateY(0) rotate(10deg);
              opacity: 1;
            }
            100% {
              transform: translateY(20px) rotate(10deg);
              opacity: 0;
            }
          }

          @keyframes celebrate-jump {
            0% {
              transform: translateY(0px);
            }
            25% {
              transform: translateY(-15px);
            }
            50% {
              transform: translateY(0px);
            }
            75% {
              transform: translateY(-10px);
            }
            100% {
              transform: translateY(0px);
            }
          }
          
          .animate-float {
            animation: float 2.5s ease-in-out infinite;
          }

          .animate-sink {
            animation: sink 2.5s ease-in-out forwards;
          }

          .animate-celebrate-jump {
            animation: celebrate-jump 1s ease-in-out;
          }
        `}</style>
      </div>
    </DndProvider>
  );
}