import { useEffect, useRef, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import NewKey from '../../components/newKey';
import { NewInput } from '@/components/ui/newinput';
import chest from '../../assets/chest-without-border.png';
import background from '../../assets/bg-small-without-chest.png'
import cover from '../../assets/codeCover.png'
import { goToStep } from '../../utils/helper';


export default function Screen1Step1({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { numerator, denominator_1, denominator_2, level } = gameStateRef.current.state1.key;


  const [fraction, setFraction] = useState({ num: '', den: '' });

  const inputClassName = 'p-[1vh] w-[3vw] text-center text-[1.7vw] leading-none bg-[#ffdc3e] text-center border border-black rounded-[1.2vh] outline-none shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]';
  const denInputRef = useRef<HTMLInputElement>(null);
  const hasGameStartedRef = useRef(false);
  
  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sendAdminMessage('agent', `You need to enter the fraction to use the key!`);
    }
  }, []);

  function handleWrongAnswer(attempt: string, correct: string, type?: string) {
    if (type === 'numerator' && fraction.den != '') {
      console.log(attempt+" , "+fraction.den)
      sendAdminMessage('admin', `User entered the fraction as ${attempt}/${fraction.den} which is incorrect. The correct fraction is ${numerator}/${denominator_1 * denominator_2}. Diagnose socratically according to the user's current game state`);
    } else if (type === 'denominator' && fraction.num != '') {
      console.log(attempt+" , "+fraction.num)
      sendAdminMessage('admin', `User entered the fraction as ${fraction.num}/${attempt} which is incorrect. The correct fraction is ${numerator}/${denominator_1 * denominator_2}. Diagnose socratically according to the user's current game state`);
    } 
    if (type === 'numerator') {
      denInputRef.current?.focus();
    }
  }

  function handleCorrect(type?: string) {
    if(type === 'numerator' && fraction.den === (denominator_1 * denominator_2).toString()) {
      sendAdminMessage('agent', `Correct.`);
    } else if (type === 'denominator' && fraction.num === numerator.toString()) {
      sendAdminMessage('agent', `Our ${numerator}/${denominator_1 * denominator_2} key is ready to be used now.`);
      setTimeout(() => {
        goToStep('first', setGameStateRef, 2);
      }, 3000)
    } else if(type != 'numerator') {
      sendAdminMessage('admin', `User entered the fraction as ${fraction.num}/${fraction.den} which is incorrect. The correct fraction is ${numerator}/${denominator_1 * denominator_2}. Diagnose socratically according to the user's current game state`);
    }
    if (type === 'numerator') {
      denInputRef.current?.focus();
    }
  }

  return (
    <div className="mx-auto min-h-screen overflow-hidden" style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>

      <div className='absolute flex justify-center items-center w-full translate-y-[7vh] gap-[4vh]'>
        <div className='flex flex-col justify-center items-center  mb-[15vh]'>
          <NewInput
            value={fraction.num}
            nthIncorrect={2}
            onValueChange={(value) => setFraction({ ...fraction, num: value })}
            className={inputClassName}
            correctValue={numerator.toString()}
            placeholder='?'
            onIncorrect={(attemp, correct) => handleWrongAnswer(attemp, correct, 'numerator')}
            onCorrect={() => handleCorrect('numerator')}
            useColor={true}
            timeDelay={3000}
          />
          <div className='px-[3vh] my-[1.5vh] border-b-2 border-[#c98600]'></div>
          <NewInput
            timeDelay={3000}
            ref={denInputRef}
            useColor={true}
            nthIncorrect={2}
            value={fraction.den}
            onValueChange={(value) => setFraction({ ...fraction, den: value })}
            className={inputClassName}
            correctValue={(denominator_1 * denominator_2).toString()}
            onIncorrect={(attemp, correct) => handleWrongAnswer(attemp, correct, 'denominator')}
            placeholder='?'
            onCorrect={() => handleCorrect('denominator')}
          />
        </div>
        <div className='mr-[11vh]'>
          <NewKey n={denominator_1} a={denominator_1} b={denominator_2} isActive={true} />
        </div>
      </div>

      <div className='relative min-h-screen min-w-full transform -translate-x-[4vh] translate-y-[27vh] flex justify-center items-center'>
        <img src={chest.src}
          className='absolute scale-[1.2] h-[52vh] w-auto z-10'
          alt="chest"
        />
        
        <img src={cover.src} alt="" className="absolute z-10 w-[22vh] translate-x-[3.3vh] -translate-y-[24.2vh]" />

        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10 translate-x-[3.5vh] -translate-y-[24.2vh] opacity-55`}>
          <div className={`w-[4vh] h-[4vh] py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md`}></div>
          <div className='border-[0.5vh] mt-[2vh] h-0 rounded-full border-white'></div>
          <div className={`w-[4vh] h-[4vh] py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md`}></div>
        </div>

      </div>
    </div>
  );
}


//for fraction use single use state varialbe