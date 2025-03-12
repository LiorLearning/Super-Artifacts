import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen6Step0 from './Step0';
import Screen6Step1 from './Step1';
import Screen6Step2 from './Step2';
export default function SixthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  
  if (gameStateRef.current.state6.step == 0) {
    return (
      <Screen6Step0 sendAdminMessage={sendAdminMessage}/>
    )
  } else if (gameStateRef.current.state6.step == 1) {
    return (
      <Screen6Step1 sendAdminMessage={sendAdminMessage}/>
    )
  } else if (gameStateRef.current.state6.step == 2) {
    return (
      <Screen6Step2 sendAdminMessage={sendAdminMessage}/>
    )
  }
}