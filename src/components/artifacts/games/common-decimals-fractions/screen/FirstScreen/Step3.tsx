import { useCallback, useEffect, useRef, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { NewInput } from '@/components/ui/newinput';
import Chest from '../../assets/chest-with-border.png';
import background from '../../assets/bg-big-without-chest.png'
import yellowbar from '../../assets/yellow-key-bar.png'
import downbanner from '../../assets/down-banner.png'
import cover from '../../assets/codeCover.png'
import { goToStep } from '../../utils/helper';
import { after } from 'node:test';



interface Decimal {
  before: string;
  after: string;
}

interface Screen1Step3 extends BaseProps {
  decimal: Decimal;
  setDecimal: Function;
}


export default function Screen1Step3({ sendAdminMessage, decimal, setDecimal }: Screen1Step3) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state1.key.numerator;
  const a = gameStateRef.current.state1.key.denominator_1;
  const b = gameStateRef.current.state1.key.denominator_2;
  const afterdecimalpoint = useRef<HTMLInputElement>(null);

  const guessTimes = useRef<number>(0);



  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'
  const hasGameStartedRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      // setDecimal({ before: '', after: '' });
      setTimeout(() => {
        setShowCover(true);

      sendAdminMessage('agent', 'The yellow shaded bars hide the decimal code. Can you try guessing?');
        setTimeout(() => {
          setHighlight(true);
        }, 2000)
      }, 2000);
    }
  }, []);

  function checkdecimal() {
    if(decimal.before == '' && decimal.after == '') {
      return true;
    } else {
      return false;
    }
  }

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (checkdecimal()) {
        sendAdminMessage('agent', `I see you are struggling, let me help you!`);
        setTimeout(() => {
          goToStep('first', setGameStateRef, 4);
        }, 4000);
      }
    }, 10000);
  
    return () => clearTimeout(timeoutRef.current!); 
  }, [decimal])

  const [showCover, setShowCover] = useState(false);
  const [highlight, setHighlight] = useState(false);


  useEffect(() => {

    if (decimal.after && decimal.before && guessTimes.current < 2) {
      sendAdminMessage('agent', `I hear you, let's see if it is correct!`);
      guessTimes.current++;

      setTimeout(() => {
        goToStep('first', setGameStateRef, 4);
      }, 4000);
    }
  }, [decimal])


  return (
    <div className="mx-auto max-h-screen overflow-hidden relative"
      style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>

      <div className='min-h-screen min-w-full pr-[5vw] translate-y-[9vh] flex flex-col justify-center items-center'>
        <img src={Chest.src}
          className='absolute scale-[1.2] z-10 h-[52vh] w-auto'
          alt="chest"
        />
        <div className='flex flex-wrap content-start absolute -translate-y-[1.3vh] translate-x-[3.7vh] w-[17vh] h-[17.4vh] z-20'>
          {Array.from({ length: (10 / b) * n }, (_, i) => (
            true && (
              <img
                key={`numerator-${i}`}
                style={{ height: `${100 / a}%` }}
                className='w-[1.7vh]'
                src={yellowbar.src}
                alt="numerator"
              />
            )
          ))}
        </div>

        <img
          src={cover.src}
          alt=""
          className={`absolute z-10 w-[22vh] translate-x-[3.3vh] -translate-y-[24.2vh] transition-all duration-1000
              ${!showCover ? 'opacity-100 translate-x-[3.3vh]' : 'opacity-0 translate-x-[20vh]'}`}
        />
        <div className={`absolute flex justify-center items-center translate-x-[2vw] -translate-y-[24.2vh] gap-[0.5vw] z-10 transition-opacity duration-1000 ${highlight ? 'shadow-yellow-pulse' : ''} ${showCover ? `opacity-100` : 'opacity-50'}`}>
          <NewInput
            value={decimal.before}
            onValueChange={(value) => {
              setHighlight(false);
              afterdecimalpoint.current?.focus();
              setDecimal({ ...decimal, before: value })
            }}
            correctValue='0'
            className={decimalClassName}
            placeholder='?'
          />
          <div className='border-[0.3vw] mt-[1.5vh] h-0 rounded-full border-white '></div>
          <NewInput
            value={decimal.after}
            ref={afterdecimalpoint}
            onValueChange={(value) => {
              setHighlight(false);
              setDecimal({ ...decimal, after: value })
            }}
            correctValue='0'
            placeholder='?'
            className={decimalClassName}
          />
        </div>
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-2 my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>
      </div>

      <div style={{ backgroundImage: `url(${downbanner.src})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
        className={`absolute w-[20vw] h-[17vh] left-1/2 transform -translate-x-[53%] top-0 translate-y-[30%] flex justify-center items-center gap-[1.5vw] transition-opacity duration-200 ${showCover ? 'opacity-100' : 'opacity-100'}`}>
        <div className='flex flex-col justify-center items-center pb-[2.5vh] pl-[2vw] text-[1.5vw]'>
          <div className='bg-[#ffdc3e] w-[2.5vw] text-center rounded-[0.6vw] border border-black shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]'>{n}</div>
          <div className='px-[1.5vw] border-b-[0.2vh] my-[0.5vh] border-[#8A1900]'></div>
          <div className='bg-[#ffdc3e] w-[2.5vw] text-center rounded-[0.6vw] border border-black shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]'>{a * b}</div>
        </div>
        <h1 className='text-[#8A1900] text-[1.7vw] scale-y-125 pb-[2vh]'>Key ENGAGED</h1>
      </div>

      <style jsx>{`
        .shadow-yellow-pulse {
          filter: drop-shadow(0 0 10px yellow);
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0% {
        filter: drop-shadow(0 0 5px yellow);
          }
          50% {
        filter: drop-shadow(0 0 10px yellow);
          }
          100% {
        filter: drop-shadow(0 0 5px yellow);
          }
        }
      `}</style>
    </div>
  );
}