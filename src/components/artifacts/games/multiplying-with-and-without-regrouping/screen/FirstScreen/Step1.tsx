import { BaseProps } from "../../utils/types";
import { useGameState } from "../../state-utils";
import { images } from "../../utils/image";
import { TopNumber } from "../../components/topnumber";
import circle from "../../components/circle.png";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";

export default function Screen1Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const {number1, number2} = gameStateRef.current.state1;
  const [showCircle, setShowCircle] = useState(false);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      // sendAdminMessage('agent', `${number1} × ${number2} can be broken into (${Math.floor(number1 / 10) * 10} + ${number1 % 10}) × (${Math.floor(number2 / 10) * 10} + ${number2 % 10}). Can you complete the partial products?`);
    }
  }, []);

  return (
    <div className="realtive h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

      <div className="flex flex-col items-center justify-center gap-[2vh]">
        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number1.toString()[0]}</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number1.toString()[1]}</div>
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <NewInput
            value={value1}
            onValueChange={(value1) => {
              setValue1(value1)
            }}
            placeholder='?'
            className='w-[7vh] bg-[#ff8800] text-white placeholder:text-white text-center'
          />
          <NewInput
            value={value2}
            onValueChange={(value2) => {
              setValue2(value2)
            }}
            placeholder='?'
            className='w-[7vh] bg-[#ff8800] text-white placeholder:text-white'
          />
        </div>

        
        
      </div>

    </div>
  )
}
