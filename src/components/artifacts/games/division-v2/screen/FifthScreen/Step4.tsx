import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { goToStep } from '../../utils/helper';
import { NewInput } from '@/components/ui/newinput';
import { sounds } from '../../utils/sound';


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
    <div className="mx-auto relative h-full overflow-hidden select-none" style={{ backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%' }}>

      {true && <div className='absolute z-40 top-[2vh] left-[2vw]  flex items-center justify-center space-x-[-1vw]'>
        <div className='text-[#1472ac] text-[1.5vw] border-[0.15vw] bg-white border-[#1472ac] px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw] pr-[1.5vw]'>TOTAL</div>
        <div className='text-[1.5vw] border-[0.15vw] border-[#1472ac] bg-white text-black px-[0.7vw] rounded-tl-[0.5vw] rounded-br-[0.5vw]'>{totalPenguins}</div>
      </div>}

      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' />
          <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>


      <div className='relative top-[18vh]'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>


      <div className='relative top-[15vh]'>
        {/* Render ungrouped penguins */}
        {ungroupedPenguins.map((penguinIndex) => (
          <div
            key={`penguin-${penguinIndex}`}
            className="absolute transition-all duration-500 animate-float"
            style={{
              width: '2.8vw',
              height: '7.7vh',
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
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks === 2 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 2 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className='flex items-center justify-center space-x-[-1.5vw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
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


      <div className={'absolute w-full bottom-0 bg-[#e8f1fe] border-[0.2vw] border-[#009eff] border-b-0 rounded-t-[1vw] p-[4vh] flex items-start justify-center'}>
        <div className="flex items-center justify-center gap-[1vw] text-[1.6vw]">
          <span>We divided</span>
            <div className="border-[0.2vw] text-[#009eff] border-[#009eff] shadow-[-0.1vw_0.1vw_0.3vw_0_#0f3b56] w-[4vw] text-center rounded-[0.5vw] bg-white">{totalPenguins}</div>
          <span>into</span>
          <div className="border-[0.2vw] text-[#009eff] border-[#009eff] shadow-[-0.1vw_0.1vw_0.3vw_0_#0f3b56] w-[4vw] text-center rounded-[0.5vw] bg-white">{totalSmallIceBlocks}</div>
          <span>groups, to get</span>
          <NewInput 
            value={value1}
            useColor={true}
            correctValue={(Math.floor(totalPenguins / totalSmallIceBlocks)).toString()}
            onValueChange={(val) => setValue1(val)}
            onCorrect={() => {
              sounds.mouseclick();
              setCorrect({ ...correct, value1: true });
            }}
            className="w-[4vw] text-center border-[0.2vw] outline-none border-[#009eff] shadow-[-0.1vw_0.1vw_0.3vw_0_#0f3b56] rounded-[0.5vw] bg-white"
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
            onCorrect={() => {
              sounds.mouseclick();
              setCorrect({ ...correct, value2: true });
            }}
            className="w-[4vw] text-center border-[0.2vw] outline-none border-[#009eff] shadow-[-0.1vw_0.1vw_0.3vw_0_#0f3b56] rounded-[0.5vw] bg-white"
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