import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import { useEffect, useRef } from "react";
import { formatMessage, goToScreen } from "../../utils/helper";
import SuccessAnimation from "@/components/artifacts/utils/success-animate";

export default function Screen4Step4({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      if (narrations.Screen4Step4Message1) {
        sendAdminMessage(narrations.Screen4Step4Message1.role, formatMessage(narrations.Screen4Step4Message1.content, { a: number1, b: number2, c: number1 * number2 }));
      }
      setTimeout(() => {
        // goToScreen('fifth', setGameStateRef);
      }, 7500);
    }
  }, []);

  const { number1, number2 } = gameStateRef.current.state4;

  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
      <div className="relative flex flex-col items-center justify-center gap-[2vh]">
        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none`}>
            {(number1 * number2).toString()[0]}
          </div>
          <div className={`w-[7vh] bg-[#5c9f00] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none`}>
            {(number1 * number2).toString()[1]}
          </div>
        </div>
      </div>
      <SuccessAnimation/>
    </div>
  )
}
