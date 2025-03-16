import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { formatMessage, goToScreen } from "../../utils/helper";
import SuccessAnimation from "@/components/artifacts/utils/success-animate";

export default function Screen5Step0({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      if (narrations.Screen5Step0Message1) {
        sendAdminMessage(narrations.Screen5Step0Message1.role, formatMessage(narrations.Screen5Step0Message1.content, { a: number1.toString()[1], b: number2 }));
      }
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    }
  }, []);

  const { number1, number2 } = gameStateRef.current.state5;
  const [carryTransition, setCarryTransition] = useState(false);
  const [showAddition, setShowAddition] = useState(false);
  const [correctValue, setCorrectValue] = useState(false);
  const [correctValue2, setCorrectValue2] = useState(false);
  const [correctCarry, setCorrectCarry] = useState(false);
  const [wrongCorrect, setWrongCorrect] = useState(false);
  const [wrongCorrect2, setWrongCorrect2] = useState(false);
  const [hintAnimation, setHintAnimation] = useState(false);
  const [showCircle, setShowCircle] = useState(false);
  const [showCircle2, setShowCircle2] = useState(false);
  const InputPart = useRef<HTMLInputElement>(null);
  const InputPart2 = useRef<HTMLInputElement>(null);
  const CarryPart = useRef<HTMLInputElement>(null);
  const readInput = useRef(false);
  const readCarry = useRef(false);
  const readInput2 = useRef(false);
  const wrongAttempts = useRef(0);
  const wrongCarryAttempts = useRef(0);
  const wrongAttempts2 = useRef(0);

  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebouncedValue(inputValue, 1000);
  const [carryValue, setCarryValue] = useState('');
  const debouncedCarryValue = useDebouncedValue(carryValue, 1000);
  const [showCarry, setShowCarry] = useState(false);
  const [inputValue2, setInputValue2] = useState('');
  const debouncedInputValue2 = useDebouncedValue(inputValue2, 1000);
  const [success, setSuccess] = useState(false);

  const [bouncing, setBouncing] = useState(false);

  const carry = Number((((number1 % 10) * number2) / 10).toString()[0]);


  // Hint Button
  function handlehint() {
    if (debouncedInputValue === ((number1 % 10) * number2).toString()) {
      setCarryTransition(true);
      setInputValue('');
      setTimeout(() => {
        setCarryTransition(false);
        setInputValue('');
      }, 1500);
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    } else if (debouncedInputValue != (((number1 % 10) * number2) % 10).toString()) {
      setShowCircle(true);
      setInputValue('');
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    } else if (correctCarry && debouncedInputValue2 === ((Number(number1.toString()[0]) * number2)).toString()) {
      setShowAddition(true);
      setInputValue2('');
      setTimeout(() => {
        InputPart2.current?.focus();
      }, 50);
    } else if (correctCarry && debouncedInputValue2 !== (Number(number1.toString()[0]) * number2 + carry).toString()) {
      setShowCircle2(true);
      setInputValue2('');
      setTimeout(() => {
        InputPart2.current?.focus();
      }, 50);
    }
  }

  // Ones Read Effect
  useEffect(() => {
    if (debouncedInputValue === '' && !readInput.current) {
      const timerInput = setTimeout(() => {
        if (debouncedInputValue === '') {
          readInput.current = true;
          if (narrations.Screen5Step0Message2) {
            sendAdminMessage(narrations.Screen5Step0Message2.role, narrations.Screen5Step0Message2.content);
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


  // Ones Value Change
  useEffect(() => {
    if (debouncedInputValue) {
      setShowCircle(false);
      readInput.current = true;
      if (debouncedInputValue === (((number1 % 10) * number2) % 10).toString()) {
        setShowCircle(false);
        setCorrectValue(true);
        setShowCarry(true);
        setTimeout(() => {
          CarryPart.current?.focus();
        }, 50);
      } else if (debouncedInputValue === (((number1 % 10) * number2)).toString()) {
        setBouncing(true);
        setTimeout(() => {
          setBouncing(false);
        }, 3000);
        if (narrations.Screen5Step0Message3) {
          sendAdminMessage(narrations.Screen5Step0Message3.role, narrations.Screen5Step0Message3.content);
        }
      } else {
        setWrongCorrect(true);
        setTimeout(() => {
          setWrongCorrect(false);
        }, 1500);
        wrongAttempts.current++;
        if (wrongAttempts.current === 2) {
          if (narrations.Screen5Step0Message4) {
            sendAdminMessage(narrations.Screen5Step0Message4.role, narrations.Screen5Step0Message4.content);
          }
          setHintAnimation(true);
          setTimeout(() => {
            setHintAnimation(false);
          }, 4000);
        } else {
          if (narrations.Screen5Step0Message5) {
            sendAdminMessage(narrations.Screen5Step0Message5.role, formatMessage(narrations.Screen5Step0Message5.content, {
              value: debouncedInputValue,
              num: number1,
              digit: number1.toString()[1],
              multiplier: number2
            }));
          }
        }
      }
    }
  }, [debouncedInputValue]);




  // Carry Value Change
  useEffect(() => {
    if (debouncedCarryValue) {
      readCarry.current = true;
      if (debouncedCarryValue === (((number1 % 10) * number2)).toString()[0]) {
        setCorrectCarry(true);
        setTimeout(() => {
          InputPart2.current?.focus();
        }, 50);
      } else {
        if (narrations.Screen5Step0Message6) {
          sendAdminMessage(narrations.Screen5Step0Message6.role, formatMessage(narrations.Screen5Step0Message6.content, {
            value: debouncedCarryValue,
            digit: number1.toString()[1],
            multiplier: number2
          }));
        }
      }
    }
  }, [debouncedCarryValue]);



  // Tens Read Effect
  useEffect(() => {
    if (debouncedInputValue2 === '' && !readInput2.current && correctCarry) {
      const timerInput2 = setTimeout(() => {
        if (debouncedInputValue2 === '') {
          readInput2.current = true;
          if (narrations.Screen5Step0Message2) {
            sendAdminMessage(narrations.Screen5Step0Message2.role, narrations.Screen5Step0Message2.content);
          }
          setHintAnimation(true);
          setTimeout(() => {
            setHintAnimation(false);
          }, 3000);
        }
      }, 10000);

      return () => clearTimeout(timerInput2);
    }
  }, [debouncedInputValue2, correctCarry]);


  // Tens Value Change
  useEffect(() => {
    if (debouncedInputValue2) {
      setShowCircle2(false);
      setShowAddition(false);
      readInput2.current = true;
      if (debouncedInputValue2 === (Number(number1.toString()[0]) * number2 + carry).toString()) {
        setCorrectValue2(true);
        if (narrations.Screen5Step0Message7) {
          sendAdminMessage(narrations.Screen5Step0Message7.role, formatMessage(narrations.Screen5Step0Message7.content, {
            num1: number1,
            num2: number2,
            result: number1 * number2
          }));
        }
        setTimeout(() => {
          goToScreen('sixth', setGameStateRef);
        }, 6500);

      } else if (debouncedInputValue2 === (Number(number1.toString()[0]) * number2).toString()) {
        setWrongCorrect2(true);
        setTimeout(() => {
          setWrongCorrect2(false);
        }, 1500);
        if (narrations.Screen5Step0Message8) {
          sendAdminMessage(narrations.Screen5Step0Message8.role, narrations.Screen5Step0Message8.content, () => {
            setWrongCorrect2(false);
          });
        }
      } else {
        wrongAttempts2.current++;
        if (wrongAttempts2.current === 2) {
          if (narrations.Screen5Step0Message4) {
            sendAdminMessage(narrations.Screen5Step0Message4.role, narrations.Screen5Step0Message4.content);
          }
          setHintAnimation(true);
        } else {
          if (narrations.Screen5Step0Message9) {
            sendAdminMessage(narrations.Screen5Step0Message9.role, formatMessage(narrations.Screen5Step0Message9.content, {
              value: debouncedInputValue2,
              digit: number1.toString()[0],
              multiplier: number2
            }));
          }
        }
      }
    }
  }, [debouncedInputValue2]);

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
    0% { transform: translate(15vh, 22vh) rotate(0deg); }
    10% { transform: translate(13vh, 18vh) rotate(5deg); }
    20% { transform: translate(11vh, 14vh) rotate(10deg); }
    30% { transform: translate(9vh, 10vh) rotate(15deg); }
    40% { transform: translate(7vh, 6vh) rotate(20deg); }
    50% { transform: translate(6vh, 2vh) rotate(15deg); }
    60% { transform: translate(5vh, -0.5vh) rotate(10deg); }
    70% { transform: translate(4.5vh, -2.5vh) rotate(8deg); }
    80% { transform: translate(4vh, -4vh) rotate(5deg); }
    90% { transform: translate(3.6vh, -5.5vh) rotate(2deg); }
    100% { transform: translate(3.3vh, -6.5vh) rotate(0deg);}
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

        <div className={`absolute top-0 left-0 bg-[#00ccff] p-[1.2vh] shadow-[0.1vh_0.1vh_0_0_#005d74] rounded-full hover:cursor-pointer hover:shadow-[0.3vh_0.3vh_0_0_#005d74] hover:scale-110 transition-all duration-200 ${hintAnimation ? 'animate-[shake_4s_ease-in-out_infinite]' : ''} translate-x-[35vh]`}
          onClick={handlehint}>
          <div className="text-[4vh] border-[0.2vh] rounded-full border-white leading-none w-[4.5vh] h-[4.5vh] flex justify-center items-center text-white text-center bg-[#009bc1]">?</div>
        </div>

        {carryTransition && <span
          className='absolute translate-y-[-6.5vh] translate-x-[3.3vh] text-[4vh] leading-none left-0 top-0 bg-[#ff8800] py-[0.5vh] text-white z-[20] w-[5vh] text-center'
          style={{
            animation: 'up 1s ease-out 1',
          }}
        >{(Number(number1.toString()[1]) * number2).toString()[0]}</span>}

        <div className={`absolute bottom-0 left-0 flex justify-center items-center gap-[1vh] scale-[0.7] transition-all duration-700  ${showAddition ? 'opacity-100 translate-x-[-21vh]' : 'opacity-0 translate-x-[-15vh]'}`}>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] bg-[#5c9f00] text-center text-white`}>{carry}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>+</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-[#ff8800] text-white`}>{(Number(number1.toString()[0]) * number2).toString()}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>=</div>
        </div>

        <input
          type="text"
          placeholder="?"
          className={`absolute translate-y-[-6.5vh] translate-x-[3.3vh] text-[4vh] leading-none left-0 top-0 py-[0.5vh] text-white outline-none placeholder:text-white z-[10] w-[5vh] text-center transition-all duration-700 ${showCarry ? 'opacity-100' : 'opacity-30'} ${correctCarry ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'}  `}
          value={carryValue}
          onChange={(e) => setCarryValue(e.target.value)}
          disabled={!showCarry || correctCarry}
          ref={CarryPart}
        />

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>

          {showCircle && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 translate-x-[7vh] -translate-y-[8vh] w-[15vh] h-[35vh]`} />}
          {showCircle2 && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[35deg] translate-x-[4vh] -translate-y-[9vh] w-[15vh] h-[35vh]`} />}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          {!correctValue2 ?
            <><input
              type="text"
              ref={InputPart2}
              placeholder='?'
              className={`w-[7vh] ${correctValue2 ? 'bg-[#5c9f00]' : wrongCorrect2 ? 'bg-[#ff0000]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none ${correctCarry ? 'opacity-100' : 'opacity-30'}`}
              value={inputValue2}
              onChange={(e) => setInputValue2(e.target.value)}
              disabled={!correctCarry || correctValue2}
            />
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
                >{Number(number1.toString()[1]) * number2}</span>
              </div>}</> :
            <div className={`w-[15vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none px-[2vh] flex justify-between items-center`}>
              {Array.from(String(number1 * number2)).map((digit, index) => (
                <span key={index} className="inline-block">
                  {digit}
                </span>
              ))}
            </div>
          }
        </div>
      </div>
      {success && <SuccessAnimation />}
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
