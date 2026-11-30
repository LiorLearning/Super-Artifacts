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

      {true && <div className='absolute z-40 top-[3cqh] left-[2cqw]  flex items-center justify-center space-x-[-1cqw]'>
        <div className='text-[#1472ac] text-[1.5cqw] border-[0.15cqw] bg-white border-[#1472ac] px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw] pr-[1.5cqw]'>TOTAL</div>
        <div className='text-[1.5cqw] border-[0.15cqw] border-[#1472ac] bg-white text-black px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw]'>{total}</div>
      </div>}

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>


      <div className='relative top-[15cqh]'>
        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex: number) => (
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
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]`}>
          <div className='flex items-center justify-center gap-[3cqw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

                  <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                    {Array.from({ length: onGroupClick ? totalPenguins / totalSmallIceBlocks + 1 : totalPenguins / totalSmallIceBlocks }).map((_, index) => (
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
                    {Array.from({ length: onGroupClick ? totalPenguins / totalSmallIceBlocks + 1 : totalPenguins / totalSmallIceBlocks }).map((_, index) => (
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


      <div onClick={handleAddPenguin} className={`absolute top-[10cqh] left-[2cqw] flex items-center justify-center gap-[0.5cqw] bg-[#3A3A3A] rounded-[0.7cqw] border-[0.12cqw] border-white h-[5cqh] w-[6cqw] shadow-[-0.2cqw_0.2cqw_0_0_#82a3b8] hover:scale-[1.05] transition-all duration-1000 cursor-pointer ${showAddPenguinButton ? hideAddPenguinButton ? 'opacity-50' : 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10cqh]'}`}>
        <div className='text-[2cqw] text-white'>+</div>
        <img src={images.addpenguin} alt="penguin" className='w-[2cqw] h-auto' />
      </div>

      <div className={`absolute right-[2cqw] top-[3cqh] flex flex-col items-center justify-center gap-[1cqw] transition-all duration-1000 ${showEquation ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[2cqw]'}`}>

        {Array.from({ length: total - totalPenguins + 1 }).map((_, index) => {

          if ((totalPenguins + index) % totalSmallIceBlocks == 0 && onGroupClick) {

            return (<div key={`equation-${index}`} className={`flex items-center justify-center gap-[0.7cqw] bg-[#fee49d] p-[0.5cqw] px-[1.5cqw] rounded-[0.5cqw] border-[0.12cqw] border-black`}>
              <div className='text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]'>{totalPenguins + index}</div>
              <div className='text-[1.5cqw] text-black font-mono font-bold'>÷</div>
              <div className='text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]'>{totalSmallIceBlocks}</div>
              <div className='text-[1.7cqw] text-black font-mono font-bold'>=</div>
              <div className={`text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]`}>{Math.floor((total) / totalSmallIceBlocks)}</div>
              <div className='text-[1.2cqw] text-black'>R</div>
              <div className='text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]'>{(total % totalSmallIceBlocks)}</div>
            </div>
            )
          } else {

            return (<div key={`equation-${index}`} className={`flex items-center justify-center gap-[0.7cqw] bg-[#0074BA] p-[0.5cqw] px-[1.5cqw] rounded-[0.5cqw] border-[0.12cqw] border-white`}>
              <div className='text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]'>{totalPenguins + index}</div>
              <div className='text-[1.5cqw] text-white font-mono font-bold'>÷</div>
              <div className='text-[1.3cqw] text-black bg-white w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]'>{totalSmallIceBlocks}</div>
              <div className='text-[1.7cqw] text-white font-mono font-bold'>=</div>
              <div className={`text-[1.3cqw] text-black ${Math.floor((totalPenguins + index) / totalSmallIceBlocks) > Math.floor(totalPenguins / totalSmallIceBlocks) ? 'bg-[#fee49d]' : 'bg-white'} w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]`}>{Math.floor((totalPenguins) / totalSmallIceBlocks)}</div>
              <div className='text-[1.2cqw] text-white'>R</div>
              <div className={`text-[1.3cqw] text-black ${onGroupClick ? 'bg-white' : 'bg-[#fee49d]'}  w-[3cqw] h-[4cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56]`}>{(totalPenguins % totalSmallIceBlocks) + index}</div>
            </div>
            )
          }
        })}
      </div>


      <div className={`absolute bottom-0 translate-y-[-5cqh] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[2cqw] transition-all duration-1000 ${showGroup ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[5cqh]'}`}>
        <button onClick={handleGroupClick} className={`bg-[#e8f1fe] text-[1.5cqw] text-[#3391bb] border-[#256887] border-[0.1cqw] text-center px-[1cqw] py-[1cqh] rounded-[0.6cqw] shadow-[0cqh_0.8cqh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5cqh_0.5cqh_0_0_#3391bb]`}>GROUP</button>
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