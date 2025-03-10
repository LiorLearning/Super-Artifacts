import { BaseProps } from "../../utils/types";
import { useGameState } from "../../state-utils";
import { images } from "../../utils/image";


export default function Screen1Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();

  return (
    <div className="realtive h-full overflow-hidden flex justify-center items-center"
    style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

    </div>
  )
}
