import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import { TopNumber } from "../../components/topnumber";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage, goToStep } from "../../utils/helper";

export default function Screen4Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);

  useEffect(() => {
    if(!hasStarted.current) {
      hasStarted.current = true;
      if(narrations.Screen4Step1Message1) {
        sendAdminMessage(narrations.Screen4Step1Message1.role, formatMessage(narrations.Screen4Step1Message1.content, {a: number1.toString()[1], b: number2}));
      }
      setTimeout(() => {
        InputPart.current?.focus();
      }, 50);
    }
  }, []);
 
  const {number1, number2} = gameStateRef.current.state4;
  const [value, setValue] = useState('');
  const [correctValue, setCorrectValue] = useState(false);
  const [actualCorrect, setActualCorrect] = useState(false);
  const [showCircle, setShowCircle] = useState(true);
  const InputPart = useRef<HTMLInputElement>(null);

  function handleCorrect() {
    setShowCircle(false);
    setCorrectValue(true);
    setTimeout(() => {
      goToStep('fourth', setGameStateRef, 2);
    }, 2000);
  }

  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
        <div className="relative flex flex-col items-center justify-center gap-[2vh]">
        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white opacity-30`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>

          { showCircle && <img src={circle.src} alt="circle" className={`absolute top-0 left-0 translate-x-[7vh] -translate-y-[8vh] w-[15vh] h-[35vh]`} />}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <NewInput
            value={''}
            onValueChange={() => {}}
            placeholder='?'
            className={`w-[7vh] bg-[#ff8800] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none opacity-30`}
            disabled={true}
          />
          <NewInput
            value={value}
            onValueChange={(value) => {
              setValue(value)
            }}
            ref={InputPart}
            placeholder='?'
            className={`w-[7vh] ${correctValue ? 'bg-[#ff0000]' : actualCorrect ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none`}
            onCorrect={handleCorrect}
            correctValue={((number1 % 10) * number2).toString()}
            onIncorrect={(attempt, correct) => {
              setShowCircle(false);
              if(attempt !== (((number1 % 10) * number2)%10).toString()) {
                sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the ones place digit of ${number1} which is ${number1.toString()[1]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
              } else {
                setActualCorrect(true);
                if(narrations.Screen4Step1Message2) {
                  sendAdminMessage(narrations.Screen4Step1Message2.role, formatMessage(narrations.Screen4Step1Message2.content, {a: number1.toString()[1], b: number2, c: ((number1 % 10) * number2).toString(), d: ((number1 % 10) * number2)%10, e: Math.floor(((number1 % 10) * number2) / 10).toString()}));
                }
                setTimeout(() => {
                  goToStep('fourth', setGameStateRef, 3);
                }, 9000);
              }}
            }
          />
        </div>
      </div>
    </div>
  )
}
