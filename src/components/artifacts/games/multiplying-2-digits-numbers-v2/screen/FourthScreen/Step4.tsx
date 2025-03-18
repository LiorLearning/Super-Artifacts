import { BaseProps } from "../../utils/types";
import { images } from "../../utils/image";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { goToScreen, goToStep } from "../../utils/helper";
import { useGameState } from "../../state-utils";
import { narrations } from "../../narrations";
import { formatMessage } from "../../components/commonFunctions";
import MultiplyBox4 from "../../components/multiplybox4";
import { NewInput } from "@/components/ui/newinput";
import { sounds } from "../../utils/sound";

interface Screen4Step4Props extends BaseProps {
  horizontalSliderValue: number;
  setHorizontalSliderValue: (value: number) => void;
  verticalSliderValue: number;
  setVerticalSliderValue: (value: number) => void;
}

export default function Screen4Step4({ sendAdminMessage, horizontalSliderValue, setHorizontalSliderValue, verticalSliderValue, setVerticalSliderValue }: Screen4Step4Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const hasGameStartedRef = useRef(false);
  const number1 = gameStateRef.current.state4.number1;
  const number2 = gameStateRef.current.state4.number2;
  const [isGreen, setIsGreen] = useState(false);
  const [isOrange, setIsOrange] = useState(false);
  const [isYellow, setIsYellow] = useState(false);
  const [isBlue, setIsBlue] = useState(false);

  const [tiloHappy, setTiloHappy] = useState(false);
  const [correctSum, setCorrectSum] = useState(false);
  const [sumPopup, setSumPopup] = useState(false);
  const [sumValue, setSumValue] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [sumBounce, setSumBounce] = useState(true);
  const [showPopUp, setShowPopUp] = useState(false);


  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
    }
  }, []);


  function generateNumbers() {
    let n2;
    do {
      n2 = Math.floor(Math.random() * (19 - 11 + 1)) + 11;
    } while (n2 === 20);
    let minNumber1 = n2 + 1;
    let n1;
    do {
      n1 = Math.floor(Math.random() * (25 - minNumber1 + 1)) + minNumber1;
    } while (n1 === 20);
    return { n1, n2 };
  }

  const { n1, n2 } = generateNumbers();

  function onCorrect() {
    if (narrations.Screen2Step4Message2.send) {
      sendAdminMessage(narrations.Screen2Step4Message2.role, formatMessage(narrations.Screen2Step4Message2.content, { number1, number2, answer: number1 * number2 }));
    }
    
    setTimeout(() => {
      setSumPopup(false);
      setShowAnswer(true);
    }, 3000);

    setTimeout(() => {
      setShowPopUp(true);
    }, 6000);
  }

  function playAgain() {
    setShowPopUp(false);
    setGameStateRef((prevState) => ({
      ...prevState,
      state4: {
        step: 0,
        number1: n1,
        number2: n2,
      }
    }));
    setHorizontalSliderValue(0);
    setVerticalSliderValue(0);
    goToScreen('fourth', setGameStateRef);
  }


  return (
    <div className="realtive bg-[#B9F7FF] h-full overflow-hidden flex justify-center items-end">

      {sumPopup && <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]">
        <div className="z-50 flex flex-col items-center justify-center content-center  px-[7vw] py-[2vh] bg-white border-[1.5vh] border-[#007179] rounded-[5vh]">
          <div className='flex flex-col items-center justify-center'>
            <div style={{ backgroundImage: `url(${isBlue ? images.greeninput : isYellow ? images.orangeinput : isOrange ? images.yellowinput : isGreen ? images.blueinput : images.grayinput})`, backgroundSize: '100% 100%' }} className={`opacity-100 w-[10vh] h-[8vh] m-0 flex items-center justify-center mr-[1vh]`}>
              <div className='text-[3vh] leading-none text-[#003a43] bg-white/0 placeholder:text-[#003a43] mt-[0.5vh] ml-[1.3vh] w-[8.5vh] outline-none text-center'>
                {((number1 % 10) * (number2 % 10)).toString()}
              </div>
            </div>
          </div>

          <div className='flex flex-col items-center justify-center'>
            <div style={{ backgroundImage: `url(${isBlue ? images.yellowinput : isYellow ? images.blueinput : isOrange ? images.greeninput : isGreen ? images.orangeinput : images.grayinput})`, backgroundSize: '100% 100%' }} className={`opacity-100 w-[10vh] h-[8vh] m-0 flex items-center justify-center mr-[1vh]`}>
              <div className='text-[3vh] leading-none text-[#003a43] bg-white/0 placeholder:text-[#003a43] mt-[0.5vh] ml-[1.3vh] w-[8.5vh] outline-none text-center'>
                {((number1 - (number1 % 10)) * (number2 % 10)).toString()}
              </div>
            </div>
          </div>

          <div className='flex flex-col items-center justify-center'>
            <div style={{ backgroundImage: `url(${isBlue ? images.orangeinput : isYellow ? images.greeninput : isOrange ? images.blueinput : isGreen ? images.yellowinput : images.grayinput})`, backgroundSize: '100% 100%' }} className={`opacity-100 w-[10vh] h-[8vh] m-0 flex items-center justify-center mr-[1vh]`}>
              <div className='text-[3vh] leading-none text-[#003a43] bg-white/0 placeholder:text-[#003a43] mt-[0.5vh] ml-[1.3vh] w-[8.5vh] outline-none text-center'>
                {((number2 - (number2 % 10)) * (number1 % 10)).toString()}
              </div>
            </div>
          </div>

          <div className='flex items-center justify-center pr-[2vh]'>
            <div className='text-[4vh] leading-none text-[#003a43]'>+</div>
            <div style={{ backgroundImage: `url(${isGreen ? images.greeninput : isYellow ? images.yellowinput : isOrange ? images.orangeinput : isBlue ? images.blueinput : images.grayinput})`, backgroundSize: '100% 100%' }} className={`w-[10vh] h-[8vh] m-0 flex items-center justify-center mr-[1vh]`}>
              <div className='text-[3vh] leading-none text-[#003a43] bg-white/0 placeholder:text-[#003a43] mt-[0.5vh] ml-[1.3vh] w-[8.5vh] outline-none text-center'>
                {(number2 - (number2 % 10)) * (number1 - (number1 % 10))}
              </div>
            </div>
          </div>

          <div className='w-[15vh] my-[1vh] border-b-[0.3vh] border-[#003a43]'></div>

          <div style={{ backgroundImage: `url(${images.grayinput})`, backgroundSize: '100% 100%' }} className={`w-[12vh] h-[8vh] mr-[1.5vh] flex items-center justify-center ${sumBounce ? 'animate-bounce' : ''}`}>
            <input
              type="text"
              value={sumValue}
              onChange={(e) => { setSumValue(e.target.value); setSumBounce(false)}}
              className='text-[3vh] leading-none text-[#003a43] bg-white/0 placeholder:text-[#003a43] ml-[1.5vh] w-[7vh] mt-[0.25vh] outline-none text-center'
              placeholder='?'
            />
          </div>

          <button className={` text-white mt-[3vh] text-[2.5vh] py-[1vh] px-[5vh] rounded-[6vh] bg-[#007179] shadow-[0.2vh_0.2vh_0_0_#393f3f] hover:shadow-[0.4vh_0.4vh_0_0_#393f3f] transition-all duration-200`}
            onClick={() => {
              const correctAnswer = (number1 * number2).toString();
              if (sumValue === correctAnswer) {
                sounds.right();
                setCorrectSum(true);
                onCorrect();
              } else {
                sounds.wronginput();
                sendAdminMessage('admin', `User has entered ${sumValue} which is wrong for ${number1} x ${number2}, the answer is ${correctAnswer}, the question is ${number1} x ${number2} partial product, diagnose socratically with respect to user's current game state`);
              }
            }}>
            {'SUBMIT'}
          </button>
        </div>

      </div>}

      {showPopUp && <div className="fixed inset-0 bg-black/50 z-50 flex flex-col gap-[2vh] items-center justify-center ml-[25.2%] w-[74.5%]">
        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => playAgain()}>
          {'PLAY AGAIN <<'}
        </button>

        <button className="bg-[#007179] mt-[3vh] border-[2vh] border-white text-white text-[4vh] py-[1vh] px-[7vh] rounded-[8vw] hover:scale-105 hover:bg-[#246468] transition-all duration-300"
          onClick={() => { setShowPopUp(false); goToScreen('fifth', setGameStateRef); }}>
          {'NEXT LEVEL >>'}
        </button>
      </div>}

      <div className="absolute -translate-y-[8vh] translate-x-[17vh] flex justify-center items-center z-30">
        <MultiplyBox4
          number1={number1}
          number2={number2}
          sendAdminMessage={sendAdminMessage}
          horizontalSliderValue={horizontalSliderValue}
          setHorizontalSliderValue={setHorizontalSliderValue}
          verticalSliderValue={verticalSliderValue}
          tiloHappy={tiloHappy}
          setTiloHappy={setTiloHappy}
          setVerticalSliderValue={setVerticalSliderValue}
          setCorrectSum={setCorrectSum}
          onCorrect={onCorrect}
          isBlue={isBlue}
          isYellow={isYellow}
          isOrange={isOrange}
          isGreen={isGreen}
          setIsBlue={setIsBlue}
          setIsYellow={setIsYellow}
          setIsOrange={setIsOrange}
          setIsGreen={setIsGreen}
          setSumPopup={setSumPopup}
          showAnswer={showAnswer}
          setShowAnswer={setShowAnswer}
        />
      </div>

      <div className={`absolute ml-[8vw] max-w-[12vw] text-[2.5vh] -translate-y-[20vw] left-0 bg-white p-[1vw] border-[0.1vw] border-black z-20 drop-shadow-lg`}>
        <div className={`transition-opacity duration-500`}>
          {correctSum ? 'That\'s correct!' : tiloHappy ? 'Let\'s add the partial products now' : 'Let\'s fill in the partial products now'}
        </div>
      </div>

      <div style={{ backgroundImage: `url(${images.boxShadow})`, backgroundSize: '100% 100%', width: `${(number1 * 2.2) + ((number1 - 1) * 0.5)}vh`, height: `10vh` }} className={`absolute z-20 translate-x-[7vw]`}></div>


      <div className="absolute w-full h-[25vh] z-10"
        style={{ backgroundImage: `url(${images.grass})`, backgroundSize: '100% 100%' }}>
      </div>

      <div className={`absolute left-0 -translate-y-[8vh] w-[12vw] h-[13vw] z-30 transition-all duration-500 translate-x-[7vw] opacity-100`}
        style={{ backgroundImage: `url(${tiloHappy ? images.tiloHappy : images.tilo})`, backgroundSize: '100% 100%' }}>
      </div>

      {correctSum && <div className="absolute left-0 translate-x-[8vw] -translate-y-[8vw] w-[10vw] h-[10vw] z-30"
        style={{ backgroundImage: `url(${images.happyGif})`, backgroundSize: '100% 100%' }}>
      </div>}

      <div className={`absolute left-0 w-[12vw] h-[9vh] z-20 transition-all duration-500 translate-x-[6vw] opacity-100 `}
        style={{ backgroundImage: `url(${images.tiloShadow})`, backgroundSize: '100% 100%' }}>
      </div>
    </div>
  )
}