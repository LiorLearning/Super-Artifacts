import { useGameState } from '../../state-utils';
import Screen2Step0 from './Step0';

import { BaseProps } from '../../utils/types';

export default function SecondScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef } = useGameState();

  if (gameStateRef.current.state2.step === 0) {
    return <Screen2Step0 sendAdminMessage={sendAdminMessage} />;
  }

  return null;
}