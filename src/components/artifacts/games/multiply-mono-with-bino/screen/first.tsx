import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import Step0 from './Step0';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';

export default function FirstScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef } = useGameState();
  const { step } = gameStateRef.current.state1;
  
  if (step === 0) {
    return <Step0 sendAdminMessage={sendAdminMessage} />;
  } else if (step === 1) {
    return <Step1 sendAdminMessage={sendAdminMessage} />;
  } else if (step === 2) {
    return <Step2 sendAdminMessage={sendAdminMessage} />;
  } else if (step === 3) {
    return <Step3 sendAdminMessage={sendAdminMessage} />;
  } else if (step === 4) {
    // Redirect Step 4 to Step 3 with Step 4 section visible
    return <Step3 sendAdminMessage={sendAdminMessage} showStep4OnLoad={true} />;
  }
  
  return <Step0 sendAdminMessage={sendAdminMessage} />;
} 