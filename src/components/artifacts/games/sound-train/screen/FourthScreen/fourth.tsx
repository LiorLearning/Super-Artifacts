import { useGameState } from '../../state-utils';
import FourthStep0 from './Step0';

import { BaseProps } from '../../utils/types';

export default function FourthScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef } = useGameState();

  if (gameStateRef.current.state4.step === 0) {
      return <FourthStep0 sendAdminMessage={sendAdminMessage} />;
  }

  return null;
} 