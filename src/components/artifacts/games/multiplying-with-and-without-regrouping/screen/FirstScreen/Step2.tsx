import { BaseProps } from "../../utils/types";
import { useGameState } from "../../state-utils";

export default function Screen1Step2({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();

  return (
    <div className="realtive bg-[#B9F7FF] min-h-screen overflow-hidden flex justify-center items-end">
      Step 2
    </div>
  )
}
