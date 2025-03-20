import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { NewInput } from '@/components/ui/newinput';
import Chest from '../../assets/chest-with-key.png';
import background from '../../assets/bg-big-without-chest.png'
import yellowbar from '../../assets/yellow-key-bar.png'
import downbanner from '../../assets/down-banner.png'
import { formatMessage, goToStep } from '../../utils/helper';



export default function Screen2Step6({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const n = gameStateRef.current.state2.key.numerator;
  const a = gameStateRef.current.state2.key.denominator_1;
  const b = gameStateRef.current.state2.key.denominator_2;

  const [decimal, setDecimal] = useState({
    before: '',
    after: ''
  });
  const [showCode, setShowCode] = useState(false);
  const [highlightFraction, setHighlightFraction] = useState(false);
  const [highlightDecimal, setHighlightDecimal] = useState(false);

  const [eq, setEq] = useState({
    num: '',
    den: ''
  });


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setHighlightFraction(true);
      if (narration.Screen1Step6Message1.send) {
        sendAdminMessage(narration.Screen1Step6Message1.role, narration.Screen1Step6Message1.content);
      }
    }
  }, []);


  // useEffect(() => {
  //   if (eq.num === ((10 / b) * n).toString() && eq.den === '10') {
  //     setShowCode(true);
  //     sendAdminMessage('agent', 'correct');
  //   }
  // }, [eq])

  function handleDecimalCorrect(type: string) {
    if ((type === 'before' && decimal.after === ((10 / b) * n).toString()) || (type === 'after' && decimal.before === '0')) {
      if (narration.Screen1Step6Message5.send) {
        sendAdminMessage(narration.Screen1Step6Message5.role, narration.Screen1Step6Message5.content);
      }
      setTimeout(() => {
        goToStep('second', setGameStateRef, 7);
      }, 4000)
    } else if (decimal.before.length > 0 && decimal.after.length > 0) {
      if (narration.Screen1Step6Message4.send) {
        sendAdminMessage(narration.Screen1Step6Message4.role, formatMessage(narration.Screen1Step6Message4.content, {
          n: n,
          d: a * b,
          a: ((10 / b) * n),
          b: 0
        }));
      }
    }
  }

  function handleDecimalIncorrect(attempt: string, type: string) {
    if (decimal.before.length > 0 && decimal.after.length > 0) {
      if (narration.Screen1Step6Message4.send) {
        sendAdminMessage(narration.Screen1Step6Message4.role, formatMessage(narration.Screen1Step6Message4.content, {
          n: n,
          d: a * b,
          a: 0,
          b: ((10 / b) * n)
        }));
      }
    }
  }


  function handleEqCorrect(type: string) {

    if ((type === 'numerator' && eq.den === '10') || (type === 'denominator' && eq.num === ((10 / b) * n).toString())) {
      setShowCode(true);
      if (narration.Screen1Step6Message3.send) {
        sendAdminMessage(narration.Screen1Step6Message3.role, narration.Screen1Step6Message3.content);
      }
    } else if (eq.num.length > 0 && eq.den.length > 0) {
      if (narration.Screen1Step6Message2.send) {
        sendAdminMessage(narration.Screen1Step6Message2.role, formatMessage(narration.Screen1Step6Message2.content, {
          n: n,
          d: a * b,
          a: ((10 / b) * n),
          b: 10
        }));
      }
    }
  }

  function handleEqIncorrect(attempt: string, type: string) {

    if (eq.num.length > 0 && eq.den.length > 0) {
      if (narration.Screen1Step6Message2.send) {
        sendAdminMessage(narration.Screen1Step6Message2.role, formatMessage(narration.Screen1Step6Message2.content, {
          n: n,
          d: a * b,
          a: ((10 / b) * n),
          b: 10
        }));
      }
    }
  }



  const inputClassName = 'px-[ p-[1vh] w-[5.5vh] text-center text-[3.5vh] leading-none bg-[#ffdc3e] text-center border border-black rounded-md outline-none shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]';
  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  return (
    <div className="mx-auto h-full overflow-hidden" style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>

      <div style={{ backgroundImage: `url(${downbanner.src})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
        className='w-[40vh] h-[13vh] scale-[1.2] flex justify-center items-center gap-[1vh] pb-[2vh] absolute left-1/2 transform -translate-x-1/2 translate-y-[10vh]'>
        {/* <div className='flex flex-col justify-center items-center text-[2vh] ml-[2vh]'>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{n}</div>
            <div className='px-[1.5vw] border-b-2 my-[0.5vh] border-[#8A1900]'></div>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{a * b}</div>
          </div> */}
        <h1 className='text-[#8A1900] text-[2.2vh] pl-[1vw]'>What fraction of the lock is yellow?</h1>
      </div>


      <div className='h-full min-w-full pr-[5vw] translate-y-[15vh] flex flex-col justify-center items-center'>
        <img src={Chest.src}
          className='absolute scale-[1.2] z-10 h-[52vh] w-auto'
          alt="chest"
        />
        <div className='flex flex-wrap content-start absolute -translate-y-[1.4vh] translate-x-[3.7vh] w-[17vh] h-[17.4vh] z-20'>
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
        <div className={`absolute flex justify-center items-center translate-x-[2vw] -translate-y-[24.2vh] gap-[0.5vw] z-10 transition-opacity duration-500 ${showCode ? 'opacity-100' : 'opacity-0'}`}>
          <NewInput
            value={decimal.before}
            onValueChange={(value) => setDecimal({ ...decimal, before: value })}
            correctValue={'0'}
            className={'w-[4vh] text-center border-[0.2vh] border-[#9c9b9b] text-[3vh] outline-none leading-none rounded-[0.6vw]'}
            placeholder='?'
            onCorrect={() => handleDecimalCorrect('before')}
            onIncorrect={(attempt) => handleDecimalIncorrect(attempt, 'before')}
          />
          <div className='border-[0.3vw] mt-[1.5vh] h-0 rounded-full border-white '></div>
          <NewInput
            value={decimal.after}
            onValueChange={(value) => setDecimal({ ...decimal, after: value })}
            correctValue={((10 / b) * n).toString()}
            className={'w-[4vh] text-center border-[0.2vh] border-[#9c9b9b] text-[3vh] outline-none leading-none rounded-[0.6vw]'}
            placeholder='?'
            onCorrect={() => handleDecimalCorrect('after')}
            onIncorrect={(attempt) => handleDecimalIncorrect(attempt, 'after')}
          />
        </div>
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>

        <div className={`absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-x-[22.5vh] text-[3.5vh] ${highlightFraction ? 'animate-[shake_1s_ease-in-out_infinite]' : ''}`}>
          <NewInput
            value={eq.num}
            onValueChange={(value) => {
              setEq({ ...eq, num: value });
              setHighlightFraction(false);
            }}
            className=' p-[0.45vh] outline-none bg-[#ffdc3e] shadow-[-0.15vw_0.15vw_0px_0px_#c98600] w-[5.5vh] text-center flex justify-center items-center rounded-[0.6vw] border border-black leading-none'
            correctValue={((10 / b) * n).toString()}
            placeholder='?'
            onCorrect={() => handleEqCorrect('numerator')}
            onIncorrect={(attempt) => handleEqIncorrect(attempt, 'numerator')}
          />
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <NewInput
            id='denominator'
            value={eq.den}
            onValueChange={(value) => {
              setEq({ ...eq, den: value });
              setHighlightFraction(false);
            }}
            className=' p-[0.45vh] outline-none bg-[#ffdc3e] shadow-[-0.15vw_0.15vw_0px_0px_#c98600] w-[5.5vh] text-center flex justify-center items-center rounded-[0.6vw] border border-black leading-none'
            correctValue={'10'}
            placeholder='?'
            onCorrect={() => handleEqCorrect('denominator')}
            onIncorrect={(attempt) => handleEqIncorrect(attempt, 'denominator')}
          />
        </div>
      </div>


      <style jsx>{`
        @keyframes shake {
          0% { transform: translate(22.5vh, 0vh) ; }
          25% { transform: translate(22.5vh, 1vh) ; }
          50% { transform: translate(22.5vh, 0vh) ; }
          75% { transform: translate(22.5vh, 1vh) ; }
          100% { transform: translate(22.5vh, 0vh) ; }
        }
      `}</style>
    </div>
  );
}