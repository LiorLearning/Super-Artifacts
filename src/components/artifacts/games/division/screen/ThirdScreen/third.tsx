import { useEffect, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen3Step0 from './Step0';
import Screen3Step1 from './Step1';
import Screen3Step2 from './Step2';
import Screen3Step3 from './Step3';



export default function ThirdScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [shuffledPenguinPositions, setShuffledPenguinPositions] = useState<Array<{ top: string, left: string }>>([]);
  const [currentPositions, setCurrentPositions] = useState(shuffledPenguinPositions);
  const [groupedPenguins, setGroupedPenguins] = useState<number[][]>([]);
  const [prediction, setPrediction] = useState<number>(0);

  const penguinPositions = [{ top: '0vh', left: '1vw' }, { top: '1vh', left: '4vw' }, { top: '1vh', left: '7vw' }, { top: '2vh', left: '10vw' }, { top: '2vh', left: '13vw' }, { top: '0.5vh', left: '16vw' }, { top: '1vh', left: '19vw' }, { top: '2vh', left: '22vw' }, { top: '1vh', left: '25vw' }, { top: '2vh', left: '28vw' }, { top: '6vh', left: '31vw' }, { top: '8vh', left: '34vw' }, { top: '6vh', left: '37vw' }, { top: '6vh', left: '40vw' }, { top: '6.5vh', left: '43vw' }, { top: '10vh', left: '1vw' }, { top: '9vh', left: '4vw' }, { top: '9vh', left: '7vw' }, { top: '10.5vh', left: '10vw' }, { top: '9.5vh', left: '13vw' }, { top: '10.5vh', left: '16vw' }, { top: '9vh', left: '19vw' }, { top: '10.5vh', left: '22vw' }, { top: '9vh', left: '25vw' }, { top: '10vh', left: '28vw' }]

  useEffect(() => {
    const shuffled = [...penguinPositions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledPenguinPositions(shuffled);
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
      />
    )
  }

  if (gameStateRef.current.state3.step == 3) {
    return (
      <Screen3Step3 sendAdminMessage={sendAdminMessage} />
    )
  }

  // if (gameStateRef.current.state2.step == 4) {
  //   return (
  //     <Screen2Step4 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} />
  //   )
  // }

  // if (gameStateRef.current.state2.step == 5) {
  //   return (
  //     <Screen2Step5 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} />
  //   )
  // }

  // if (gameStateRef.current.state2.step == 6) {
  //   return (
  //     <Screen2Step6 sendAdminMessage={sendAdminMessage} shuffledPenguinPositions={shuffledPenguinPositions} />
  //   )
  // }

  // if (gameStateRef.current.state2.step == 7) {
  //   return (
  //     <Screen2Step7 sendAdminMessage={sendAdminMessage} />
  //   )
  // }
  
  
}