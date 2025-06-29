import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';


interface Screen6Step5Props extends BaseProps {
  groupedPenguins: number[][];
  currentPositions: { top: string; left: string }[];
}

export default function Screen6Step5({ sendAdminMessage, groupedPenguins, currentPositions }: Screen6Step5Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state6;
  const [showAddPenguinButton, setShowAddPenguinButton] = useState(false);
  const [showEquation, setShowEquation] = useState(false);
  const [total, setTotal] = useState(totalPenguins);
  const [ungroupedPenguins, setUngroupedPenguins] = useState<number[]>([]);
  const [hideAddPenguinButton, setHideAddPenguinButton] = useState(false);
  const [showGroup, setShowGroup] = useState(false);
  const [onGroupClick, setOnGroupClick] = useState(false);


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      if (narration.Screen6Step5Message1.send) {
        setTimeout(() => {
          setShowAddPenguinButton(true);
        }, 1000);
        sendAdminMessage(narration.Screen6Step5Message1.role, narration.Screen6Step5Message1.content, () => {
          if (narration.Screen6Step5Message2.send) {
            setTimeout(() => {
              setShowEquation(true);
            }, 1000);
            sendAdminMessage(narration.Screen6Step5Message2.role, narration.Screen6Step5Message2.content);
          }
        });
      }
    }
  }, []);


  function handleAddPenguin() {
    if (hideAddPenguinButton) {
      return;
    }
    setTotal(prev => prev + 1);
  }

  useEffect(() => {

    if (total == 25 || Math.floor((total) / totalSmallIceBlocks) > Math.floor(totalPenguins / totalSmallIceBlocks)) {
      setHideAddPenguinButton(true);
      setShowGroup(true);
      if (narration.Screen6Step5Message3.send) {
        sendAdminMessage(narration.Screen6Step5Message3.role, narration.Screen6Step5Message3.content);
      }
    }
  }, [total]);



  useEffect(() => {
    setUngroupedPenguins(Array.from({ length: total })
      .map((_, i) => i)
      .filter(index => !groupedPenguins.some(group => group.includes(index))));

  }, [total]);

  function handleGroupClick() {
    setOnGroupClick(true);
    setUngroupedPenguins(Array.from({ length: 0 }));
  }


  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      {true && <div className='absolute z-40 top-[3vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{total}</div>
      </div>}

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30vh] absolute' />
      </div>


      <div className='relative top-[18vh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>


      <div className='relative top-[15vh]'>
        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex: number) => (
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
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: onGroupClick ? totalPenguins / totalSmallIceBlocks + 1 : totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: onGroupClick ? totalPenguins / totalSmallIceBlocks + 1 : totalPenguins / totalSmallIceBlocks }).map((_, index) => (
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


      <div onClick={handleAddPenguin} className={`absolute top-[10vh] left-[2vw] flex items-center justify-center gap-[0.5vw] bg-[#3A3A3A] rounded-[0.7vw] border-[0.12vw] border-white h-[5vh] w-[6vw] shadow-[-0.2vw_0.2vw_0_0_#82a3b8] hover:scale-[1.05] transition-all duration-1000 cursor-pointer ${showAddPenguinButton ? hideAddPenguinButton ? 'opacity-50' : 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10vh]'}`}>
        <div className='text-[2vw] text-white'>+</div>
        <img src={images.addpenguin} alt="penguin" className='w-[2vw] h-auto' />
      </div>

      <div className={`absolute right-[2vw] top-[3vh] flex flex-col items-center justify-center gap-[1vw] transition-all duration-1000 ${showEquation ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[2vw]'}`}>

        {Array.from({ length: total - totalPenguins + 1 }).map((_, index) => {

          if ((totalPenguins + index) % totalSmallIceBlocks == 0 && onGroupClick) {

            return (<div key={`equation-${index}`} className={`flex items-center justify-center gap-[0.7vw] bg-[#fee49d] p-[0.5vw] px-[1.5vw] rounded-[0.5vw] border-[0.12vw] border-black`}>
              <div className='text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]'>{totalPenguins + index}</div>
              <div className='text-[1.5vw] text-black font-mono font-bold'>÷</div>
              <div className='text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]'>{totalSmallIceBlocks}</div>
              <div className='text-[1.7vw] text-black font-mono font-bold'>=</div>
              <div className={`text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]`}>{Math.floor((total) / totalSmallIceBlocks)}</div>
              <div className='text-[1.2vw] text-black'>R</div>
              <div className='text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]'>{(total % totalSmallIceBlocks)}</div>
            </div>
            )
          } else {

            return (<div key={`equation-${index}`} className={`flex items-center justify-center gap-[0.7vw] bg-[#0074BA] p-[0.5vw] px-[1.5vw] rounded-[0.5vw] border-[0.12vw] border-white`}>
              <div className='text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]'>{totalPenguins + index}</div>
              <div className='text-[1.5vw] text-white font-mono font-bold'>÷</div>
              <div className='text-[1.3vw] text-black bg-white w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]'>{totalSmallIceBlocks}</div>
              <div className='text-[1.7vw] text-white font-mono font-bold'>=</div>
              <div className={`text-[1.3vw] text-black ${Math.floor((totalPenguins + index) / totalSmallIceBlocks) > Math.floor(totalPenguins / totalSmallIceBlocks) ? 'bg-[#fee49d]' : 'bg-white'} w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]`}>{Math.floor((totalPenguins) / totalSmallIceBlocks)}</div>
              <div className='text-[1.2vw] text-white'>R</div>
              <div className={`text-[1.3vw] text-black ${onGroupClick ? 'bg-white' : 'bg-[#fee49d]'}  w-[3vw] h-[4vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56]`}>{(totalPenguins % totalSmallIceBlocks) + index}</div>
            </div>
            )
          }
        })}
      </div>


      <div className={`absolute bottom-0 translate-y-[-5vh] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[2vw] transition-all duration-1000 ${showGroup ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[5vh]'}`}>
        <button onClick={handleGroupClick} className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[1vw] py-[1vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#3391bb]`}>GROUP</button>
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

        @keyframes highlight {
          0% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(-5px);
          }
          100% {
            transform: translateX(0px);
          }
        }
        
        .animate-highlight {
          animation: highlight 0.5s ease-in-out infinite;
        }
      `}</style>


    </div>
  );
}