import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import { TopNumber } from "../../components/topnumber";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage, goToStep } from "../../utils/helper";

export default function Screen4Step3({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      if (narrations.Screen4Step3Message1) {
        sendAdminMessage(narrations.Screen4Step3Message1.role, formatMessage(narrations.Screen4Step3Message1.content, { a: number1.toString()[0], b: number2 }));
      }
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    }
  }, []);

  const { number1, number2 } = gameStateRef.current.state4;
  const [value, setValue] = useState('');
  const [correctValue, setCorrectValue] = useState(false);
  const [actualCorrect, setActualCorrect] = useState(false);
  const [showCircle, setShowCircle] = useState(true);
  const [showAddition, setShowAddition] = useState(false);
  const InputPart = useRef<HTMLInputElement>(null);
  const flag = useRef(0);
  const carry = Math.floor((Number(number1.toString()[1]) * number2) / 10);

  function handleCorrect() {
    setShowCircle(false);
    setCorrectValue(true);
    if (narrations.Screen4Step3Message3) {
      sendAdminMessage(narrations.Screen4Step3Message3.role, formatMessage(narrations.Screen4Step3Message3.content, { a: carry }));
    }
    setTimeout(() => {
      setValue('');
      setShowAddition(true);
    }, 6000);
  }

  useEffect(() => {
    if (showAddition) {
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
      flag.current++;
      if (narrations.Screen4Step3Message4) {
        sendAdminMessage(narrations.Screen4Step3Message4.role, formatMessage(narrations.Screen4Step3Message4.content, { a: carry, b: (Number(number1.toString()[0]) * number2).toString(), c: (Number(number1.toString()[0]) * number2 + carry).toString() }));
      }
    }
  }, [showAddition]);


  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
      <div className="relative flex flex-col items-center justify-center gap-[2vh]">

        <span className={`absolute translate-y-[-6.5vh] translate-x-[3.3vh] text-[4vh] leading-none left-0 top-0 bg-[#ff8800] py-[0.5vh] text-white z-[20] w-[5vh] text-center transition-all duration-700 ${showAddition  ? 'opacity-0' : 'opacity-100'}`}>
          {carry}
        </span>
        
        <div className={`absolute bottom-0 left-0 flex justify-center items-center gap-[1vh] scale-[0.7] transition-all duration-700  ${showAddition ? 'opacity-100 translate-x-[-21vh]' : 'opacity-0 translate-x-[-15vh]'}`}>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] bg-[#ff8800] text-center text-white`}>{carry}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>+</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white text-[#5c9f00]`}>{(Number(number1.toString()[0]) * number2).toString()}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[5vh] text-center'>=</div>
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white opacity-30`}>{number1.toString()[1]}</div>

          {showCircle && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[35deg] translate-x-[4vh] -translate-y-[9vh] w-[15vh] h-[35vh]`} />

          }
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <NewInput
            value={value}
            onValueChange={(value) => {
              setValue(value)
            }}
            ref={InputPart}
            placeholder='?'
            className={`w-[7vh] ${correctValue ? actualCorrect ? 'bg-[#5c9f00] text-white' : 'bg-white text-[#5c9f00]' : actualCorrect ? 'bg-[#5c9f00] text-white' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none`}
            onCorrect={handleCorrect}
            correctValue={(Number(number1.toString()[0]) * number2).toString()}
            onIncorrect={(attempt, correct) => {
              setShowCircle(false);
              if (attempt !== ((Number(number1.toString()[0]) * number2 + carry)).toString()) {
                sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the tens place digit of ${number1} which is ${number1.toString()[0]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
              } else {
                setActualCorrect(true);
                if (flag.current == 0) {
                  if (narrations.Screen4Step3Message2) {
                    sendAdminMessage(narrations.Screen4Step3Message2.role, formatMessage(narrations.Screen4Step3Message2.content, { a: number1.toString()[0], b: number2, c: (Number(number1.toString()[0]) * number2).toString(), d: carry }));
                  }
                  setTimeout(() => {  
                    goToStep('fourth', setGameStateRef, 4);
                  }, 5000);
                } else {
                  setTimeout(() => {  
                    goToStep('fourth', setGameStateRef, 4);
                  }, 2000);
                }
              }
            }
            }
          />
          <div className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none opacity-30`}>
            {(((number1 % 10) * number2) % 10).toString()}
          </div>
        </div>
      </div>
    </div>
  )
}
