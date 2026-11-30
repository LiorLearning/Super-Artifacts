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
  const penguinPositions = [{ top: '0cqh', left: '1cqw' }, { top: '1cqh', left: '4cqw' }, { top: '1cqh', left: '7cqw' }, { top: '2cqh', left: '10cqw' }, { top: '2cqh', left: '13cqw' }, { top: '0.5cqh', left: '16cqw' }, { top: '1cqh', left: '19cqw' }, { top: '2cqh', left: '22cqw' }, { top: '1cqh', left: '25cqw' }, { top: '2cqh', left: '28cqw' }, { top: '6cqh', left: '31cqw' }, { top: '8cqh', left: '34cqw' }, { top: '6cqh', left: '37cqw' }, { top: '6cqh', left: '40cqw' }, { top: '6.5cqh', left: '43cqw' }, { top: '10cqh', left: '1cqw' }, { top: '9cqh', left: '4cqw' }, { top: '9cqh', left: '7cqw' }, { top: '10.5cqh', left: '10cqw' }, { top: '9.5cqh', left: '13cqw' }, { top: '10.5cqh', left: '16cqw' }, { top: '9cqh', left: '19cqw' }, { top: '10.5cqh', left: '22cqw' }, { top: '9cqh', left: '25cqw' }, { top: '10cqh', left: '28cqw' }]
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