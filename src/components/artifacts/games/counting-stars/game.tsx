import { useEffect } from 'react';
import { useRef } from 'react';
import IntroScreen from './screen/intro';
import FirstScreen from './screen/first';
import SecondScreen from './screen/second';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';


interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({sendAdminMessage}: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step1, step2]);

  return (
    <div className="mx-auto game">
      <DevHelper />
      {/* Game screens */}
      {screen === 'first' && <IntroScreen sendAdminMessage={sendAdminMessage} />}
      {screen === 'second' && <FirstScreen sendAdminMessage={sendAdminMessage} />}
      {screen === 'third' && <SecondScreen sendAdminMessage={sendAdminMessage} />}

      
      {/* Apply Work Sans font family to the entire game */}
      <style jsx global>{`
          .game {
            font-family: var(--font-work-sans), sans-serif;
          }
        `}</style>

      <div ref={bottomRef} style={{ height: 0 }} />
    </div>
  )
}