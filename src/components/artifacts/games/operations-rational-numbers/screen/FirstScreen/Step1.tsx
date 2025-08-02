import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen } from '../../utils/helper';


interface Screen1Step1Props extends BaseProps {
  
}

export default function Screen1Step1({ sendAdminMessage }: Screen1Step1Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.word;
  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen1Step1Message1.send) {
        sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content);
      }
    }
  }, []);


  return (
    <div className="mx-auto h-full bg-gradient-to-r from-[#488f1c] to-[#22ca65] select-none">
      <div className='flex flex-col items-center justify-center h-full text-white gap-10 text-2xl'>
        <div>First Screen - Step 1 - {word}</div>
        <button className='bg-white text-black p-2 rounded-md' onClick={() => goToScreen('second', setGameStateRef)}>Next Screen</button>
      </div>
    </div>
  );
}