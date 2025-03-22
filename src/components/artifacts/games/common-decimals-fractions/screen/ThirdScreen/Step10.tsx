import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { formatMessage, goToScreen } from '../../utils/helper';
import { images } from '../../utils/image';
import { getIfColored } from '../../components/commonFunctions';
import { sounds } from '../../utils/sound';

export default function Screen3Step10({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const n = gameStateRef.current.state3.key.numerator;
  const a = gameStateRef.current.state3.key.denominator_1;
  const b = gameStateRef.current.state3.key.denominator_2;

  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  const [leverState, setLeverState] = useState("up");

  const handleLeverClick = () => {
    if (leverState === "up") {
      setLeverState("down");
      sounds.chestopen();
      if(narration.Screen1Step7Message2.send){
        sendAdminMessage(narration.Screen1Step7Message2.role, formatMessage(narration.Screen1Step7Message2.content, {n, d: a*b, decimal: ((n / (a*b)))}));
        setTimeout(() => {
          goToScreen('fourth', setGameStateRef);
        }, 6000);
      }
    } else {
      setLeverState("up");
    }
  };

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if(narration.Screen1Step7Message1.send){
        sendAdminMessage(narration.Screen1Step7Message1.role, narration.Screen1Step7Message1.content);
      }
    }
  }, []);

  return (
    <div className="mx-auto max-h-screen overflow-hidden" style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

      <div className='min-h-screen min-w-full pr-[5vw] translate-y-[15vh] flex flex-col justify-center items-center'>
        
        <img src={images.chest2}
          className={`absolute scale-[1.2] z-10 w-[83vh] h-auto transition-opacity duration-500 ${leverState === 'up' ? 'opacity-100' : 'opacity-0'}`}
          alt="chest2"
        />
        <img src={images.chest2Open}
          className={`absolute scale-[1.2] z-10 w-[83vh] h-auto transition-opacity duration-500 ${leverState === 'down' ? 'opacity-100' : 'opacity-0'} -translate-y-[6.2vh]`}
          alt="chest2Open"
        />
    
    <div className='flex flex-col content-start absolute -translate-y-[1.5vh] translate-x-[3.69vh] h-[17.2vh] w-[17.2vh] z-20'>
            {Array.from({ length: 10 }, (_, i) => (
              <div 
                key={`row-${i}`}
                className='flex flex-wrap content-start w-[17.2vh] h-[1.72vh] z-20'
              >
                {Array.from({ length: 10 }, (_, j) => (
                  getIfColored(i, j, a, b, n) && (
                    <img
                      key={`cell-${i}-${j}`}
                      className='w-[1.72vh] h-auto'
                      src={images.yellowSingleBar}
                      alt="numerator"
                    />
                  )
                ))}
              </div>
            ))}
          </div>

        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10 translate-x-[3.2vh] -translate-y-[24.2vh] transition-opacity duration-500 ${leverState === 'up' ? '' : 'opacity-0' }`}>
          <div className={decimalClassName}>0</div>
          <div className='border-4 h-0 rounded-full border-white'></div>
          <div className={decimalClassName}>{((n / (a*b)) * 100).toString()[0]}</div>
          <div className={decimalClassName}>{((n / (a*b)) * 100).toString()[1]}</div>
        </div>

        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10 -translate-y-[35vh] translate-x-[3.4vh] transition-opacity duration-500 ${leverState === 'up' ? 'opacity-0' : '' }`}>
          <div className={decimalClassName}>0</div>
          <div className='border-4 h-0 rounded-full border-white'></div>
          <div className={decimalClassName}>{((n / (a*b)) * 100).toString()[0]}</div>
          <div className={decimalClassName}>{((n / (a*b)) * 100).toString()[1]}</div>
        </div>


        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-x-[22.5vh] text-[3.5vh]'>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{((n / (a*b)) * 100).toString()}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh]  text-center rounded-[0.6vw] flex justify-center items-center border border-black leading-none'>100</div>
        </div>

        <img className={`absolute  translate-x-[27.2vw] w-[5vw] h-[6vh] transition-all duration-500 ${leverState === 'down' ? 'opacity-100 translate-y-[15vh]' : 'opacity-0 translate-y-[10vh]'}`} src={images.coin} alt="coin" />

        <div className="absolute z-20 cursor-pointer w-[15vh] h-[20vh] -translate-y-[8vh]  translate-x-[45vh]"
          onClick={handleLeverClick}>
        </div>
      </div>

      {leverState === 'down' && <SuccessAnimation/>}
    </div>
  );
}