import { BaseProps } from "../../utils/types";
import { images } from "../../utils/image";
import { useGameState, useNarrations } from "../../state-utils";
import { goToStep } from "../../utils/helper";
import { Intro } from "../../components/intro";
import { useState } from "react";
import { TopNumber } from "../../components/topnumber";

export default function Screen1Step0({sendAdminMessage}: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();
  const {number1, number2} = gameStateRef.current.state1;
  const [next, setNext] = useState(false);

  function onNext() {
    setNext(true);
    if(narrations.Screen1Step0Message1.send) {
      sendAdminMessage(narrations.Screen1Step0Message1.role, narrations.Screen1Step0Message1.content);
    } 
  }
  
  return (
    <div className="realtive h-full flex justify-center items-center"
    style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
      {!next ? <Intro number1={number1} number2={number2} onNext={onNext} /> : <TopNumber number1={number1} number2={number2} sendAdminMessage={sendAdminMessage} goToStep={() => goToStep('first', setGameStateRef, 1)} />}
    </div>
  )
}