import { BaseProps } from "../../utils/types";
import { images } from "../../utils/image";
import { useGameState } from "../../state-utils";
import { goToStep } from "../../utils/helper";
import { Intro } from "../../components/intro";

export default function Screen1Step0({sendAdminMessage}: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const {number1, number2} = gameStateRef.current.state1;

  function onNext() {
    goToStep('first', setGameStateRef, 1);
  }
  
  return (
    <div className="realtive h-full flex justify-center items-center"
    style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
      <Intro number1={number1} number2={number2} onNext={onNext} />
    </div>
  )
}