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
  const penguinPositions = [{ top: '0vh', left: '1vw' }, { top: '1vh', left: '4vw' }, { top: '1vh', left: '7vw' }, { top: '2vh', left: '10vw' }, { top: '2vh', left: '13vw' }, { top: '0.5vh', left: '16vw' }, { top: '1vh', left: '19vw' }, { top: '2vh', left: '22vw' }, { top: '1vh', left: '25vw' }, { top: '2vh', left: '28vw' }, { top: '6vh', left: '31vw' }, { top: '8vh', left: '34vw' }, { top: '6vh', left: '37vw' }, { top: '6vh', left: '40vw' }, { top: '6.5vh', left: '43vw' }, { top: '10vh', left: '1vw' }, { top: '9vh', left: '4vw' }, { top: '9vh', left: '7vw' }, { top: '10.5vh', left: '10vw' }, { top: '9.5vh', left: '13vw' }, { top: '10.5vh', left: '16vw' }, { top: '9vh', left: '19vw' }, { top: '10.5vh', left: '22vw' }, { top: '9vh', left: '25vw' }, { top: '10vh', left: '28vw' }]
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