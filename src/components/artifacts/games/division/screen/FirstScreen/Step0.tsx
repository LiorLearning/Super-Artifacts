import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';


export default function Screen1Step0({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      setAnimate(true);
      if (narration.Screen1Step0Message1.send) {
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content);
      }
    }
  }, []);


  return (
    <div className="mx-auto h-full overflow-hidden">

      Step0
    </div>
  );
}