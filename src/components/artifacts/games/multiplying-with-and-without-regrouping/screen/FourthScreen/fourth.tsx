import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen4Step0 from './Step0';
import Screen4Step1 from './Step1';

export default function FourthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  
    
  
  if (gameStateRef.current.state4.step == 0) {
    return (
      <Screen4Step0 sendAdminMessage={sendAdminMessage}/>
    )
  } else if (gameStateRef.current.state4.step == 1) {
    return (
      <Screen4Step1 sendAdminMessage={sendAdminMessage}/>
    )
  }
}