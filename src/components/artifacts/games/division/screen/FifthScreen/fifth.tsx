import { useEffect, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';

import Screen5Step0 from './Step0';
import Screen5Step1 from './Step1';
import Screen5Step2 from './Step2';
import Screen5Step3 from './Step3';
import Screen5Step4 from './Step4';
import Screen5Step5 from './Step5';
import Screen5Step6 from './Step6';

export default function FifthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [shuffledPenguinPositions, setShuffledPenguinPositions] = useState<Array<{ top: string, left: string }>>([]);
  const penguinPositions = [{ top: '0vh', left: '1vw' }, { top: '1vh', left: '4vw' }, { top: '1vh', left: '7vw' }, { top: '2vh', left: '10vw' }, { top: '2vh', left: '13vw' }, { top: '0.5vh', left: '16vw' }, { top: '1vh', left: '19vw' }, { top: '2vh', left: '22vw' }, { top: '1vh', left: '25vw' }, { top: '2vh', left: '28vw' }, { top: '6vh', left: '31vw' }, { top: '8vh', left: '34vw' }, { top: '6vh', left: '37vw' }, { top: '6vh', left: '40vw' }, { top: '6.5vh', left: '43vw' }, { top: '10vh', left: '1vw' }, { top: '9vh', left: '4vw' }, { top: '9vh', left: '7vw' }, { top: '10.5vh', left: '10vw' }, { top: '9.5vh', left: '13vw' }, { top: '10.5vh', left: '16vw' }, { top: '9vh', left: '19vw' }, { top: '10.5vh', left: '22vw' }, { top: '9vh', left: '25vw' }, { top: '10vh', left: '28vw' }]
  const [currentPositions, setCurrentPositions] = useState(penguinPositions);
  const [groupedPenguins, setGroupedPenguins] = useState<number[][]>([[1,2,3,4,5,6], [7,8,9,10,11,12], [13,14,15,16,17,18]]);
  const [prediction, setPrediction] = useState<number>(0);


  useEffect(() => {
    const shuffled = [...penguinPositions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledPenguinPositions(shuffled);
    setCurrentPositions(shuffled);
  }, []);

  if (gameStateRef.current.state5.step == 0) {
    return (
      <Screen5Step0 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} />
    )
  }

  if (gameStateRef.current.state5.step == 1) {
    return (
      <Screen5Step1 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} currentPositions={currentPositions} groupedPenguins={groupedPenguins} setCurrentPositions={setCurrentPositions} setGroupedPenguins={setGroupedPenguins} setPrediction={setPrediction} />
    )
  }

  if (gameStateRef.current.state5.step == 2) {
    return (
      <Screen5Step2
        sendAdminMessage={sendAdminMessage}
        shuffledPenguinPositions={shuffledPenguinPositions}
        currentPositions={currentPositions}
        setCurrentPositions={setCurrentPositions}
        groupedPenguins={groupedPenguins}
        setGroupedPenguins={setGroupedPenguins}
      />
    )
  }

  if (gameStateRef.current.state5.step == 3) {
    return (
      <Screen5Step3 sendAdminMessage={sendAdminMessage} groupedPenguins={groupedPenguins} currentPositions={currentPositions}/>
    )
  }

  if (gameStateRef.current.state5.step == 4) {
    return (
      <Screen5Step4 sendAdminMessage={sendAdminMessage} groupedPenguins={groupedPenguins} currentPositions={currentPositions} />
    )
  }

  if (gameStateRef.current.state5.step == 5) {
    return (
      <Screen5Step5 sendAdminMessage={sendAdminMessage} groupedPenguins={groupedPenguins} currentPositions={currentPositions} />
    )
  }

  if (gameStateRef.current.state5.step == 6) {
    return (
      <Screen5Step6 sendAdminMessage={sendAdminMessage} />
    )
  }
}