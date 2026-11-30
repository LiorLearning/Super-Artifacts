import { useEffect, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen3Step0 from './Step0';
import Screen3Step1 from './Step1';
import Screen3Step2 from './Step2';
import Screen3Step3 from './Step3';
import Screen3Step4 from './Step4';
import Screen3Step5 from './Step5';



export default function ThirdScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [shuffledPenguinPositions, setShuffledPenguinPositions] = useState<Array<{ top: string, left: string }>>([]);
  const [currentPositions, setCurrentPositions] = useState(shuffledPenguinPositions);
  const [groupedPenguins, setGroupedPenguins] = useState<number[][]>([]);
  const [prediction, setPrediction] = useState<number>(0);

  const penguinPositions = [{ top: '0cqh', left: '1cqw' }, { top: '1cqh', left: '4cqw' }, { top: '1cqh', left: '7cqw' }, { top: '2cqh', left: '10cqw' }, { top: '2cqh', left: '13cqw' }, { top: '0.5cqh', left: '16cqw' }, { top: '1cqh', left: '19cqw' }, { top: '2cqh', left: '22cqw' }, { top: '1cqh', left: '25cqw' }, { top: '2cqh', left: '28cqw' }, { top: '6cqh', left: '31cqw' }, { top: '8cqh', left: '34cqw' }, { top: '6cqh', left: '37cqw' }, { top: '6cqh', left: '40cqw' }, { top: '6.5cqh', left: '43cqw' }, { top: '10cqh', left: '1cqw' }, { top: '9cqh', left: '4cqw' }, { top: '9cqh', left: '7cqw' }, { top: '10.5cqh', left: '10cqw' }, { top: '9.5cqh', left: '13cqw' }, { top: '10.5cqh', left: '16cqw' }, { top: '9cqh', left: '19cqw' }, { top: '10.5cqh', left: '22cqw' }, { top: '9cqh', left: '25cqw' }, { top: '10cqh', left: '28cqw' }]

  useEffect(() => {
    const shuffled = [...penguinPositions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledPenguinPositions(shuffled);
    setCurrentPositions(shuffled);
  }, []);

  if (gameStateRef.current.state3.step == 0) {
    return (
      <Screen3Step0 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} />
    )
  }

  if (gameStateRef.current.state3.step == 1) {
    return (
      <Screen3Step1
        sendAdminMessage={sendAdminMessage}
        shuffledPenguinPositions={shuffledPenguinPositions}
        currentPositions={currentPositions}
        setCurrentPositions={setCurrentPositions}
        groupedPenguins={groupedPenguins}
        setGroupedPenguins={setGroupedPenguins}
        setPrediction={setPrediction}
      />
    )
  }

  if (gameStateRef.current.state3.step == 2) {
    return (
      <Screen3Step2
        sendAdminMessage={sendAdminMessage}
        shuffledPenguinPositions={shuffledPenguinPositions}
        currentPositions={currentPositions}
        setCurrentPositions={setCurrentPositions}
        groupedPenguins={groupedPenguins}
        setGroupedPenguins={setGroupedPenguins}
        prediction={prediction}
      />
    )
  }

  if (gameStateRef.current.state3.step == 3) {
    return (
      <Screen3Step3 sendAdminMessage={sendAdminMessage} />
    )
  }

  if (gameStateRef.current.state3.step == 4) {
    return (
      <Screen3Step4 sendAdminMessage={sendAdminMessage} />
    )
  }

  if (gameStateRef.current.state3.step == 5) {
    return (
      <Screen3Step5 sendAdminMessage={sendAdminMessage} />
    )
  }

}