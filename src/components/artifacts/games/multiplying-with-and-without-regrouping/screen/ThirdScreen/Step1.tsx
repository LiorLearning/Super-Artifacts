import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage, goToScreen, goToStep } from "../../utils/helper";

export default function Screen3Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const { number1, number2 } = gameStateRef.current.state3;
  const [showCircle, setShowCircle] = useState({
    part1: false,
    part2: false,
    part3: false
  });
  const [hideInput, setHideInput] = useState({
    part1: true,
    part2: true,
    part3: true
  });
  const [correctValue, setCorrectValue] = useState({
    part1: false,
    part2: false,
    part3: false
  });
  const InputPart1 = useRef<HTMLInputElement>(null);
  const InputPart2 = useRef<HTMLInputElement>(null);
  const InputPart3 = useRef<HTMLInputElement>(null);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');

  const [playAgainPopup, setPlayAgainPopup] = useState(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narrations.Screen3Step1Message1.send) {
        sendAdminMessage(narrations.Screen3Step1Message1.role, formatMessage(narrations.Screen3Step1Message1.content, { a: number1.toString()[2], b: number2 }));
      }
      setHideInput(prev => ({
        ...prev,
        part3: false
      }));
      setShowCircle(prev => ({
        ...prev,
        part3: true
      }));
      setTimeout(() => {
        if (InputPart3.current) {
          InputPart3.current.focus();
        }
      }, 100);
    }
  }, []);



  function handleCorrectPart1() {
    setCorrectValue(prev => ({
      ...prev,
      part1: true
    }));
    setHideInput(prev => ({
      ...prev,
      part1: false
    }));
    if (narrations.Screen3Step1Message4.send) {
      sendAdminMessage(narrations.Screen3Step1Message4.role, formatMessage(narrations.Screen3Step1Message4.content, { a: number1, b: number2, c: number1 * number2 }));
    }
    setShowCircle({
      part1: false,
      part2: false,
      part3: false
    });
    setTimeout(() => {
      setPlayAgainPopup(true);
    }, 7000);
  }

  function handleCorrectPart2() {
    setCorrectValue(prev => ({
      ...prev,
      part2: true
    }));
    setHideInput(prev => ({
      ...prev,
      part1: false
    }));
    setTimeout(() => {
      InputPart1.current?.focus();
    }, 100);
    if (narrations.Screen3Step1Message3.send) {
      sendAdminMessage(narrations.Screen3Step1Message3.role, formatMessage(narrations.Screen3Step1Message3.content, { a: number1.toString()[0], b: number2 }));
    }
    setShowCircle(prev => ({
      ...prev,
      part1: true,
      part2: false
    }));
    setTimeout(() => {
      InputPart1.current?.focus();
    }, 50);
  }

  function handleCorrectPart3() {
    setCorrectValue(prev => ({
      ...prev,
      part3: true
    }));
    setHideInput(prev => ({
      ...prev,
      part2: false
    }));
    setTimeout(() => {
      InputPart2.current?.focus();
    }, 100);
    if (narrations.Screen3Step1Message2.send) {
      sendAdminMessage(narrations.Screen3Step1Message2.role, formatMessage(narrations.Screen3Step1Message2.content, { a: number1.toString()[1], b: number2 }));
    }
    setShowCircle(prev => ({
      ...prev,
      part2: true,
      part3: false
    }));
    setTimeout(() => {
      InputPart2.current?.focus();
    }, 50);
  }

  function generateRandomNumber() {

    const n2Array = [1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 6, 7, 8, 9]
    const n2 = n2Array[Math.floor(Math.random() * n2Array.length)];

    // Create arrays of valid digits based on n2 (digits that won't cause regrouping)
    const validDigits = Array.from({ length: Math.floor(9 / n2) }, (_, i) => i + 1);

    console.log('Number 2', n2);
    console.log('Valid Digits', validDigits); 
    
    // Select random digits from the valid options
    const digit1 = validDigits[Math.floor(Math.random() * validDigits.length)];
    const digit2 = validDigits[Math.floor(Math.random() * validDigits.length)];
    const digit3 = validDigits[Math.floor(Math.random() * validDigits.length)];

    const n1 = digit1 * 100 + digit2 * 10 + digit3;
    
    return { n1, n2 };
  }


  function playAgain() {

    const { n1, n2 } = generateRandomNumber();

    setPlayAgainPopup(false);
    setValue1('');
    setValue2('');
    setValue3('');
    setCorrectValue({
      part1: false,
      part2: false,
      part3: false
    });
    setHideInput({
      part1: true,
      part2: true,
      part3: false
    });
    setGameStateRef((prevState) => ({
      ...prevState,
      state3: {
        step: 0,
        number1: n1,
        number2: n2,
      }
    }));
    setTimeout(() => {
      InputPart3.current?.focus();
    }, 100);
    goToStep('third', setGameStateRef, 0);
  } 

  return (
    <div className="h-full flex justify-center items-center select-none"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

      {playAgainPopup && <div className="fixed inset-0 bg-black/50 z-50 flex flex-col gap-[2vh] items-center justify-center ml-[25.2%] w-[74.5%]">
        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => playAgain()}>
          {'PLAY AGAIN <<'}
        </button>

        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => { goToScreen('fourth', setGameStateRef); }}>
          {'NEXT LEVEL >>'}
        </button>
      </div>}

      <div className="relative flex flex-col items-center justify-center gap-[2vh]">
        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[2]}</div>

          <div className="select-none absolute top-0 left-0 translate-x-[35vh] bg-[#00ccff] p-[1.2vh] shadow-[0.1vh_0.1vh_0_0_#005d74] rounded-full hover:cursor-default transition-all duration-200">
            <div className="text-[4vh] border-[0.2vh] rounded-full border-white leading-none w-[4.5vh] h-[4.5vh] flex justify-center items-center text-white text-center bg-[#009bc1]">?</div>
          </div>

          <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[58deg] translate-x-[5vh] -translate-y-[16.5vh] w-[16vh] h-[50vh] ${showCircle.part1 ? 'opacity-100' : 'opacity-0'}`} />
          <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[35deg] translate-x-[9vh] -translate-y-[9vh] w-[15vh] h-[35vh] ${showCircle.part2 ? 'opacity-100' : 'opacity-0'}`} />
          <img src={circle.src} alt="circle" className={`absolute top-0 left-0 translate-x-[12.7vh] -translate-y-[8vh] w-[15vh] h-[34vh] ${showCircle.part3 ? 'opacity-100' : 'opacity-0'}`} />
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center opacity-0'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          {!(correctValue.part1 && correctValue.part2 && correctValue.part3) ? <><NewInput
            value={value1}
            onValueChange={(value1) => {
              setValue1(value1)
            }}
            ref={InputPart1}
            placeholder='?'
            className={`w-[7vh] ${correctValue.part1 ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none ${hideInput.part1 ? 'opacity-50' : 'opacity-100'}`}
            onCorrect={handleCorrectPart1}
            correctValue={(Number(number1.toString()[0]) * number2).toString()}
            disabled={hideInput.part1}
            onIncorrect={(attempt, correct) => {
              sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the hundreds place of ${number1} which is ${number1.toString()[0]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
            }}
          />
          <NewInput
            value={value2}
            onValueChange={(value2) => {
              setValue2(value2)
            }}
            ref={InputPart2}
            placeholder='?'
            className={`w-[7vh] ${correctValue.part2 ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none ${hideInput.part2 ? 'opacity-50' : 'opacity-100'}`}
            onCorrect={handleCorrectPart2}
            correctValue={(Number(number1.toString()[1]) * number2).toString()}
            disabled={hideInput.part2}
            onIncorrect={(attempt, correct) => {
              sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the tens place of ${number1} which is ${number1.toString()[1]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
            }}
          />
          <NewInput
            value={value3}
            onValueChange={(value3) => {
              setValue3(value3)
            }}
            ref={InputPart3}
            placeholder='?'
            className={`w-[7vh] ${correctValue.part3 ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none ${hideInput.part3 ? 'opacity-50' : 'opacity-100'}`}
            onCorrect={handleCorrectPart3}
            correctValue={(Number(number1.toString()[2]) * number2).toString()}
            disabled={hideInput.part3}
            onIncorrect={(attempt, correct) => {
              sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the ones place of ${number1} which is ${number1.toString()[2]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
            }}
          />
          </> :
          <div className={`w-[23vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none px-[2vh] flex justify-between items-center`}>
            {Array.from(String(number1 * number2)).map((digit, index) => (
              <span key={index} className="inline-block">
                {digit}
              </span>
            ))}
          </div>}
        </div>
      </div>
    </div>
  )
}
