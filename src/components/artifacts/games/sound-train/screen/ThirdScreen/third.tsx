import { useGameState } from '../../state-utils';
import ThirdStep0 from './Step0';

import { BaseProps } from '../../utils/types';

export default function ThirdScreen({ sendAdminMessage, updateZoomParams }: BaseProps) {
  const { gameStateRef } = useGameState();

  if (gameStateRef.current.state3.step === 0) {
    return <ThirdStep0 sendAdminMessage={sendAdminMessage} updateZoomParams={updateZoomParams} />;
  }

  return null;
}