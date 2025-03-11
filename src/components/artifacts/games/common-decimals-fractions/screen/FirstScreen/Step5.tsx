import { use, useEffect, useRef, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import background1 from '../../assets/bg-big-without-chest.png'
import yellowbar from '../../assets/yellow-key-bar.png'
import chestopen from '../../assets/chest-open.png'
import chestclose from '../../assets/chest-with-border.png'
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import coin from '../../assets/coin.png'
import { NewInput } from '@/components/ui/newinput';

interface Decimal {
  before: string;
  after: string;
}

interface Screen1Step3 extends BaseProps {
  decimal: Decimal;
  setDecimal: Function;
}



export default function Screen1Step5({ sendAdminMessage, decimal, setDecimal }: Screen1Step3) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state1.key.numerator;
  const a = gameStateRef.current.state1.key.denominator_1;
  const b = gameStateRef.current.state1.key.denominator_2;
  const afterdecimalpoint = useRef<HTMLInputElement>(null);

  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  const [leverState, setLeverState] = useState("up");
  const [highlightDecimal, setHighlightDecimal] = useState(false);
  const [openChest, setOpenChest] = useState(false);
  const [highlightLever, setHighlightLever] = useState(false);
  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (decimal.before == '' && decimal.after == '') {
        sendAdminMessage('agent', `How will you write the fraction ${((10 / b) * n)}/10 in decimals? `);
        setHighlightDecimal(true);
      } else
        sendAdminMessage('agent', `You can either pull the lever, or change the decimal code?`);
      setHighlightLever(true);
    }
  }, []);

  useEffect(() => {
    if (decimal.before && decimal.after) {
      setHighlightDecimal(false);
    }
  }, [decimal]);

  function handleWrongAnswer(attempt: string, correct: string, type?: string) {
    if (type === 'before' && decimal.after != '') {
      sendAdminMessage('agent', `User has entered wrong input ${attempt}.${decimal.after}, the answer is 0.${(10 / b) * n}. Diagnose socratically with respect to user's current game state. Start with "Looks like the code isn't right"`);
    } else if (type === 'after' && decimal.before != '') {
      sendAdminMessage('agent', `User has entered wrong input ${decimal.before}.${attempt}, the answer is 0.${(10 / b) * n}. Diagnose socratically with respect to user's current game state. Start with "Looks like the code isn't right"`);
    }

    if(type === 'before') {
      afterdecimalpoint.current?.focus();
    }
  }

  function handleCorrect(type?: string) {
    if ((type === 'before' && decimal.after == ((10 / b) * n).toString()) || (type === 'after' && decimal.before === '0')) {
      sendAdminMessage('agent', `Try pulling the lever now!`);
      setHighlightLever(true);
    } else if (type === 'after' && decimal.before != '') {
      sendAdminMessage('agent', `User has entered wrong input ${decimal.before}.${decimal.after}, the answer is 0.${(10 / b) * n}. Diagnose socratically with respect to user's current game state. Start with "Looks like the code isn't right"`);
    }

    if(type === 'before') {
      afterdecimalpoint.current?.focus();
    }
  }

  const handleLeverClick = () => {
    if (leverState === "up" && decimal.before === '0' && decimal.after === ((10 / b) * n).toString()) {
      setLeverState("down");
      setOpenChest(true);
      sendAdminMessage('agent', `Awesome! We have converted the fraction ${n}/${a * b} to decimal ${decimal.before}.${decimal.after}.`);
    } else {
      sendAdminMessage('agent', `Oops, The decimal code is incorrect. Please try again.`);
      setHighlightDecimal(true);
      setDecimal({ before: '', after: '' });
    }
    setHighlightLever(false);
  };

  return (
    <div className="mx-auto max-h-screen overflow-hidden" style={{ backgroundImage: `url(${background1.src})`, backgroundSize: '100% 100%' }}>

      <div className='min-h-screen min-w-full pr-[5vw] translate-y-[10vh] flex flex-col justify-center items-center'>
        {!openChest ? <img src={chestclose.src}
          className='absolute scale-[1.2] z-10 w-[83vh] h-auto'
          alt="chest"
        /> :
          <img src={chestopen.src}
            className='absolute scale-[1.2] z-10 w-[83vh] h-auto -translate-y-[6.2vh]'
            alt="chest"
          />
        }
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

        <div className={`absolute flex justify-center items-center translate-x-[2vw] gap-[0.5vw] z-10 ${openChest ? '-translate-y-[35vh]' : '-translate-y-[24.2vh]'} ${highlightDecimal ? 'shadow-yellow-pulse' : ''}`}>
          <NewInput
            useColor={true}
            value={decimal.before}
            onValueChange={(value) => {
              setDecimal({ ...decimal, before: value })
            }}
            correctValue='0'
            className={decimalClassName}
            placeholder='?'
            onCorrect={() => handleCorrect('before')}
            onIncorrect={(attempt, correct) => handleWrongAnswer(attempt, correct, 'before')}
          />
          <div className='border-[0.3vw] mt-[1.5vh] h-0 rounded-full border-white '></div>
          <NewInput
            useColor={true}
            value={decimal.after}
            ref={afterdecimalpoint}
            onValueChange={(value) => {
              setDecimal({ ...decimal, after: value })
            }}
            correctValue={((10 / b) * n).toString()}
            placeholder='?'
            className={decimalClassName}
            onCorrect={() => handleCorrect('after')}
            onIncorrect={(attempt, correct) => handleWrongAnswer(attempt, correct, 'after')}
          />
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-x-[22.5vh] text-[3.5vh]'>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{((10 / b) * n).toString()}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-[#ffdc3e] shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)] p-[1vh] w-[5.5vh]  text-center rounded-[0.6vw] border border-black leading-none'>10</div>
        </div>

        {leverState === "down" && <img className='absolute translate-y-[20vh] translate-x-[27.2vw] w-[5vw] h-[6vh]' src={coin.src} alt="coin" />}

        <div className={`absolute z-20 cursor-pointer w-[15vh] h-[20vh] -translate-y-[8vh]  translate-x-[45vh] ${highlightLever ? 'shadow-yellow-pulse' : ''}`}
          onClick={handleLeverClick}>
        </div>
      </div>

      {leverState === 'down' && <SuccessAnimation />}

      <style jsx>{`
        .shadow-yellow-pulse {
          filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 10px yellow);
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0% {
        filter: drop-shadow(0 0 10px yellow);
          }
          50% {
        filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 10px yellow);
          }
          100% {
        filter: drop-shadow(0 0 10px yellow) ;
          }
        }
      `}</style>
    </div>
  );
}



/*

lever down
check
if coorrect open
else change


*/