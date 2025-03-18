import { BaseProps } from "../../utils/types";
import { images } from "../../utils/image";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { goToStep } from "../../utils/helper";
import { useGameState, useNarrations } from "../../state-utils";
import MultiplyBox0 from "../../components/multiplybox0";
import { formatMessage } from "../../components/commonFunctions";
import { Lightbulb } from 'lucide-react';

interface Screen3Step0Props extends BaseProps {
  horizontalSliderValue: number;
  setHorizontalSliderValue: (value: number) => void;
  verticalSliderValue: number;
  setVerticalSliderValue: (value: number) => void;
}

export default function Screen3Step0({ sendAdminMessage, horizontalSliderValue, setHorizontalSliderValue, verticalSliderValue, setVerticalSliderValue }: Screen3Step0Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();
  const hasGameStartedRef = useRef(false);
  const number1 = gameStateRef.current.state3.number1;
  const number2 = gameStateRef.current.state3.number2;
  const [breakNumber2, setBreakNumber2] = useState(false);
  const [correctSplit, setCorrectSplit] = useState(false);
  const [lockPopup, setLockPopup] = useState(false);
  const [lockBounce, setLockBounce] = useState(false);
  const [correctHorizontalSplit, setCorrectHorizontalSplit] = useState(true);
  const [correctVerticalSplit, setCorrectVerticalSplit] = useState(true);
  const [tiloRulesPopup, setTiloRulesPopup] = useState(false);
  const [hintHighlight, setHintHighlight] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narrations.Screen2Step0Message1.send) {
        sendAdminMessage(narrations.Screen2Step0Message1.role, formatMessage(narrations.Screen2Step0Message1.content, { number1, number2 }));
      }
    }
  }, []);

  function onCorrect() {
    goToStep('third', setGameStateRef, 1);
  }



  return (
    <div className="realtive bg-[#B9F7FF] h-full overflow-hidden flex justify-center items-end">

      <Lightbulb className={`absolute bg-white w-[5vh] h-[5vh] text-[#007179] shadow-[0.2vh_0.2vh_0_0_#393f3f] p-[0.8vh] border-[0.25vh] border-[#003a43] hover:cursor-pointer hover:scale-110 transition-all hover:shadow-[0.5vh_0.5vh_0_0_#393f3f] rounded-full top-[3vh] right-[13vh] ${hintHighlight ? 'animate-[bounce_0.5s_ease-in-out_infinite]' : ''}`}
        onClick={() => {
          setTiloRulesPopup(true);
        }} />

      {tiloRulesPopup && <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]">
        <div className="z-50 flex flex-col items-center justify-center gap-[3vh] content-center px-[2vw] py-[3vh] bg-white border-[1.5vh] border-[#007179] rounded-[5vh]">
          <div className={`text-[2.5vh] bg-[#007179] text-white px-[3vh] py-[0.7vh] rounded-[2vh] transition-all duration-500`}>
            Tilo can multiply small numbers (1 to 9)
          </div>
          <div className={`text-[2.5vh] bg-[#007179] text-white px-[3vh] py-[0.7vh] rounded-[2vh] transition-all duration-500`}>
            Tilo can multiply a big number (10, 20, 30...) only if it ends in 0.
          </div>

          <div className={`flex gap-[2vh] my-[3vh] items-center justify-center transition-all duration-500`}>

            <div className="text-[3vh] text-[#07191a] py-[0.7vh] rounded-[2vh]">
              Some examples:
            </div>

            <div className={`px-[2vh] rounded-lg border-2 border-black shadow-[0.2vh_0.2vh_0_0_#7f7f7f] text-[2.5vh] bg-green-500 text-white`}>
              {2} x {7}
            </div>
            <div className={`px-[2vh] rounded-lg border-2 border-black shadow-[0.2vh_0.2vh_0_0_#7f7f7f] text-[2.5vh] bg-green-500 text-white`}>
              {4} x {8}
            </div>
            <div className={`px-[2vh] rounded-lg border-2 border-black shadow-[0.2vh_0.2vh_0_0_#7f7f7f] text-[2.5vh] bg-green-500 text-white`}>
              {20} x {6}
            </div>

          </div>
          <button className={` text-white text-[2.5vh] py-[1vh] px-[3vh] rounded-[6vh] bg-[#007179] shadow-[0.2vh_0.2vh_0_0_#393f3f] hover:shadow-[0.4vh_0.4vh_0_0_#393f3f] transition-all duration-200`}
            onClick={() => {
              setTiloRulesPopup(false);
            }}>
            {'CONTINUE >>'}
          </button>
        </div>
      </div>}




      {lockPopup && <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]">
        <div className="z-50 flex flex-col items-center justify-center gap-[1vh] content-center w-[65vh] px-[2vw] py-[2vh] bg-white border-[1.5vh] border-[#007179] rounded-[5vh]">
          <div className="text-[3vh]">
            Click on <span className="bg-[#f00004] text-[2.5vh] border-[0.7vh] border-[#a70003] px-[2vh] py-[0.7vh] mx-[1vh] mt-[4vh] text-white -translate-x-[4vh]">LOCK</span> when you want to
          </div>
          <div className="text-[3vh]">
            lock the slider..
          </div>

          <button className="bg-[#007179] text-white mt-[3vh] text-[2.5vh] py-[1vh] px-[3vh] rounded-[6vh] shadow-[0.2vh_0.2vh_0_0_#393f3f]"
            onClick={() => {
              setLockPopup(false)
              setLockBounce(true);
              setTimeout(() => {
                setLockBounce(false);
              }, 2000);
            }}>
            {'CONTINUE >>'}
          </button>
        </div>
      </div>}


      <div className="absolute -translate-y-[8vh] translate-x-[22vh] flex justify-center items-center z-30">
        <MultiplyBox0
          number1={number1}
          number2={number2}
          sendAdminMessage={sendAdminMessage}
          horizontalSliderValue={horizontalSliderValue}
          setHorizontalSliderValue={setHorizontalSliderValue}
          verticalSliderValue={verticalSliderValue}
          setVerticalSliderValue={setVerticalSliderValue}
          setBreakNumber2={setBreakNumber2}
          setCorrectSplit={setCorrectSplit}
          setLockPopup={setLockPopup}
          lockPopup={lockPopup}
          onCorrect={onCorrect}
          lockBounce={lockBounce}
          setCorrectHorizontalSplit={setCorrectHorizontalSplit}
          setCorrectVerticalSplit={setCorrectVerticalSplit}
          setHintHighlight={setHintHighlight}
        />
      </div>

      <div className={`absolute ml-[8vw] max-w-[12vw] text-[2.5vh] -translate-y-[20vw] left-0 bg-white p-[1vw] border-[0.1vw] border-black z-20 drop-shadow-lg`}>
        {!correctSplit ? <><div className={`transition-opacity duration-500 ${breakNumber2 ? 'opacity-0 hidden' : 'opacity-100'}`}>
          {correctHorizontalSplit ? `Split the number where multiplying gets easier for me!` : `${horizontalSliderValue > number1 - horizontalSliderValue ? horizontalSliderValue : number1 - horizontalSliderValue} doesn’t end in zero! I can only multiply single digits or numbers ending in zero.`}
        </div>
          <div className={`transition-opacity duration-500 ${breakNumber2 && !correctSplit ? 'opacity-100' : 'opacity-0 hidden'}`}>
            {correctVerticalSplit ? `Split the number where multiplying gets easier for me!` : `${verticalSliderValue > number2 - verticalSliderValue ? verticalSliderValue : number2 - verticalSliderValue} doesn’t end in zero! I can only multiply single digits or numbers ending in zero.`}
          </div></> : <div className={`transition-opacity duration-500 ${correctSplit ? 'opacity-100' : 'opacity-0'}`}>
          That's right!
        </div>}
      </div>

      <div style={{ backgroundImage: `url(${images.boxShadow})`, backgroundSize: '100% 100%', width: `${(number1 * 2.2) + ((number1 - 1) * 0.5)}vh`, height: `10vh` }} className={`absolute z-20 translate-x-[9vw]`}></div>

      <div className="absolute w-full h-[25vh] z-10"
        style={{ backgroundImage: `url(${images.grass})`, backgroundSize: '100% 100%' }}>
      </div>

      {!breakNumber2 ? <><div className={`absolute left-0 -translate-y-[8vh] w-[12vw] h-[13vw] z-30 transition-all duration-500 translate-x-[7vw] opacity-100`}
        style={{ backgroundImage: `url(${images.tiloSad})`, backgroundSize: '100% 100%' }}>
      </div>
        <div className="absolute left-0 translate-x-[8vw] -translate-y-[8vw] w-[10vw] h-[10vw] z-30"
          style={{ backgroundImage: `url(${images.lost})`, backgroundSize: '100% 100%' }}>
        </div></> :

        !correctSplit ? <><div className={`absolute left-0 -translate-y-[8vh] w-[12vw] h-[13vw] z-30 transition-all duration-500 translate-x-[7vw] opacity-100`}
          style={{ backgroundImage: `url(${images.tiloSad})`, backgroundSize: '100% 100%' }}>
        </div></> :
          <>
            <div className={`absolute left-0 -translate-y-[8vh] w-[12vw] h-[13vw] z-30 transition-all duration-500 translate-x-[7vw] opacity-100`}
              style={{ backgroundImage: `url(${images.tiloHappy})`, backgroundSize: '100% 100%' }}>
            </div>
            <div className="absolute left-0 translate-x-[8vw] -translate-y-[8vw] w-[10vw] h-[10vw] z-30"
              style={{ backgroundImage: `url(${images.happyGif})`, backgroundSize: '100% 100%' }}>
            </div>
          </>}

      <div className={`absolute left-0 w-[12vw] h-[9vh] z-20 transition-all duration-500 translate-x-[6vw] opacity-100 `}
        style={{ backgroundImage: `url(${images.tiloShadow})`, backgroundSize: '100% 100%' }}>
      </div>
    </div>
  )
}