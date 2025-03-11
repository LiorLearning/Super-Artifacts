import { BaseProps } from "../../utils/types";
import { images } from "../../utils/image";
import { useGameState, useNarrations } from "../../state-utils";
import { goToStep } from "../../utils/helper";
import { Intro } from "../../components/intro";
import { useEffect, useRef, useState } from "react";
import { TopNumber } from "../../components/topnumber";

export default function Screen4Step0({sendAdminMessage}: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();
  const {number1, number2} = gameStateRef.current.state4;
  const [next, setNext] = useState(false);

  const hasSentMessage1 = useRef(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narrations.Screen4Step0Message1.send) {
        sendAdminMessage(narrations.Screen4Step0Message1.role, narrations.Screen4Step0Message1.content);
      }
    }
  }, []);

  function onNext() {
    setNext(true);
  }
  
  return (
    <div className="realtive h-full flex justify-center items-center"
    style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
      {!next ? <Intro number1={number1} number2={number2} onNext={onNext} /> : <TopNumber number1={number1} number2={number2} sendAdminMessage={sendAdminMessage} goToStep={() => goToStep('fourth', setGameStateRef, 1)} />}
    </div>
  )
}