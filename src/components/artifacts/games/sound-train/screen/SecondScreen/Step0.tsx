import { useEffect, useRef } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';

interface Screen2Step0Props extends BaseProps {}

export default function Screen2Step0({ sendAdminMessage }: Screen2Step0Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state2.words[0];
  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen2Step0Message1.send) {
        sendAdminMessage(narration.Screen2Step0Message1.role, narration.Screen2Step0Message1.content);
      }
    }
  }, []);

  return (
    <div className="mx-auto h-full bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">
      <div className='flex flex-col items-center justify-center h-full text-white gap-10 text-2xl'>
        <div>Second Screen - Step 0 - {word}</div>
        <button className='bg-white text-black p-2 rounded-md' onClick={() => {goToStep('second', setGameStateRef, 1)}}>Next</button>
      </div>
    </div>
  );
}