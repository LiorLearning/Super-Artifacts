import { images } from '../utils/image';
import { useEffect, useRef, useState } from 'react';
import { BaseProps } from '../utils/types';
import { useGameState, useNarrations } from '../state-utils';
import { goToStep } from '../utils/helper';

interface DialogBox2Props extends BaseProps {
  cross: boolean;
  onCross?: () => void;
  numerator: number;
  denominator: number;
  startfuntion: () => void;
  onBack: () => void;
  available?: boolean;
}

export default function DialogBox2({ cross, numerator, denominator, startfuntion, onBack, sendAdminMessage, onCross }: DialogBox2Props) {

  const hasGameStartedRef = useRef(false);
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();

  const [transition, setTransition] = useState({
    chest1: false,
    chest2: false,
    chest3: false
  });
  const [transition2, setTransition2] = useState({
    chest1: true,
    chest2: true,
    chest3: true
  });
  const [showStartButton, setShowStartButton] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current && !cross) {
      hasGameStartedRef.current = true;
      setTransition(prev => ({ ...prev, chest1: true }));
      if (narration.Screen1Step2Message1.send) {
        sendAdminMessage(narration.Screen1Step2Message1.role, narration.Screen1Step2Message1.content, () => {
          setTransition2(prev => ({ ...prev, chest1: false }));
          setTransition(prev => ({ ...prev, chest2: true }));
          if (narration.Screen1Step2Message2.send) {
            sendAdminMessage(narration.Screen1Step2Message2.role, narration.Screen1Step2Message2.content, () => {
              setTransition(prev => ({ ...prev, chest3: true }));
              setTransition2(prev => ({ ...prev, chest2: false }));
              if (narration.Screen1Step2Message3.send) {
                sendAdminMessage(narration.Screen1Step2Message3.role, narration.Screen1Step2Message3.content, () => {
                  setTransition2(prev => ({ ...prev, chest3: false }));
                  setShowStartButton(true);
                });
              }
            });
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    if (cross) {
      setTransition(prev => ({ 
        chest1: true,
        chest2: true,
        chest3: true
      }));
      setTransition2(prev => ({ 
        chest1: false,
        chest2: false,
        chest3: false
      }));
      setShowStartButton(true);
    }
  }, [cross]);


  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
      <div className={`bg-[#4d2c00] border-[1vh] relative rounded-[5vh] flex flex-col items-center w-[85%] p-[3vh] text-white justify-center`}>


        {cross && <div className='absolute top-[1vw] right-[2vw] text-[2vw] z-50 hover:scale-[1.2] transition-all duration-300 cursor-pointer'
          onClick={() => {
            onCross?.();
          }}>X</div>}

        <div className={`flex items-center text-[#8A1900] justify-center h-[10vh] text-[2.4vh] w-[55vh] pb-[1vh] pl-[2vh]`}
          style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }}>
          FIND DECIMAL REPRESENTATION
        </div>

        <div className={`flex items-center justify-center gap-[1.05vw] my-[3.5vw]`}>

          {/* chest 1 */}
          <div className={`flex flex-col items-center justify-start relative transtion-all duration-1000 ${transition.chest1 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.chestNoShadowKey})`, backgroundSize: '100% 100%' }} className={`w-[16vw] h-[12.6vw]`}></div>

            <div className='absolute top-[4.5vw] left-[2.1vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw]'>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{numerator}</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{denominator}</div>
            </div>

            <div className={`absolute top-[4.5vw] right-[5vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw] ${transition2.chest1 ? 'animate-[shake_1s_ease-in-out_infinite]' : ''}`}>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>?</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>?</div>
            </div>

            <div className='text-[1.3vw] text-center mr-[2.1vw] h-[4vw] w-[14.5vw] '>Enter fraction to unlock code box</div>
          </div>

          <div className={`text-[1.68vw] pr-[0.84vw] text-[#f89501] pb-[5vw]`}>▶</div>

          {/* chest 2 */}
          <div className={`flex flex-col items-center justify-start relative transtion-all duration-1000 ${transition.chest2 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.chestNoShadowKey})`, backgroundSize: '100% 100%' }} className={`w-[16vw] h-[12.6vw]`}></div>

            <div className={`absolute flex justify-center items-center gap-[0.18vw] z-10 top-[0.95vw] left-[5.5vw] ${transition2.chest2 ? 'animate-[shake_1s_ease-in-out_infinite]' : ''}`}>
              <div className={`w-[1vw] h-auto py-[0.08vw] text-black text-[0.7vw] leading-none text-center bg-white outline-none border-[0.07vw] border-[#9c9b9b] rounded-[0.2vw]`}>?</div>
              <div className='border-[1.8px] mt-[0.2vw] h-0 rounded-full border-white'></div>
              <div className={`w-[1vw] h-auto py-[0.08vw] text-black text-[0.7vw] leading-none text-center bg-white outline-none border-[0.07vw] border-[#9c9b9b] rounded-[0.2vw]`}>?</div>
            </div>

            <div className='absolute top-[4.5vw] left-[2.1vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw]'>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{numerator}</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{denominator}</div>
            </div>

            <div className='absolute top-[4.5vw] right-[5vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw]'>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>?</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>?</div>
            </div>

            <div className='text-[1.3vw] text-center mr-[2.1vw] h-[4vw] w-[14.5vw] '>Enter the Decimal it represents</div>
          </div>

          <div className={`text-[1.68vw] pr-[0.84vw] text-[#f89501] pb-[5vw]`}>▶</div>

          {/* chest 3 */}
          <div className={`flex flex-col items-center justify-start relative transtion-all duration-1000 ${transition.chest3 ? 'opacity-100' : 'opacity-0'}`}>
            <div style={{ backgroundImage: `url(${images.chestNoShadowKey})`, backgroundSize: '100% 100%' }} className={`w-[16vw] h-[12.6vw] z-10`}></div>

            <div className={`absolute flex justify-center items-center gap-[0.18vw] z-10 top-[0.95vw] left-[5.5vw]`}>
              <div className={`w-[1vw] h-auto py-[0.08vw] text-black text-[0.7vw] leading-none text-center bg-white outline-none border-[0.07vw] border-[#9c9b9b] rounded-[0.2vw]`}>✓</div>
              <div className='border-[1.8px] mt-[0.2vw] h-0 rounded-full border-white'></div>
              <div className={`w-[1vw] h-auto py-[0.08vw] text-black text-[0.7vw] leading-none text-center bg-white outline-none border-[0.07vw] border-[#9c9b9b] rounded-[0.2vw]`}>✓</div>
            </div>


            <div className='absolute top-[4.5vw] left-[2.1vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw]'>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{numerator}</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-white p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>{denominator}</div>
            </div>

            <div className='absolute top-[4.5vw] right-[5vw] flex flex-col justify-center items-center pb-[0.63vw] z-10 text-[0.735vw]'>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>✓</div>
              <div className='px-[0.8vw] border-b-[0.04vw] my-[0.105vw] border-white'></div>
              <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.06vw_0.06vw_0px_0px_rgba(0,0,0)] p-[0.21vw] w-[1.155vw] text-center rounded-[0.24vw] border border-black leading-none text-black'>✓</div>
            </div>

            <div className={`absolute top-[3.85vw] right-[0.5vw] flex flex-col justify-center items-center  z-0 text-[1.47vw] ${transition2.chest3 ? 'animate-[blinkShadow_1s_ease-in-out_infinite]' : ''}`}>
              <img src={images.lever} className='w-[3.4vw] h-auto' />
            </div>

            <div className='text-[1.3vw] text-center mr-[2.1vw] h-[4vw] w-[14.5vw] '>Pull the lever to unlock the chest</div>
          </div>
        </div>


        <div className={`flex justify-center items-center gap-[2vh]`}>
          <button className={`bg-[#ffd700] border-[0.2vh] border-black w-[18vh] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300`}
            onClick={() => {
              onBack();
            }}>
            {'<< BACK'}
          </button>
          <button className={`bg-[#ffd700] border-[0.2vh] border-black w-[18vh] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300 ${showStartButton ? 'opacity-100' : 'opacity-50'}`}
            onClick={() => {
              if (showStartButton) {
                startfuntion();
              }
            }}>
            {'START >>'}
          </button>
        </div>

        <div className={'flex justify-center items-center gap-[2vh] mt-[4vh]'}>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0% { opacity: 1; transform: translateX(0); }
          25% { opacity: 0.5; transform: translateX(-1px); }
          50% { opacity: 0; transform: translateX(0); }
          75% { opacity: 0.5; transform: translateX(1px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes blinkShadow {
          0% { filter: drop-shadow(0 0 0 #ffd700); }
          50% { filter: drop-shadow(0 0 5px #ffd700); }
          100% { filter: drop-shadow(0 0 0 #ffd700); }
        }
      `}</style>

    </div>
  );
}


