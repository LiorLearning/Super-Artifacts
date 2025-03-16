import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { formatMessage, goToScreen, goToStep } from "../../utils/helper";
import SuccessAnimation from "@/components/artifacts/utils/success-animate";

export default function Screen6Step2({ sendAdminMessage }: BaseProps) {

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

  const [showAddition, setShowAddition] = useState(false);

  const [correctValue, setCorrectValue] = useState(false);


  const [wrongCorrect, setWrongCorrect] = useState(false);
  const [hintAnimation, setHintAnimation] = useState(false);
  const [showCircle, setShowCircle] = useState(false);

  const InputPart = useRef<HTMLInputElement>(null);
  const readInput = useRef(false);

  const wrongAttempts = useRef(0);

  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebouncedValue(inputValue, 1000);
  const [success, setSuccess] = useState(false);

  const tensDigit = Number(number1.toString()[1]);
  const carry1 = Number((((number1 % 10) * number2)).toString()[0]);
  const carry2 = Number((Number((tensDigit * number2) + carry1).toString()[0]));
  const hundredsDigit = Number(number1.toString()[0]);

  const [playAgainPopup, setPlayAgainPopup] = useState(false);

  // Hint Button
  function handlehint() {
    if (correctValue) {
      return;
    }
    if (debouncedInputValue === (hundredsDigit * number2).toString()) {
      setShowAddition(true);
      setInputValue('');
    } else if (debouncedInputValue === '') {
      setShowCircle(true);
    } else {
      setInputValue('');
      setShowCircle(true);
    }
    setTimeout(() => {
      InputPart.current?.focus();
    }, 500);
  }

  // Hundreds Read Effect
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


  // Hundreds Value Change
  useEffect(() => {
    if (debouncedInputValue) {
      readInput.current = true;
      setShowAddition(false);
      setShowCircle(false);
      if (debouncedInputValue === (hundredsDigit * number2).toString()) {
        setWrongCorrect(true);
        setTimeout(() => {
          setWrongCorrect(false);
        }, 1500);
        if (narrations.Screen6Step2Message1) {
          sendAdminMessage(narrations.Screen6Step2Message1.role, narrations.Screen6Step2Message1.content);
        }
      } else if (debouncedInputValue === ((hundredsDigit * number2) + carry2).toString()) {
        setCorrectValue(true);
        setSuccess(true);
        if (narrations.Screen6Step2Message4) {
          sendAdminMessage(narrations.Screen6Step2Message4.role, formatMessage(narrations.Screen6Step2Message4.content, {
            a: number1,
            b: number2,
            c: number1 * number2
          }));
        }
        setTimeout(() => {
          setPlayAgainPopup(true);
        }, 8000);
      } else {

        wrongAttempts.current++;
        setWrongCorrect(true);
        setTimeout(() => {
          setWrongCorrect(false);
        }, 1500);
        if (wrongAttempts.current === 2) {
          if (narrations.Screen6Step2Message2) {
            sendAdminMessage(narrations.Screen6Step2Message2.role, narrations.Screen6Step2Message2.content);
          }
          setHintAnimation(true);
          setTimeout(() => {
            setHintAnimation(false);
          }, 4000);
        } else {
          if (narrations.Screen6Step2Message3) {
            sendAdminMessage(narrations.Screen6Step2Message3.role, formatMessage(narrations.Screen6Step2Message3.content, {
              value: debouncedInputValue,
              digit: hundredsDigit,
              multiplier: number2
            }));
          }
        }
      }

    }
  }, [debouncedInputValue]);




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


function generateRandomNumber() {
  const n2Array = [2, 3, 4, 5, 6, 7, 8, 9];
  const n2 = n2Array[Math.floor(Math.random() * n2Array.length)];

  let validDigits = [];

  for (let i = Math.ceil(10/n2); i <= 9; i++) {
    validDigits.push(i);
  }

  const digit1 = validDigits[Math.floor(Math.random() * validDigits.length)];
  const digit2 = validDigits[Math.floor(Math.random() * validDigits.length)];
  const digit3 = validDigits[Math.floor(Math.random() * validDigits.length)];

  const n1 = 100 * digit1 + 10 * digit2 + digit3;

  return { n1, n2 };
}

function playAgain() {

  const { n1, n2 } = generateRandomNumber();

  setGameStateRef((prevState) => ({
    ...prevState,
    state6: {
      step: 0,
      number1: n1,
      number2: n2,
    }
  }));

  goToStep('sixth', setGameStateRef, 0);
} 


  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

      <style jsx global>{`
        ${shakeKeyframes}
        ${upKeyframes}
      `}</style>

      {playAgainPopup && <div className="fixed inset-0 bg-black/50 z-50 flex flex-col gap-[2vh] items-center justify-center ml-[25.2%] w-[74.5%]">
        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => playAgain()}>
          {'PLAY AGAIN <<'}
        </button>
        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => {setPlayAgainPopup(false); }}>
          {'DONE 👍'}
        </button>
      </div>}

      <div className="relative flex flex-col items-center justify-center gap-[2vh]">

        <div className={`absolute top-0 left-0 bg-[#00ccff] p-[1.2vh] shadow-[0.1vh_0.1vh_0_0_#005d74] rounded-full hover:cursor-pointer hover:shadow-[0.3vh_0.3vh_0_0_#005d74] hover:scale-110 transition-all duration-200 ${hintAnimation ? 'animate-[shake_2s_ease-in-out_infinite]' : ''} translate-x-[35vh]`}
          onClick={handlehint}>
          <div className="text-[4vh] border-[0.2vh] rounded-full border-white leading-none w-[4.5vh] h-[4.5vh] flex justify-center items-center text-white text-center bg-[#009bc1]">?</div>
        </div>

        <div className={`absolute z-10 bottom-0 left-0 flex justify-center items-center gap-[1vh] scale-[0.7] transition-all duration-700  ${showAddition ? 'opacity-100 translate-x-[-20vh]' : 'opacity-0 translate-x-[-19vh]'}`}>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] bg-[#5c9f00] text-center text-white`}>{carry2}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>+</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-[#ff8800] text-white`}>{(Number(number1.toString()[0]) * number2).toString()}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>=</div>
        </div>

        <div className={`absolute translate-y-[-6.5vh] translate-x-[4.5vh] text-[4vh] leading-none left-0 top-0 py-[0.5vh] text-white outline-none placeholder:text-white z-[10] w-[5vh] text-center bg-[#5c9f00]`}>
          {carry2}
        </div>

        <div className={`absolute translate-y-[-6.5vh] translate-x-[12.3vh] text-[4vh] leading-none left-0 top-0 py-[0.5vh] text-white outline-none placeholder:text-white z-[10] w-[5vh] text-center bg-[#5c9f00]`}>
          {carry1}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[2]}</div>


          {showCircle && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[58deg] translate-x-[8vh] -translate-y-[16.5vh] w-[16vh] h-[50vh]`} />}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white opacity-0'>{number2}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[30vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          {!success ? <>
            <input
              type="text"
              ref={InputPart}
              placeholder='?'
              className={`w-[7vh] ${correctValue ? 'bg-[#5c9f00]' : wrongCorrect ? 'bg-[#ff0000]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={correctValue}
            />
            <div
              className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] text-white text-center text-[6vh] leading-none`}>
              {(number1 * number2).toString().charAt((number1 * number2).toString().length - 2)}
            </div>
            <div
              className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none`}>
              {(number1 * number2).toString().charAt((number1 * number2).toString().length - 1)}
            </div></> :
            <div className={`w-[23vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none px-[2vh] flex justify-between items-center`}>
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
