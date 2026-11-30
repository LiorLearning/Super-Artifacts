import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { NewInput } from '@/components/ui/newinput';
import { formatMessage, goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  shuffledPenguinPositions: Array<{ top: string, left: string }>;
}

export default function Screen2Step6({ sendAdminMessage, shuffledPenguinPositions }: Screen1Step0Props) {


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
      if (narration.Screen2Step6Message1.send) {
        sendAdminMessage(narration.Screen2Step6Message1.role, narration.Screen2Step6Message1.content);
      }
    }
  }, []);



  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">


      {true && <div className="absolute z-10 inset-0 bg-[#2089CA]/80 flex flex-col items-center justify-center right-0  gap-[5cqh]"></div>}

      {true && <div className='absolute z-10 left-1/2 top-[3cqh] translate-x-[-50%] flex justify-center items-center gap-[1.5cqw]'>
        <div className='text-[2.5cqw] text-black bg-white w-[4cqw] h-[8cqh] rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[0.2cqw_0.2cqw_0_0_#0f3b56]'>{totalPenguins}</div>
        <div className='text-[3cqw] text-white'>÷</div>
        <div className='text-[2.5cqw] text-black bg-white w-[4cqw] h-[8cqh] rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[0.2cqw_0.2cqw_0_0_#0f3b56]'>{totalSmallIceBlocks}</div>
        <div className='text-[2.5cqw] text-white'>=</div>
        <div className='text-[2.5cqw] text-black bg-white w-[4cqw] h-[8cqh] rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[0.2cqw_0.2cqw_0_0_#0f3b56]'>{showAnswer ? (totalPenguins / totalSmallIceBlocks) : ''}</div>
      </div>}


      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>

      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>

      <div className='relative top-[15cqh]'>
        {shuffledPenguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
          return (
            <div
              key={index}
              className={`absolute animate-float w-[3cqw] h-[8cqh] transition-all duration-1000`}
              style={{
                position: 'absolute',
                width: '3cqw',
                height: '8cqh',
                top: shuffledPenguinPositions[index].top,
                left: shuffledPenguinPositions[index].left,
                backgroundImage: `url(${images.penguin})`,
                backgroundSize: '100% 100%'
              }}>

            </div>
          );

        })}
      </div>

      <div className={`mt-[30cqh] h-[69%] relative z-20`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]`}>
          <div className='flex items-center justify-center gap-[3cqw] '>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className={`animate-float w-[15cqw] h-[14cqh] flex items-center justify-center`}>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>
                  <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`animate-float w-[3cqw] h-[8cqh] ${animate ? 'opacity-100' : 'opacity-0'}`}>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className='flex items-center justify-center gap-[3cqw]'>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className={`animate-float w-[15cqw] h-[14cqh] flex items-center justify-center`}>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>
                  <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`animate-float w-[3cqw] h-[8cqh] ${animate ? 'opacity-100' : 'opacity-0'}`}>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>}
        </div>
      </div>

      <div className={`absolute bottom-[3cqh] left-1/2 translate-x-[-50%] flex flex-col items-center justify-center gap-[2.5cqh] z-20 transition-all duration-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10cqh]'}`}>
        <div className='text-[1.5cqw] text-white'>How many blocks did we divide them into?</div>
        <NewInput
          value={value}
          onValueChange={setValue}
          useColor={true}
          correctValue={(totalPenguins / totalSmallIceBlocks).toString()}
          placeholder='?'
          onCorrect={() => {
            setShowAnswer(true);
            if (narration.Screen2Step6Message2.send) {
              sendAdminMessage(narration.Screen2Step6Message2.role, formatMessage(narration.Screen2Step6Message2.content, {a: totalPenguins, b: totalSmallIceBlocks, c: totalPenguins / totalSmallIceBlocks}));
            }
            setTimeout(() => {
              goToStep('second', setGameStateRef, 7);
            }, 7000);
            
          }}
          className='text-[1.7cqw] bg-white text-[#74787f] placeholder:text-[#74787f] outline-none border-[0.3cqw] w-[10cqw] border-[#009eff] shadow-[0.2cqw_0.2cqw_0_0_#0f3b56] rounded-[0.5cqw] text-center'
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