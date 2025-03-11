import { useEffect, useRef, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { NewInput } from '@/components/ui/newinput';
import Chest from '../../assets/chest-with-border.png';
import background from '../../assets/bg-big-without-chest.png'
import yellowbar from '../../assets/yellow-key-bar.png'
import downbanner from '../../assets/down-banner.png'
import { goToStep } from '../../utils/helper';


interface Decimal {
  before: string;
  after: string;
}

interface Screen1Step3 extends BaseProps {
  decimal: Decimal;
  setDecimal: Function;
}



export default function Screen1Step4({ sendAdminMessage, decimal, setDecimal }: Screen1Step3) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const numerator = gameStateRef.current.state1.key.numerator;
  const denominator_1 = gameStateRef.current.state1.key.denominator_1;
  const denominator_2 = gameStateRef.current.state1.key.denominator_2;
  const denInputRef = useRef<HTMLInputElement>(null);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if(decimal.before == '' && decimal.after == '') {
        sendAdminMessage('agent', `Here's a hint, what fraction of lock is yellow?`);
      } else 
      sendAdminMessage('agent', `Let's check our code, what fraction do you see on the bars?`);
    }
  }, []);



  const [fraction, setFraction] = useState({ num: '', den: '' });

  function handleWrongAnswer(attempt: string, correct: string, type?: string) {
    if (type === 'numerator' && fraction.den != '') {
      console.log(attempt + " , " + fraction.den)
      sendAdminMessage('admin', `User entered the fraction as ${attempt}/${fraction.den} which is incorrect. The correct fraction is ${(10 / denominator_2) * numerator}/10. Diagnose socratically according to the user's current game state`);
    } else if (type === 'denominator' && fraction.num != '') {
      console.log(attempt + " , " + fraction.num)
      sendAdminMessage('admin', `User entered the fraction as ${fraction.num}/${attempt} which is incorrect. The correct fraction is ${(10 / denominator_2) * numerator}/10. Diagnose socratically according to the user's current game state`);
    }
    if (type === 'numerator') {
      denInputRef.current?.focus();
    }
  }

  function handleCorrect(type?: string) {
    if ((type === 'numerator' && fraction.den === '10') || (type === 'denominator' && fraction.num === ((10 / denominator_2) * numerator).toString())) {
      sendAdminMessage('agent', `Our ${numerator}/${denominator_1 * denominator_2} key is ready to be used now.`);
      setTimeout(() => {
        goToStep('first', setGameStateRef, 5);
      }, 4000);
    } else if(type === 'numerator' && fraction.den != '') {
      sendAdminMessage('admin', `User entered the fraction as ${fraction.num}/${fraction.den} which is incorrect. The correct fraction is ${(10 / denominator_2) * numerator}/10. Diagnose socratically according to the user's current game state`);
    }
    if (type === 'numerator') {
      denInputRef.current?.focus();
    }
  }


  const inputClassName = 'px-[ p-[1vh] w-[5.5vh] text-center text-[3.5vh] leading-none bg-[#ffdc3e] text-center border border-black rounded-md outline-none shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]';
  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  return (
    <div className="mx-auto max-h-screen overflow-hidden" style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>



      <div className='min-h-screen min-w-full pr-[5vw] translate-y-[10vh] flex flex-col justify-center items-center'>
        <img src={Chest.src}
          className='absolute scale-[1.2] z-10 h-[52vh] w-auto'
          alt="chest"
        />
        <div className='flex flex-wrap content-start absolute -translate-y-[1.3vh] translate-x-[3.7vh] w-[17vh] h-[17.4vh] z-20'>
          {Array.from({ length: (10 / denominator_2) * numerator }, (_, i) => (
            true && (
              <img
                key={`numerator-${i}`}
                style={{ height: `${100 / numerator}%` }}
                className='w-[1.7vh]'
                src={yellowbar.src}
                alt="numerator"
              />
            )
          ))}
        </div>
        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10 translate-x-[3.2vh] -translate-y-[24.2vh]`}>
          <div className={decimalClassName}>{decimal.before ? decimal.before : '?'}</div>
          <div className='border-4 h-0 rounded-full border-white'></div>
          <div className={decimalClassName}>{decimal.after ? decimal.after : '?'}</div>
        </div>
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{numerator}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{denominator_1 * denominator_2}</div>
        </div>

        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-x-[22.6vh] text-[2vw]'>
          <NewInput
            value={fraction.num}
            onValueChange={(value) => setFraction({ ...fraction, num: value })}
            className={inputClassName}
            correctValue={((10 / denominator_2) * numerator).toString()}
            placeholder='?'
            onIncorrect={(attemp, correct) => handleWrongAnswer(attemp, correct, 'numerator')}
            onCorrect={() => handleCorrect('numerator')}
            useColor={true}
            nthIncorrect={2}
          />
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <NewInput
            ref={denInputRef}
            value={fraction.den}
            onValueChange={(value) => setFraction({ ...fraction, den: value })}
            className={inputClassName}
            correctValue={'10'}
            onIncorrect={(attemp, correct) => handleWrongAnswer(attemp, correct, 'denominator')}
            onCorrect={() => handleCorrect('denominator')}
            placeholder='?'
            useColor={true}
            nthIncorrect={2}
          />
        </div>
      </div>

    </div>
  );
}