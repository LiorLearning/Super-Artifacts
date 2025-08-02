import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import Step0 from './Step0';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';

export default function FirstScreen({ sendAdminMessage, captionSettings }: BaseProps) {
  const { gameStateRef } = useGameState();
  const { step } = gameStateRef.current.state1;
  
  if (step === 0) {
    return <Step0 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
  } else if (step === 1) {
    return <Step1 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
  } else if (step === 2) {
    return <Step2 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
  } else if (step === 3) {
    return <Step3 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
  } else if (step === 4) {
    return <Step4 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
  }
  
  return <Step0 sendAdminMessage={sendAdminMessage} captionSettings={captionSettings} />;
} 