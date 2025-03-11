import { useGameState } from "../state-utils";

interface IntroProps {
  number1: number;
  number2: number;
  onNext?: () => void;
}


export function Intro({ number1, number2, onNext }: IntroProps) {

  const {gameStateRef} = useGameState();
  return (
    <div className={`flex flex-col items-center justify-center gap-[4vh]`}>
      <div className="flex items-center justify-center text-[7vh] leading-none">
        <div className="bg-white text-center w-[8.5vh] py-[1.5vh]">{number1}</div>
        <div className="w-[7vh] text-center">x</div>
        <div className="bg-white text-center w-[8.5vh] py-[1.5vh]">{number2}</div>
      </div>

      <button className={`px-[4vh] py-[1vh] rounded-[2vh] leading-none text-[4.5vh] bg-[#5c9f00] text-white shadow-[-0.5vh_0.5vh_0_0_#55742c] hover:shadow-[-1vh_1vh_0_0_#55742c] hover:scale-[1.05] transition-all duration-200`} onClick={onNext}>
        {'Start >>'}
      </button>
    </div>
  )
}