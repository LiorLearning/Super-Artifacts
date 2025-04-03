import { useEffect, useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen6Step0 from './Step0';



export default function SixthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [shuffledPenguinPositions, setShuffledPenguinPositions] = useState<Array<{ top: string, left: string }>>([]);
  const penguinPositions = [{ top: '0vh', left: '1vw' }, { top: '1vh', left: '4vw' }, { top: '1vh', left: '7vw' }, { top: '2vh', left: '10vw' }, { top: '2vh', left: '13vw' }, { top: '0.5vh', left: '16vw' }, { top: '1vh', left: '19vw' }, { top: '2vh', left: '22vw' }, { top: '1vh', left: '25vw' }, { top: '2vh', left: '28vw' }, { top: '6vh', left: '31vw' }, { top: '8vh', left: '34vw' }, { top: '6vh', left: '37vw' }, { top: '6vh', left: '40vw' }, { top: '6.5vh', left: '43vw' }, { top: '10vh', left: '1vw' }, { top: '9vh', left: '4vw' }, { top: '9vh', left: '7vw' }, { top: '10.5vh', left: '10vw' }, { top: '9.5vh', left: '13vw' }, { top: '10.5vh', left: '16vw' }, { top: '9vh', left: '19vw' }, { top: '10.5vh', left: '22vw' }, { top: '9vh', left: '25vw' }, { top: '10vh', left: '28vw' }]
  const [currentPositions, setCurrentPositions] = useState(shuffledPenguinPositions);
  const [groupedPenguins, setGroupedPenguins] = useState<number[][]>([]);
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

  if (gameStateRef.current.state6.step == 0) {
    return (
      <Screen6Step0 sendAdminMessage={sendAdminMessage} 
      shuffledPenguinPositions={shuffledPenguinPositions} 
      currentPositions={currentPositions}
      groupedPenguins={groupedPenguins}
      setCurrentPositions={setCurrentPositions}
      setGroupedPenguins={setGroupedPenguins}/>
    )
  }

 
}