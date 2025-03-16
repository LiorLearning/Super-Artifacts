import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import circle from "../../components/circle.gif";
import hintbutton from "../../components/hintbutton.png";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage, goToScreen } from "../../utils/helper";

export default function SecondScreen({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const { number1, number2 } = gameStateRef.current.state2;
  const [showCircle, setShowCircle] = useState({
    part1: false,
    part2: false
  });
  const [hintActive, setHintActive] = useState(false);
  const [hideInput1, setHideInput1] = useState(false);
  const [hideInput2, setHideInput2] = useState(false);
  const [hideNumber1, setHideNumber1] = useState({
    part1: false,
    part2: false
  });
  const [correctValue, setCorrectValue] = useState({
    part1: false,
    part2: false
  });
  const InputPart1 = useRef<HTMLInputElement>(null);
  const InputPart2 = useRef<HTMLInputElement>(null);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narrations.Screen2Step0Message1.send) {
        sendAdminMessage(narrations.Screen2Step0Message1.role, narrations.Screen2Step0Message1.content);
      }
      setHideInput1(true);
      setTimeout(() => {
        if (InputPart2.current) {
          InputPart2.current.focus();
        }
      }, 10);
    }
  }, []);

  function handleCorrectPart2() {
    setCorrectValue({
      part1: false,
      part2: true
    });
    if (InputPart1.current) {
      InputPart1.current.focus();
    }
    setHideInput1(false);
    if (hintActive) {
      setHideInput2(true);
      setShowCircle({
        part1: false,
        part2: false
      });
      if (narrations.Screen1Step1Message3.send) {
        sendAdminMessage(narrations.Screen1Step1Message3.role, formatMessage(narrations.Screen1Step1Message3.content, { a: number1.toString()[0], b: number2 }));
      }
      setTimeout(() => {
        setHideNumber1({
          part1: true,
          part2: true
        });
        setHideNumber1({
          part1: false,
          part2: true
        });
        setShowCircle({
          part1: true,
          part2: false
        });
      }, 1000)
    }
  }

  function handleCorrectPart1() {
    setCorrectValue({
      part1: true,
      part2: true
    });
    setShowCircle({
      part1: false,
      part2: false
    });
    setHideInput1(false);
    setHideInput2(false);
    setHideNumber1({
      part1: false,
      part2: false
    });
    if (narrations.Screen1Step1Message4.send) {
      sendAdminMessage(narrations.Screen1Step1Message4.role, formatMessage(narrations.Screen1Step1Message4.content, { a: number1, b: number2, c: number1 * number2 }));
    }
    setTimeout(() => {
      goToScreen('third', setGameStateRef);
    }, 6000);
  }

  function handleHint() {
    setValue1('');
    setValue2('');
    setCorrectValue({
      part1: false,
      part2: false
    });
    setHintActive(true);
    setHideInput1(true);
    setHideInput2(false);
    setHideNumber1({
      part1: true,
      part2: false,
    });
    setShowCircle({
      part1: false,
      part2: true
    });
    if (narrations.Screen1Step1Message2.send) {
      sendAdminMessage(narrations.Screen1Step1Message2.role, formatMessage(narrations.Screen1Step1Message2.content, { a: number1.toString()[1], b: number2 }));
    }
  }

  useEffect(() => {
    if (!hideInput1) {
      InputPart1.current?.focus();
    }
  }, [hideInput1])

  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>


      <div className="relative flex flex-col items-center justify-center gap-[2vh]">

        <div className="absolute top-0 left-0 translate-x-[30vh] bg-[#00ccff]  p-[1.2vh] shadow-[0.1vh_0.1vh_0_0_#005d74] rounded-full hover:cursor-pointer hover:scale-110 transition-all duration-200"
          onClick={handleHint}>
            <div className="text-[4vh] border-[0.2vh] rounded-full border-white leading-none w-[4.5vh] h-[4.5vh] flex justify-center items-center text-white text-center bg-[#009bc1]">?</div>
          </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white ${hideNumber1.part1 ? 'opacity-50' : 'opacity-100'}`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white ${hideNumber1.part2 ? 'opacity-50' : 'opacity-100'}`}>{number1.toString()[1]}</div>

          <img src={circle.src} alt="circle" className={`absolute top-0 left-0 -rotate-[35deg] translate-x-[4vh] -translate-y-[9vh] w-[15vh] h-[35vh] ${showCircle.part1 ? 'opacity-100' : 'opacity-0'}`} />
          <img src={circle.src} alt="circle" className={`absolute top-0 left-0 translate-x-[7vh] -translate-y-[8vh] w-[15vh] h-[35vh] ${showCircle.part2 ? 'opacity-100' : 'opacity-0'}`} />
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          {!(correctValue.part1 && correctValue.part2) ? <><NewInput
            value={value1}
            onValueChange={(value1) => {
              setValue1(value1)
            }}
            ref={InputPart1}
            placeholder='?'
            className={`w-[7vh] ${correctValue.part1 ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none ${hideInput1 ? 'opacity-50' : 'opacity-100'}`}
            onCorrect={handleCorrectPart1}
            correctValue={(Math.floor(number1 / 10) * number2).toString()}
            disabled={hideInput1}
            onIncorrect={(attempt, correct) => {
              sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the tens place digit of ${number1} which is ${number1.toString()[0]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
            }}
          />
          <NewInput
            value={value2}
            onValueChange={(value2) => {
              setValue2(value2)
            }}
            ref={InputPart2}
            placeholder='?'
            className={`w-[7vh] ${correctValue.part2 ? 'bg-[#5c9f00]' : 'bg-[#ff8800]'} py-[0.7vh] outline-none text-white placeholder:text-white text-center z-[10] text-[6vh] leading-none ${hideInput2 ? 'opacity-50' : 'opacity-100'}`}
            onCorrect={handleCorrectPart2}
            correctValue={((number1 % 10) * number2).toString()}
            onIncorrect={(attempt, correct) => {
              sendAdminMessage('admin', `User has answerd incorrectly (that is ${attempt}) for multiplying the ones place digit of ${number1} which is ${number1.toString()[1]} with ${number2}, correct the user mistake soratically without telling the correct answer`);
            }}
          />
          </> :
          <div className={`w-[15vh] bg-[#5c9f00] py-[0.7vh] text-white text-center z-[10] text-[6vh] leading-none px-[2vh] flex justify-between items-center`}>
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
