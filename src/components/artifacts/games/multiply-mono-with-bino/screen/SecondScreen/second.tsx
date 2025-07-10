import { useGameState } from '../../state-utils';
import Screen2Step0 from './Step0';
import Screen2Step1 from './Step1';
import { BaseProps } from '../../utils/types';

export default function SecondScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef } = useGameState();

  if (gameStateRef.current.state2.step === 0) {
    return <Screen2Step0 sendAdminMessage={sendAdminMessage} />;
  }
  if (gameStateRef.current.state2.step === 1) {
    return <Screen2Step1 sendAdminMessage={sendAdminMessage} />;
  }
  return null;
}