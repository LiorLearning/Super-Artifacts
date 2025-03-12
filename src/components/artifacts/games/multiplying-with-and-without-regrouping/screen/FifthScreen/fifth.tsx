import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Screen5Step0 from './Step0';

export default function FifthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  
  if (gameStateRef.current.state5.step == 0) {
    return (
      <Screen5Step0 sendAdminMessage={sendAdminMessage}/>
    )
  }
}