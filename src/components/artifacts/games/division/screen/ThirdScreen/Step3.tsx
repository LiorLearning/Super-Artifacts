import { sounds } from '../../utils/sound';
import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { formatMessage, goToScreen, goToStep } from '../../utils/helper';
import { NewInput } from '@/components/ui/newinput';



export default function Screen3Step3({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const [showEquation, setShowEquation] = useState(false);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');
  const [showHelp, setShowHelp] = useState({
    value1: false,
    value2: false,
    value3: false,
  });

  const [correct, setCorrect] = useState({
    value1: false,
    value2: false,
    value3: false,
  });

  const [hintClicked, setHintClicked] = useState({
    value1: false,
    value2: false,
    value3: false,
  });





  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state3;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen3Step3Message1.send) {
        sendAdminMessage(narration.Screen3Step3Message1.role, narration.Screen3Step3Message1.content, () => {
          if (narration.Screen3Step3Message2.send) {
            sendAdminMessage(narration.Screen3Step3Message2.role, narration.Screen3Step3Message2.content);
          }
        });
      }
      setTimeout(() => {
        setShowEquation(true);
      }, 4000);
    }
  }, []);

  function handleHelp() {

    if (!correct.value1 && !correct.value2 && !correct.value3) {
      setShowHelp({
        value1: true,
        value2: false,
        value3: false,
      });
      setHintClicked(prev => ({ ...prev, value1: true }));
    } else if (correct.value1 && !correct.value2 && !correct.value3) {
      setShowHelp({
        value1: false,
        value2: true,
        value3: false,
      });
      setHintClicked(prev => ({ ...prev, value2: true }));
    } else if (correct.value1 && correct.value2 && !correct.value3) {
      setShowHelp({
        value1: false,
        value2: false,
        value3: true,
      });
      setHintClicked(prev => ({ ...prev, value3: true }));
    }
  }

  function handleCorrect(type: 'value1' | 'value2' | 'value3') {
    sounds.correct();
    if (type === 'value1') {
      setCorrect(prev => ({ ...prev, value1: true }));
      if (narration.Screen3Step3Message3.send) {
        sendAdminMessage(narration.Screen3Step3Message3.role, narration.Screen3Step3Message3.content);
      }
    } else if (type === 'value2') {
      setCorrect(prev => ({ ...prev, value2: true }));
      if (narration.Screen3Step3Message4.send) {
        sendAdminMessage(narration.Screen3Step3Message4.role, narration.Screen3Step3Message4.content);
      }
    } else if (type === 'value3') {
      setCorrect(prev => ({ ...prev, value3: true }));
      setTimeout(() => {
        goToStep('third', setGameStateRef, 4);
      }, 2000);
    }
  }

  function handleIncorrect(attempt: string, type: 'value1' | 'value2' | 'value3') {
    sounds.incorrect();
    if (type === 'value1') {
      if(!hintClicked.value1) {
        sendAdminMessage('agent', narration.Screen3Step3Message5.content)
      } else {
        sendAdminMessage('admin', formatMessage(narration.Screen3Step3Message6.content, { attempt }))
      }
    } else if (type === 'value2') {
      if (!hintClicked.value2) {
        sendAdminMessage('agent', narration.Screen3Step3Message7.content)
      } else {
        sendAdminMessage('admin', formatMessage(narration.Screen3Step3Message8.content, { attempt }))
      }
    } else if (type === 'value3') {
      if(!hintClicked.value3) {
        sendAdminMessage('agent', narration.Screen3Step3Message9.content)
      } else {
        sendAdminMessage('admin', formatMessage(narration.Screen3Step3Message10.content, { attempt }))
      }
    }
  }



  return (
    <div className="mx-auto relative h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">

      {true && <div className={`absolute z-40 top-[3cqh] left-[2cqw]  flex items-center justify-center space-x-[-1cqw] ${showHelp.value1 ? 'animate-highlight' : ''}`}>
        <div className='text-[#1472ac] text-[1.5cqw] border-[0.15cqw] bg-white border-[#1472ac] px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw] pr-[1.5cqw]'>TOTAL</div>
        <div className='text-[1.5cqw] border-[0.15cqw] border-[#1472ac] bg-white text-black px-[0.7cqw] rounded-tl-[0.5cqw] rounded-br-[0.5cqw]'>{totalPenguins}</div>
      </div>}

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>


      <div className={`mt-[30cqh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5cqh] pb-[5cqh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className={`flex items-center justify-center gap-[3cqw] ${showHelp.value2 ? 'animate-highlight' : ''}`}>
            {Array.from({ length: totalSmallIceBlocks <= 3 ? totalSmallIceBlocks : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5cqw] ${showHelp.value3 ? 'animate-highlight' : ''}`}>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float  w-[3cqw] h-[8cqh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 3 && <div className={`flex items-center justify-center gap-[3cqw] ${showHelp.value2 ? 'animate-highlight' : ''}`}>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15cqw] h-[14cqh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1cqh] translate-y-[-5cqh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5cqw] ${showHelp.value3 ? 'animate-highlight' : ''}`}>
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

      {showEquation && <div className='absolute z-10 top-[3cqh] right-[2cqw]'>
        <div className='flex flex-col items-center justify-center'>
          <div className='flex items-center justify-center gap-[1.5cqw] bg-[#0477bc] px-[3cqw] py-[2.5cqh] border-[0.15cqw] border-white rounded-[1cqw]'>
            <NewInput
              value={value1}
              onValueChange={(val) => {
                setValue1(val);
                setShowHelp(prev => ({ ...prev, value1: false }));
              }}
              useColor={true}
              correctValue={totalPenguins.toString()}
              placeholder="?"
              onCorrect={() => handleCorrect('value1')}
              className={`text-[2cqw] text-black bg-white w-[4cqw] h-[6cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56] outline-none`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value1')}

            />
            <div className='text-[3cqw] text-white'>÷</div>
            <NewInput
              value={value2}
              onValueChange={(val) => {
                setValue2(val);
                setShowHelp(prev => ({ ...prev, value2: false }));
              }}
              useColor={true}
              correctValue={totalSmallIceBlocks.toString()}
              placeholder="?"
              onCorrect={() => handleCorrect('value2')}
              disabled={!correct.value1}
              className={`text-[2cqw] text-black bg-white w-[4cqw] h-[6cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56] outline-none ${correct.value1 ? 'opacity-100' : 'opacity-30'}`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value2')}
            />
            <div className='text-[2.5cqw] text-white'>=</div>
            <NewInput
              value={value3}
              onValueChange={(val) => {
                setValue3(val);
                setShowHelp(prev => ({ ...prev, value3: false }));
              }}
              useColor={true}
              correctValue={(totalPenguins / totalSmallIceBlocks).toString()}
              placeholder="?"
              onCorrect={() => handleCorrect('value3')}
              disabled={!correct.value1 || !correct.value2}
              className={`text-[2cqw] text-black bg-white w-[4cqw] h-[6cqh] text-center rounded-[0.5cqw] flex justify-center items-center border-[0.2cqw] border-[#009eff] shadow-[-0.2cqw_0.2cqw_0.2cqw_0_#0f3b56] outline-none ${correct.value2 ? 'opacity-100' : 'opacity-30'}`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value3')}
            />
          </div>

          <button onClick={handleHelp} className='bg-[#0477bc] text-[1.5cqw] text-white px-[1cqw] py-[1cqh] border-b-[0.15cqw] border-l-[0.15cqw] border-r-[0.15cqw] border-white rounded-b-[1cqw]'>
            HELP ME!
          </button>
        </div>
      </div>}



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
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 0, 0.8));
          }
          100% {
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
        }
        
        .animate-highlight {
          animation: highlight 1.5s ease-in-out infinite;
        }
      `}</style>


    </div>
  );
}