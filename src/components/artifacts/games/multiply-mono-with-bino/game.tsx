import { useEffect, useRef, useState } from 'react';
import FirstScreen from './screen/first';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import { sounds } from './utils/sound';
import VolumeControl from './components/VolumeControl';
import CaptionsControl from './components/CaptionsControl';

interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({ sendAdminMessage }: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);

  useEffect(() => {
    // Start preloading assets
    function onComplete() {
      setIsLoading(false);
    }

    preloadAssets({ onComplete });
  }, []);
  
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step1, screen]);

  return (
    <div className="mx-auto h-full game font-jersey bg-gradient-to-b from-blue-50 to-purple-50">
      <div ref={bottomRef} style={{ height: 0 }} />

      {/* Audio Controls */}
      <div className="absolute top-[2vh] right-6 z-50 flex gap-2">
        <VolumeControl 
          onVolumeChange={(volume: number) => console.log('Volume changed:', volume)}
        />
        <CaptionsControl 
          onCaptionsChange={setCaptionsEnabled}
          initialCaptionsEnabled={captionsEnabled}
        />
      </div>

      <DevHelper />
      
      {/* Game screens */}
      {isLoading && <LoadingAssets />}
      {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage} captionsEnabled={captionsEnabled} />}

      {/* Select font */}
      <style jsx global>{`          @import url('https://fonts.googleapis.com/css2?family=Balsamiq+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
          .font-jersey {
            font-family: 'Jersey 25', cursive;
          }
          @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap');
          .font-patrick {
            font-family: 'Patrick Hand', cursive;
          }
          

      `}</style>
    </div>
  );
}
