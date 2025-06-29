import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import { goToStep } from '../../utils/helper';



interface Screen3Step1Props extends BaseProps {
  //current original penguin positions
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
  currentPositions: Array<{ top: string, left: string }>;
  groupedPenguins: number[][];
  setCurrentPositions: (positions: Array<{ top: string, left: string }>) => void;
  setGroupedPenguins: React.Dispatch<React.SetStateAction<number[][]>>;
  setPrediction: (prediction: number) => void;
}

export default function Screen3Step1({ sendAdminMessage, shuffledPenguinPositions, currentPositions, groupedPenguins, setCurrentPositions, setGroupedPenguins, setPrediction }: Screen3Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);
  const [showPrediction, setShowPrediction] = useState(false);
  const [selectedButton, setSelectedButton] = useState<number | null>(null);
  const [jumpingPenguins, setJumpingPenguins] = useState<{[key: number]: number}>({});



  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state3;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setCurrentPositions(shuffledPenguinPositions);
      setSelectedPenguins([]);
      setGroupedPenguins([]);
      setPrediction(0);

      setAnimate(true);

      setTimeout(() => {
        if (narration.Screen3Step1Message1.send) {
          sendAdminMessage(narration.Screen3Step1Message1.role, narration.Screen3Step1Message1.content);
        }
        setShowPrediction(true);
      }, 2000);

    }
  }, []);


  function handleGroupClick() {
    if (selectedPenguins.length < 2) return;
    sounds.ongroup();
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
    sounds.ongroup();
    setCurrentPositions(shuffledPenguinPositions);
    setSelectedPenguins([]);
    setGroupedPenguins([]);
  }

  function handlePenguinClick(index: number) {
    sounds.onselect();
    // Check if penguin is already in any group
    const isInAnyGroup = groupedPenguins.some(group => group.includes(index));
    if (isInAnyGroup) return;

    // Start jump animation - only use jump2
    setJumpingPenguins(prev => ({...prev, [index]: 2}));
    
    setTimeout(() => {
      setJumpingPenguins(prev => {
        const newState = {...prev};
        delete newState[index];
        return newState;
      });
      
      // Update selection after jump animation completes
      setSelectedPenguins(prev => {
        if (prev.includes(index)) {
          return prev.filter(i => i !== index);
        } else {
          return [...prev, index];
        }
      });
    }, 400);
  }

  function handleDoneClick() {
    sounds.mouseclick();
    if (groupedPenguins.length < totalSmallIceBlocks) {
      sendAdminMessage('agent', narration.Screen1Step1Message2.content);
      return;
    }
    goToStep('third', setGameStateRef, 2);
  }

  return (
      <div className="mx-auto relative h-full overflow-hidden select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>

      {true && <div className='absolute z-40 top-[2vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{totalPenguins}</div>
      </div>}

      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="iceberg" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="iceberg" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="iceberg" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>


      <div className='relative top-[18vh] left-0'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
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

            // Determine which image to show based on jump animation state
            let penguinImage = images.penguin;
            let penguinWidth = '3vw';
            let penguinHeight = '8vh';
            let offsetLeft = 0;
            let offsetTop = 0;

            
            if (jumpingPenguins[index] === 2) {
              penguinImage = images.NEWjump;
              penguinWidth = '3vw';  // Custom size for jump2
              penguinHeight = '8vh';
              offsetLeft = 0; // Move left by half the width difference (6-3)/2 = 1.5vw
              offsetTop = -1; // Move up by 1vh for jump effect
            }

            return (<>
              <div
                key={index}
                onClick={() => handlePenguinClick(index)}
                className={`absolute transition-all duration-300 animate-float w-[3vw] h-[8vh] 
                  ${selectedPenguins.includes(index) ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}
                style={{
                  position: 'absolute',
                  width: penguinWidth,
                  height: penguinHeight,
                  top: `calc(${currentPositions[index].top} + ${offsetTop}vh)`,
                  left: `calc(${currentPositions[index].left} + ${offsetLeft}vw)`,
                  backgroundImage: `url(${penguinImage})`,
                  backgroundSize: '100% 100%',
                  zIndex: isFirstInGroup ? 1 : 10
                }}>
              </div>
                {isFirstInGroup && (
                  <div className="absolute bg-[#2f729c] text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold"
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
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh]'>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh]'>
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

      <div className={`absolute bottom-[3vh] left-1/2 translate-x-[-50%] flex flex-col items-center justify-center gap-[2.5vh] z-20 transition-all duration-1000 ${showPrediction ? 'opacity-100' : 'opacity-0 translate-y-[30vh]'}`}>

        <div className='flex flex-col items-center justify-start gap-[2vh] bg-[#1c6491] w-[40vw] px-[1vw] text-center py-[2vh] rounded-[0.6vw] border-white border-[0.1vw]'>
          <div className='text-[1.5vw] text-white'>If we divide {totalPenguins} penguins "equally" across {totalSmallIceBlocks} blocks, each block would hold ___ penguins</div>

          <div className='flex items-center justify-center gap-[2.5vw]'>
            <button 
              onClick={() => { 
                setSelectedButton(1);
                setPrediction(totalPenguins / totalSmallIceBlocks + 1); 
                setTimeout(() => {
                  setShowPrediction(false);
                  setSelectedButton(null);
                }, 2000);
                if(narration.Screen3Step1Message2.send){
                  sendAdminMessage(narration.Screen3Step1Message2.role, narration.Screen3Step1Message2.content);
                }
              }} 
              className={`bg-[#e8f1fe] w-[6vw] text-[1.5vw] text-black border-[#009eff] border-[0.3vw] text-center px-[1vw] rounded-[0.6vw] shadow-[0.5vh_0.5vh_0_0_#0e3248] hover:cursor-pointer hover:scale-110 transition-all duration-500 ${selectedButton ? selectedButton === 1 ? 'opacity-100' : 'opacity-30' : 'opacity-100'}`}
            >
              {totalPenguins / totalSmallIceBlocks + 1}
            </button>
            <button 
              onClick={() => { 
                setSelectedButton(2);
                setPrediction(totalPenguins / totalSmallIceBlocks - 1); 
                setTimeout(() => {
                  setShowPrediction(false);
                  setSelectedButton(null);
                }, 2000);
                if(narration.Screen3Step1Message2.send){
                  sendAdminMessage(narration.Screen3Step1Message2.role, narration.Screen3Step1Message2.content);
                }
              }} 
              className={`bg-[#e8f1fe] w-[6vw] text-[1.5vw] text-black border-[#009eff] border-[0.3vw] text-center px-[1vw] rounded-[0.6vw] shadow-[0.5vh_0.5vh_0_0_#0e3248] hover:cursor-pointer hover:scale-110 transition-all duration-500 ${selectedButton ? selectedButton === 2 ? 'opacity-100' : 'opacity-30' : 'opacity-100'}`}
            >
              {totalPenguins / totalSmallIceBlocks - 1}
            </button>
            <button 
              onClick={() => { 
                setSelectedButton(3);
                setPrediction(totalPenguins / totalSmallIceBlocks); 
                setTimeout(() => {
                  setShowPrediction(false);
                  setSelectedButton(null);
                }, 2000);
                if(narration.Screen3Step1Message2.send){
                  sendAdminMessage(narration.Screen3Step1Message2.role, narration.Screen3Step1Message2.content);
                }
              }} 
              className={`bg-[#e8f1fe] w-[6vw] text-[1.5vw] text-black border-[#009eff] border-[0.3vw] text-center px-[1vw] rounded-[0.6vw] shadow-[0.5vh_0.5vh_0_0_#0e3248] hover:cursor-pointer hover:scale-110 transition-all duration-500 ${selectedButton ? selectedButton === 3 ? 'opacity-100' : 'opacity-30' : 'opacity-100'}`}
            >
              {totalPenguins / totalSmallIceBlocks}
            </button>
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