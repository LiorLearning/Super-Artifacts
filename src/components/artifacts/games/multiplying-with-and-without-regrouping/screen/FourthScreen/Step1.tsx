import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import { TopNumber } from "../../components/topnumber";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage } from "../../utils/helper";

export default function Screen4Step1({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();
 
  const {number1, number2} = gameStateRef.current.state4;

  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>
        Step1
    </div>
  )
}
