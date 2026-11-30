import { useEffect, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen6Step0 from './Step0';
import Screen6Step1 from './Step1';
import Screen6Step2 from './Step2';
import Screen6Step3 from './Step3';
import Screen6Step4 from './Step4';
import Screen6Step5 from './Step5';


export default function SixthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const penguinPositions = [{ top: '0cqh', left: '1cqw' }, { top: '1cqh', left: '4cqw' }, { top: '1cqh', left: '7cqw' }, { top: '2cqh', left: '10cqw' }, { top: '2cqh', left: '13cqw' }, { top: '0.5cqh', left: '16cqw' }, { top: '1cqh', left: '19cqw' }, { top: '2cqh', left: '22cqw' }, { top: '1cqh', left: '25cqw' }, { top: '2cqh', left: '28cqw' }, { top: '6cqh', left: '31cqw' }, { top: '8cqh', left: '34cqw' }, { top: '6cqh', left: '37cqw' }, { top: '6cqh', left: '40cqw' }, { top: '6.5cqh', left: '43cqw' }, { top: '10cqh', left: '1cqw' }, { top: '9cqh', left: '4cqw' }, { top: '9cqh', left: '7cqw' }, { top: '10.5cqh', left: '10cqw' }, { top: '9.5cqh', left: '13cqw' }, { top: '10.5cqh', left: '16cqw' }, { top: '9cqh', left: '19cqw' }, { top: '10.5cqh', left: '22cqw' }, { top: '9cqh', left: '25cqw' }, { top: '10cqh', left: '28cqw' }]
  const [currentPositions, setCurrentPositions] = useState(penguinPositions);
  const [groupedPenguins, setGroupedPenguins] = useState<number[][]>([]);
  const [tryAgain, setTryAgain] = useState<boolean>(false);


  useEffect(() => {

    setCurrentPositions(penguinPositions);
  }, []);

  if (gameStateRef.current.state6.step == 0) {
    return (
      <Screen6Step0 sendAdminMessage={sendAdminMessage} 
      penguinPositions={penguinPositions} />
    )
  }
  if (gameStateRef.current.state6.step == 1) {
    return (
      <Screen6Step1 
        sendAdminMessage={sendAdminMessage} 
        currentPositions={currentPositions}
        groupedPenguins={groupedPenguins}
        penguinPositions={penguinPositions}
        setCurrentPositions={setCurrentPositions}
        setGroupedPenguins={setGroupedPenguins}
        tryAgain={tryAgain}
      />
    )
  }
  if (gameStateRef.current.state6.step == 2) {
    return (
      <Screen6Step2 
        sendAdminMessage={sendAdminMessage}
        currentPositions={currentPositions}
        groupedPenguins={groupedPenguins}
        penguinPositions={penguinPositions}
        setTryAgain={setTryAgain}
      />
    )
  }

  if(gameStateRef.current.state6.step == 3) {
    return (
      <Screen6Step3 
        sendAdminMessage={sendAdminMessage}
        groupedPenguins={groupedPenguins}
        currentPositions={currentPositions}
      />
    )
  }

  if(gameStateRef.current.state6.step == 4) {
    return (
      <Screen6Step4 
        sendAdminMessage={sendAdminMessage}
        groupedPenguins={groupedPenguins}
        currentPositions={currentPositions}
      />
    )
  }

  if(gameStateRef.current.state6.step == 5) {
    return (
      <Screen6Step5 
        sendAdminMessage={sendAdminMessage}
        groupedPenguins={groupedPenguins}
        currentPositions={currentPositions}
      />
    )
  } 
}