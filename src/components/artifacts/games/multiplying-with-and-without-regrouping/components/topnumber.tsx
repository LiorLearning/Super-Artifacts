import React, { useState } from 'react';
import { useNarrations, useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep } from '../utils/helper';

interface TopNumberProps extends BaseProps {
  number1: number;
  number2: number;
  goToStep: () => void;
}

export function TopNumber({ number1, number2, sendAdminMessage, goToStep }: TopNumberProps) {

  const narrations = useNarrations();
  const { gameStateRef, setGameStateRef } = useGameState();
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [isDisabledNumber1, setIsDisabledNumber1] = useState(false);
  const [isDisabledNumber2, setIsDisabledNumber2] = useState(false);

  function onNumberClick(number: number) {
    setSelectedNumber(number);
    if(number === number1) {
      setIsDisabledNumber1(true);
      if(narrations.Screen1Step0Message2.send) {
        sendAdminMessage(narrations.Screen1Step0Message2.role, narrations.Screen1Step0Message2.content);
      } 
      setTimeout(() => {
        goToStep();
      }, 6000);
    } else if(number === number2) {
      setIsDisabledNumber2(true);
      if(narrations.Screen1Step0Message3.send) {
        sendAdminMessage(narrations.Screen1Step0Message3.role, narrations.Screen1Step0Message3.content);
     }
      setTimeout(() => {
        setSelectedNumber(null);
      }, 1000)
    } 
  } 


  return (
    <div className="flex flex-col items-center justify-center gap-[3vh]">
        <div className="flex items-center justify-center text-[7vh] leading-none">
          <div className="bg-white text-center w-[8.5vh] py-[1.5vh] shadow-2xl">{number1}</div>
          <div className="w-[7vh] text-center">x</div>
          <div className="bg-white text-center w-[8.5vh] py-[1.5vh] shadow-2xl">{number2}</div>
        </div>

        <div className="text-[4vh] leading-none">Which number goes on top?</div>

        <button className="flex items-center justify-center gap-[2vh] group bg-[#55742c]/50 py-[1vh] px-[3vh] rounded-[5vh] shadow-[-0.5vh_0.5vh_0_0_#55742c] hover:shadow-[-1vh_1vh_0_0_#55742c] hover:scale-[1.05] transition-all duration-200"
          onClick={() => onNumberClick(number1)}
          disabled={isDisabledNumber1}>
          <div className={`border-[0.6vh] border-[#55742c] rounded-full ${selectedNumber === number1 ? 'bg-[#5c9f00]' : 'bg-white'} transition-all duration-200 group-hover:bg-[#5c9f00] w-[3vh] h-[3vh]`}></div>
          <div className="bg-white text-center leading-none mx-[2vh] w-[7vh] text-[5vh]">{number1}</div>
        </button>  

        <button className="flex items-center justify-center gap-[2vh] group bg-[#55742c]/50 py-[1vh] px-[3vh] rounded-[5vh] shadow-[-0.5vh_0.5vh_0_0_#55742c] hover:shadow-[-1vh_1vh_0_0_#55742c] hover:scale-[1.05] transition-all duration-200"
          onClick={() => onNumberClick(number2)}
          disabled={isDisabledNumber2 || isDisabledNumber1}>
          <div className={`border-[0.6vh] border-[#55742c] rounded-full ${selectedNumber === number2 ? 'bg-[#5c9f00]' : 'bg-white'} transition-all duration-200 group-hover:bg-[#5c9f00] w-[3vh] h-[3vh]`}></div>
          <div className="bg-white text-center leading-none mx-[2vh] w-[7vh] text-[5vh]">{number2}</div>
        </button>
      </div>  
  )
}


