import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { formatMessage, goToStep } from "../../utils/helper";

export default function Screen6Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    }
  }, []);

  const { number1, number2 } = gameStateRef.current.state6;
  const [carryTransition, setCarryTransition] = useState(false);
  const [showAddition, setShowAddition] = useState(false);

  const [correctValue, setCorrectValue] = useState(false);
  
  const [correctCarry, setCorrectCarry] = useState(false);
  const [wrongCorrect, setWrongCorrect] = useState(false);
  const [hintAnimation, setHintAnimation] = useState(false);
  const [showCircle, setShowCircle] = useState(false);

  const InputPart = useRef<HTMLInputElement>(null);
  const InputPart2 = useRef<HTMLInputElement>(null);
  const CarryPart = useRef<HTMLInputElement>(null);
  const readInput = useRef(false);
  const readCarry = useRef(false);
  const wrongAttempts = useRef(0);

  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebouncedValue(inputValue, 1000);
  const [carryValue, setCarryValue] = useState('');
  const debouncedCarryValue = useDebouncedValue(carryValue, 1000);
  const [showCarry, setShowCarry] = useState(false);

  const prevcarry = Number((((number1 % 10) * number2)).toString()[0]);
  const tensDigit = Number(number1.toString()[1]);
  const carry = Number((tensDigit * number2 + prevcarry).toString()[0]);

  const [bouncing, setBouncing] = useState(false);


  // Hint Button
  function handlehint() {
    if(debouncedInputValue === (tensDigit * number2 + prevcarry).toString()) {
      setCarryTransition(true);
      setInputValue('');
      setTimeout(() => {
        setCarryTransition(false);
      }, 1500);
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    } else if(debouncedInputValue === (tensDigit * number2).toString()) {
      setShowAddition(true);
      setInputValue('');
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    } else if(!correctValue) {
      setShowCircle(true);
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
      setInputValue('');
    }
  }

  // Tens Read Effect
  useEffect(() => {
    if (debouncedInputValue === '' && !readInput.current) {
      const timerInput = setTimeout(() => {
        if (debouncedInputValue === '') {
          readInput.current = true;
          if (narrations.Screen6Step0Message2) {
            sendAdminMessage(narrations.Screen6Step0Message2.role, narrations.Screen6Step0Message2.content);
          }
          setHintAnimation(true);
          setTimeout(() => {
            setHintAnimation(false);
          }, 3000);
        }
      }, 10000);
      
      return () => clearTimeout(timerInput);
    }
  }, [debouncedInputValue]);


  // Tens Value Change
  useEffect(() => {
    if (debouncedInputValue) {
      readInput.current = true;
      setShowAddition(false);
      setShowCircle(false);
      if(debouncedInputValue === (tensDigit * number2 + prevcarry).toString()) {
        setBouncing(true);
        setTimeout(() => {
          setBouncing(false);
        }, 3500);
        if (narrations.Screen6Step1Message1) {
          sendAdminMessage(narrations.Screen6Step1Message1.role, narrations.Screen6Step1Message1.content);
        }
      } else if(debouncedInputValue === (tensDigit * number2).toString()) { 
        setWrongCorrect(true);
        setTimeout(() => {
          setWrongCorrect(false);
        }, 1500);
        if (narrations.Screen6Step1Message2) {
          sendAdminMessage(narrations.Screen6Step1Message2.role, narrations.Screen6Step1Message2.content);
        }
      } else if(debouncedInputValue === ((tensDigit * number2 + prevcarry) % 10).toString()) {
        setCorrectValue(true);
        setShowCarry(true);
        setTimeout(() => {
          CarryPart.current?.focus();
        }, 50);
      } else {
        wrongAttempts.current++;
        setWrongCorrect(true);
        setTimeout(() => {
          setWrongCorrect(false);
        }, 1500);
        if(wrongAttempts.current === 2) {
          if (narrations.Screen6Step1Message3) {
            sendAdminMessage(narrations.Screen6Step1Message3.role, narrations.Screen6Step1Message3.content);
          }
          setHintAnimation(true);
          setTimeout(() => {
            setHintAnimation(false);
          }, 4000);
        } else {
          if (narrations.Screen6Step1Message4) {
            sendAdminMessage(narrations.Screen6Step1Message4.role, formatMessage(narrations.Screen6Step1Message4.content, { 
              value: debouncedInputValue,
              digit: tensDigit,
              multiplier: number2
            }));
          }
        }
      }
    }
  }, [debouncedInputValue]);




  
  // Carry Value Change
  useEffect(() => {
    if(debouncedCarryValue) {
      readCarry.current = true;
      if(debouncedCarryValue === (carry).toString()[0]) {
        setCorrectCarry(true);
        
        setTimeout(() => {
          goToStep('sixth', setGameStateRef, 2);
        }, 500);
      } else {
        if (narrations.Screen6Step0Message5) {
          sendAdminMessage(narrations.Screen6Step0Message5.role, formatMessage(narrations.Screen6Step0Message5.content, {
            value: debouncedCarryValue,
            digit: tensDigit,
            multiplier: number2
          }));
        }
      }
    }
  }, [debouncedCarryValue]);


  const shakeKeyframes = `
    @keyframes shake {
      0% { transform: translate(35vh, 0); }
      20% { transform: translate(34.8vh, 0.2vh); }
      40% { transform: translate(34.8vh, -0.2vh); }
      60% { transform: translate(34.85vh, -0.15vh); }
      80% { transform: translate(34.9vh, 0.1vh); }
      100% { transform: translate(35vh, 0); }
    }
  `;

  const upKeyframes = `
  @keyframes up {
    0% { transform: translate(12vh, 22vh) rotate(0deg); }
    10% { transform: translate(11.8vh, 21.5vh) rotate(2deg); }
    20% { transform: translate(11.5vh, 20.5vh) rotate(5deg); }
    30% { transform: translate(11vh, 19.5vh) rotate(8deg); }
    40% { transform: translate(10.5vh, 17.5vh) rotate(10deg); }
    50% { transform: translate(9.5vh, 13.5vh) rotate(15deg); }
    60% { transform: translate(8.5vh, 9.5vh) rotate(20deg); }
    70% { transform: translate(7.5vh, 5.5vh) rotate(15deg); }
    80% { transform: translate(6.5vh, 1.5vh) rotate(10deg); }
    90% { transform: translate(5vh, -2.5vh) rotate(5deg); }
    100% { transform: translate(4.5vh, -6.5vh) rotate(0deg);}
  }
`;

const bounceKeyframes = `
@keyframes bouncing {
  0% { transform: translate(0, 0); }
  10% { transform: translate(1vh, -0.8vh) rotate(5deg); }
  20% { transform: translate(-1vh, 0.8vh) rotate(-5deg); }
  30% { transform: translate(1vh, 0.8vh) rotate(5deg); }
  40% { transform: translate(-1vh, -0.8vh) rotate(-5deg); }
  50% { transform: translate(0.8vh, 1vh) rotate(3deg); }
  60% { transform: translate(-0.8vh, -1vh) rotate(-3deg); }
  70% { transform: translate(0.5vh, -1vh) rotate(2deg); }
  80% { transform: translate(-0.5vh, 1vh) rotate(-2deg); }
  90% { transform: translate(0.3vh, -0.3vh) rotate(1deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}
`;


  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

      <style jsx global>{`
        ${shakeKeyframes}
        ${upKeyframes}
        ${bounceKeyframes}
      `}</style>

      <div className="relative flex flex-col items-center justify-center gap-[2vh]">

        <div className={`absolute top-0 left-0 bg-[#00ccff] p-[1.2vh] shadow-[0.1vh_0.1vh_0_0_#005d74] rounded-full hover:cursor-pointer hover:shadow-[0.3vh_0.3vh_0_0_#005d74] hover:scale-110 transition-all duration-200 ${hintAnimation ? 'animate-[shake_2s_ease-in-out_infinite]' : ''} translate-x-[35vh]`}
          onClick={handlehint}>
          <div className="text-[4vh] border-[0.2vh] rounded-full border-white leading-none w-[4.5vh] h-[4.5vh] flex justify-center items-center text-white text-center bg-[#009bc1]">?</div>
        </div>

        <div className={`absolute z-10 bottom-0 left-0 flex justify-center items-center gap-[1vh] scale-[0.7] transition-all duration-700  ${showAddition ? 'opacity-100 translate-x-[-12vh]' : 'opacity-0 translate-x-[-15vh]'}`}>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] bg-[#5c9f00] text-center text-white`}>{prevcarry}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>+</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-[#ff8800] text-white`}>{(Number(number1.toString()[1]) * number2).toString()}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>=</div>
        </div>

        {carryTransition && <span
          className='absolute translate-y-[-6.5vh] translate-x-[4.5vh] text-[4vh] leading-none left-0 top-0 bg-[#ff8800] py-[0.5vh] text-white z-[20] w-[5vh] text-center'
          style={{
            animation: 'up 1s ease-out 1',
          }}
        >{carry}</span>}
        
        <div className={`absolute translate-y-[-6.5vh] translate-x-[12.3vh] text-[4vh] leading-none left-0 top-0 py-[0.5vh] text-white outline-none placeholder:text-white z-[10] w-[5vh] text-center transition-all duration-700 bg-[#5c9f00]`}>
          {prevcarry}
        </div>  

        <input
          type="text"
          placeholder="?"
          className={`absolute translate-y-[-6.5vh] translate-x-[4.5vh]  text-[4vh] leading-none left-0 top-0 py-[0.5vh] text-white outline-none placeholder:text-white z-[10] w-[5vh] text-center transition-all duration-700 ${showCarry ? 'opacity-100' : 'opacity-30'} ${correctCarry ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'}  `}
          value={carryValue}
          onChange={(e) => setCarryValue(e.target.value)}
          disabled={!showCarry}
          ref={CarryPart}
        />


        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[2]}</div>
          

          {showCircle && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[35deg] translate-x-[12.5vh] -translate-y-[9vh] w-[15vh] h-[35vh]`} />}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white opacity-0'>{number2}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[30vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div
            className={`w-[7vh] bg-[#ff8800] py-[0.7vh] text-white text-center text-[6vh] leading-none ${showAddition ? 'opacity-0' : 'opacity-30'}`}>
            {'?'}
          </div>
          {!bouncing ? <input
            type="text"
            ref={InputPart}
            placeholder='?'
            className={`w-[7vh] ${correctValue ? 'bg-[#5c9f00]' : wrongCorrect ? 'bg-[#ff0000]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none`}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={showCarry}
          /> : <div className="h-[7.4vh] w-[7vh] bg-[#ff0000] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center flex justify-center items-center text-[6vh] leading-none overflow-hidden relative">
            <span
              className='text-[4vh]'
              style={{
                position: 'absolute',
                animation: 'bouncing 3.5s ease-in-out 1',
                transformOrigin: 'center',
                display: 'inline-block',
                padding: '0 0.5vh',
              }}
            >{tensDigit * number2 + prevcarry}</span>
          </div>}
          <div
            className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none`}>
            {(number1 % 10 * number2)%10}
          </div>

        </div>
      </div>
    </div>
  )
}


function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
