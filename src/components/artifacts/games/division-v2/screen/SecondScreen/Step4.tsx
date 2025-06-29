import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { NewInput } from '@/components/ui/newinput';
import { goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
}

export default function Screen2Step4({ sendAdminMessage, shuffledPenguinPositions }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state2;
  const [value, setValue] = useState('');
  const [showQuestion, setShowQuestion] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen2Step4Message1.send) {
        sendAdminMessage(narration.Screen2Step4Message1.role, narration.Screen2Step4Message1.content, () => {
          if (narration.Screen2Step4Message2.send) {
            sendAdminMessage(narration.Screen2Step4Message2.role, narration.Screen2Step4Message2.content, () => {
              setShowQuestion(true);
              if (narration.Screen2Step4Message3.send) {
                sendAdminMessage(narration.Screen2Step4Message3.role, narration.Screen2Step4Message3.content);
              }
            });
          }
        });
      }
    }
  }, []);



  return (
    <div className="mx-auto relative h-full overflow-hidden select-none" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>


      {true && <div className="absolute z-10 inset-0 bg-[#2089CA]/80 flex flex-col items-center justify-center right-0  gap-[5vh]"></div>}

      {true && <div className='absolute z-10 left-1/2 top-[3vh] translate-x-[-50%] flex justify-center items-center gap-[1.5vw]'>
        <div className='text-[2.5vw] text-black bg-white w-[4vw] h-[8vh] rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[0.2vw_0.2vw_0_0_#0f3b56]'>{showAnswer ? totalPenguins : ''}</div>
        <div className='text-[3vw] text-white'>÷</div>
        <div className='text-[2.5vw] text-black bg-white w-[4vw] h-[8vh] rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[0.2vw_0.2vw_0_0_#0f3b56]'></div>  
        <div className='text-[2.5vw] text-white'>=</div>
        <div className='text-[2.5vw] text-black bg-white w-[4vw] h-[8vh] rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[0.2vw_0.2vw_0_0_#0f3b56]'></div>
      </div>}


      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>

      <div className='relative top-[18vh] z-20'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>

      <div className='relative top-[15vh] z-20'>
        {shuffledPenguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          return (
            <div
              key={index}
              className={`absolute animate-float w-[3vw] h-[8vh] transition-all duration-1000`}
              style={{
                position: 'absolute',
                width: '3vw',
                height: '8vh',
                top: shuffledPenguinPositions[index].top,
                left: animate ? shuffledPenguinPositions[index].left : '-4vw',
                backgroundImage: `url(${images.penguin})`,
                backgroundSize: '100% 100%'
              }}>

            </div>
          );

        })}
      </div>

      {/* <div className={`mt-[30vh] h-[69%] relative z-20`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className='flex items-center justify-center gap-[3vw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-7.5vh]'>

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
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3vw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-7.5vh]'>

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
      </div>  */}

      <div className={`absolute bottom-[3vh] left-1/2 translate-x-[-50%] flex flex-col items-center justify-center gap-[2.5vh] z-20 transition-all duration-1000 ${showQuestion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10vh]'}`}>
        <div className='text-[1.5vw] text-white'>How many penguins are there in total?</div>
        <NewInput
          value={value}
          onValueChange={setValue}
          useColor={true}
          correctValue={totalPenguins.toString()}
          placeholder='?'
          onCorrect={() => {
            setShowAnswer(true);
            setTimeout(() => {
              goToStep('second', setGameStateRef, 5);
            }, 2000);
          }}
          className='text-[1.7vw] bg-white text-[#74787f] placeholder:text-[#74787f] outline-none border-[0.3vw] w-[10vw] border-[#009eff] shadow-[0.2vw_0.2vw_0_0_#0f3b56] rounded-[0.5vw] text-center'
        />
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