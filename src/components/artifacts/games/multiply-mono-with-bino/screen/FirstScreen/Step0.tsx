import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  
}

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.word;

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen1Step0Message1.send) {
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content);
      }
    }
  }, []);


  return (
    <div className="mx-auto h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">
      <div className='flex flex-col items-center justify-center h-full text-white gap-10 text-2xl'>
        <div>First Screen - Step 0 - {word}</div>
        <button className='bg-white text-black p-2 rounded-md' onClick={() => goToStep('first', setGameStateRef, 1)}>Next</button>
      </div>
    </div>
  );
}