import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { NewInput } from '@/components/ui/newinput';


interface Screen5Step4Props extends BaseProps {
  groupedPenguins: number[][];
  currentPositions: { top: string; left: string }[];
}

export default function Screen5Step4({ sendAdminMessage, groupedPenguins, currentPositions }: Screen5Step4Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state5;
  const [correct, setCorrect] = useState({
    value1: false,
    value2: false
  });

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
    
      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if(narration.Screen4Step4Message1.send){
        sendAdminMessage(narration.Screen4Step4Message1.role, narration.Screen4Step4Message1.content);
      }
    }
  }, []);

  useEffect(() => {

    if(correct.value1 && correct.value2){
      goToStep('fifth', setGameStateRef, 5);
    }

  }, [correct]);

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
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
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


      <div className={'absolute w-full bottom-0 bg-[#e8f1fe] border-[0.2cqw] border-[#009eff] border-b-0 rounded-t-[1cqw] p-[4cqh] flex items-start justify-center'}>
        <div className="flex items-center justify-center gap-[1cqw] text-[1.6cqw]">
          <span>We divided</span>
            <div className="border-[0.2cqw] text-[#009eff] border-[#009eff] shadow-[-0.1cqw_0.1cqw_0.3cqw_0_#0f3b56] w-[4cqw] text-center rounded-[0.5cqw] bg-white">{totalPenguins}</div>
          <span>into</span>
          <div className="border-[0.2cqw] text-[#009eff] border-[#009eff] shadow-[-0.1cqw_0.1cqw_0.3cqw_0_#0f3b56] w-[4cqw] text-center rounded-[0.5cqw] bg-white">{totalSmallIceBlocks}</div>
          <span>groups, to get</span>
          <NewInput 
            value={value1}
            useColor={true}
            correctValue={(Math.floor(totalPenguins / totalSmallIceBlocks)).toString()}
            onValueChange={(val) => setValue1(val)}
            onCorrect={() => setCorrect({ ...correct, value1: true })}
            className="w-[4cqw] text-center border-[0.2cqw] outline-none border-[#009eff] shadow-[-0.1cqw_0.1cqw_0.3cqw_0_#0f3b56] rounded-[0.5cqw] bg-white"
            onIncorrect={(attempt) => {
              sendAdminMessage("admin", `User has answered wrong value ${attempt}, for the question We divided ${totalPenguins} into ${totalSmallIceBlocks} groups, to get ? in each group. Eventhough user has correctly divided the penguins over the iceblocks`);
            }}
          />
          <span>in each group with</span>
          <NewInput 
            value={value2}
            useColor={true}
            correctValue={(totalPenguins - (Math.floor(totalPenguins / totalSmallIceBlocks) * totalSmallIceBlocks)).toString()}
            onValueChange={(val) => setValue2(val)}
            onCorrect={() => setCorrect({ ...correct, value2: true })}
            className="w-[4cqw] text-center border-[0.2cqw] outline-none border-[#009eff] shadow-[-0.1cqw_0.1cqw_0.3cqw_0_#0f3b56] rounded-[0.5cqw] bg-white"
            onIncorrect={(attempt) => {
              sendAdminMessage("admin", `User has answered wrong value ${attempt}, for the question We divided ${totalPenguins} into ${totalSmallIceBlocks} groups, to get ${Math.floor(totalPenguins / totalSmallIceBlocks)} in each group with ? left. Eventhough user has correctly divided the penguins over the iceblocks`);
            }}
          />
          <span>left</span>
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