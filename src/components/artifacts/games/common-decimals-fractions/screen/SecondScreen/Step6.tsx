import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { NewInput } from '@/components/ui/newinput';
import { formatMessage, goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import DialogBox2 from '../../components/dialogbox2';
import DialogBox1 from '../../components/dialogbox1';
import { sounds } from '../../utils/sound';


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


  function handleDecimalCorrect(type: string) {
    if ((type === 'before' && decimal.after === ((10 / b) * n).toString()) || (type === 'after' && decimal.before === '0')) {
      sounds.correct();
      if (narration.Screen1Step6Message5.send) {
        sendAdminMessage(narration.Screen1Step6Message5.role, narration.Screen1Step6Message5.content);
      }
      setTimeout(() => {
        goToStep('second', setGameStateRef, 7);
      }, 4500)
    } else {
      handleDecimalIncorrect(type);
    }
  }

  function handleDecimalIncorrect(type: string) {
    if ((type === 'before' && decimal.after.length > 0) || (type === 'after' && decimal.before.length > 0)) {
      sounds.incorrect();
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
      sounds.correct();
      if (narration.Screen1Step6Message3.send) {
        sendAdminMessage(narration.Screen1Step6Message3.role, narration.Screen1Step6Message3.content);
      }
      setHighlightDecimal(true);
    } else if (eq.num.length > 0 && eq.den.length > 0) {
      sounds.incorrect();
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
      sounds.incorrect();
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


  const [showDialog, setShowDialog] = useState({
    part1: false,
    part2: false,
  });
  const numerator = gameStateRef.current.state1.key.numerator;
  const denominator = a * b;

  const inputClassName = 'px-[ p-[1vh] w-[5.5vh] text-center text-[3.5vh] leading-none bg-[#ffdc3e] text-center border border-black rounded-md outline-none shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]';
  const decimalClassName = 'w-[4vh] h-auto py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  return (
    <div className="mx-auto h-full overflow-hidden" style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

<div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }} className='hover:cursor-pointer hover:scale-[1.1] transition-all duration-300 absolute right-[3vh] select-none top-[3vh] text-[4vh] w-[7vh] h-[6.5vh] pb-[0.7vh] flex justify-center items-center text-[#8A1900]'
        onClick={() => setShowDialog({ ...showDialog, part1: true })}>
        ?
      </div>

      {showDialog.part1 && <div className='inset-0 absolute z-40'>
        <DialogBox1
          cross={true}
          numerator={numerator}
          denominator={denominator}
          sendAdminMessage={sendAdminMessage}
          available={showDialog.part1}
          onCross={() => { setShowDialog({ part1: false, part2: false }) }}
          onNext={() => { setShowDialog({ part1: false, part2: true }) }} />
      </div>}

      {showDialog.part2 && <div className='inset-0 absolute z-40'>
        <DialogBox2
          cross={true}
          numerator={numerator}
          denominator={denominator}
          sendAdminMessage={sendAdminMessage}
          onBack={() => { setShowDialog({ part1: true, part2: false }) }}
          available={showDialog.part2}
          onCross={() => { setShowDialog({ part1: false, part2: false }) }}
          startfuntion={() => { setShowDialog({ part1: false, part2: false }) }} />
      </div>}

      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
        className='w-[40vh] h-[13vh] scale-[1.2] flex justify-center items-center gap-[1vh] pb-[2vh] absolute left-1/2 transform -translate-x-1/2 translate-y-[10vh]'>

        <h1 className='text-[#8A1900] text-[2.4vh] pl-[1vw]'>{showCode ? 'Now, what is decimal code?' : 'What fraction of the lock is yellow?'}</h1>
      </div>


      <div className='h-full min-w-full pr-[5vw] translate-y-[15vh] flex flex-col justify-center items-center'>
        <img src={images.chestKey}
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
                src={images.yellowKeyBar}
                alt="numerator"
              />
            )
          ))}
        </div>
        <div className={`absolute flex justify-center items-center translate-x-[2vw] -translate-y-[24.2vh] gap-[0.5vw] z-10 transition-opacity duration-500 ${highlightDecimal ? 'animate-[bounce_1s_ease-in-out_infinite]' : ''} ${showCode ? 'opacity-100' : 'opacity-0'}`}>
          <NewInput
            value={decimal.before}
            onValueChange={(value) => {
              setDecimal({ ...decimal, before: value });
              setHighlightDecimal(false);
            }}
            correctValue={'0'}
            className={'w-[4vh] text-center border-[0.2vh] border-[#9c9b9b] text-[3vh] outline-none leading-none rounded-[0.6vw]'}
            placeholder='?'
            onCorrect={() => handleDecimalCorrect('before')}
            onIncorrect={() => handleDecimalIncorrect('before')}
          />
          <div className='border-[0.3vw] mt-[1.5vh] h-0 rounded-full border-white '></div>
          <NewInput
            value={decimal.after}
            onValueChange={(value) => {
              setDecimal({ ...decimal, after: value });
              setHighlightDecimal(false);
            }}
            correctValue={((10 / b) * n).toString()}
            className={'w-[4vh] text-center border-[0.2vh] border-[#9c9b9b] text-[3vh] outline-none leading-none rounded-[0.6vw]'}
            placeholder='?'
            onCorrect={() => handleDecimalCorrect('after')}
            onIncorrect={() => handleDecimalIncorrect('after')}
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
          75% { transform: translate(22.5vh, -1vh) ; }
          100% { transform: translate(22.5vh, 0vh) ; }
        }

        @keyframes bounce {
          0% { transform: translate(2vw, -24.2vh) ; }
          25% { transform: translate(2vw, -23.7vh) ; }
          50% { transform: translate(2vw, -24.2vh) ; }
          75% { transform: translate(2vw, -24.7vh) ; }
          100% { transform: translate(2vw, -24.2vh) ; }
        }
      `}</style>
    </div>
  );
}