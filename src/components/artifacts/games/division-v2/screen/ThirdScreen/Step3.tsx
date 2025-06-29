import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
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
    sounds.mouseclick();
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
    <div className="mx-auto h-full overflow-hidden select-none relative" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>

      {true && <div className={`absolute z-40 top-[3vh] left-[2vw]  flex items-center justify-center space-x-[-1vw] ${showHelp.value1 ? 'animate-highlight' : ''}`}>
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


      <div className='relative top-[18vh] left-0'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>


      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-[-50%] opacity-0'}`}>
          <div className={`flex items-center justify-center gap-[3vw] ${showHelp.value2 ? 'animate-highlight' : ''}`}>
            {Array.from({ length: totalSmallIceBlocks === 2 ? 2 : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5vw] ${showHelp.value3 ? 'animate-highlight' : ''}`}>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float  w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 2 && <div className={`flex items-center justify-center gap-[3vw] ${showHelp.value2 ? 'animate-highlight' : ''}`}>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5vw] ${showHelp.value3 ? 'animate-highlight' : ''}`}>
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

      {showEquation && <div className='absolute z-10 top-[3vh] right-[2vw]'>
        <div className='flex flex-col items-center justify-center'>
          <div className='flex items-center justify-center gap-[1.5vw] bg-[#0477bc] px-[3vw] py-[2.5vh] border-[0.15vw] border-white rounded-[1vw]'>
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
              className={`text-[2vw] text-black bg-white w-[4vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] outline-none`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value1')}

            />
            <div className='text-[3vw] text-white'>÷</div>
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
              className={`text-[2vw] text-black bg-white w-[4vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] outline-none ${correct.value1 ? 'opacity-100' : 'opacity-30'}`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value2')}
            />
            <div className='text-[2.5vw] text-white'>=</div>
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
              className={`text-[2vw] text-black bg-white w-[4vw] h-[6vh] text-center rounded-[0.5vw] flex justify-center items-center border-[0.2vw] border-[#009eff] shadow-[-0.2vw_0.2vw_0.2vw_0_#0f3b56] outline-none ${correct.value2 ? 'opacity-100' : 'opacity-30'}`}
              onIncorrect={(attempt) => handleIncorrect(attempt, 'value3')}
            />
          </div>

          <button onClick={handleHelp} className='bg-[#0477bc] text-[1.5vw] text-white px-[1vw] py-[1vh] border-b-[0.15vw] border-l-[0.15vw] border-r-[0.15vw] border-white rounded-b-[1vw]'>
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