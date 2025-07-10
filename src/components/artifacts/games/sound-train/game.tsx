import { useEffect, useState } from 'react';
import { useRef } from 'react';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import FourthScreen from './screen/FourthScreen/fourth';
import { sounds } from './utils/sound';
import { Volume2, VolumeX } from 'lucide-react';


interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({sendAdminMessage}: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;
  const { step: step3 } = gameStateRef.current.state3;
  const { step: step4 } = gameStateRef.current.state4;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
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
  }, [step1, step2, step3, step4, screen]);

  const toggleMute = () => {
    if (isMuted) {
      sounds.bgm();
      setIsMuted(false);
    } else {
      sounds.stopBgm();
      setIsMuted(true);
    }
  };

  return (
    <div className="mx-auto h-full game">
      <div ref={bottomRef} style={{ height: 0 }} />

       {/* Mute/Unmute Button */}
       <button
        onClick={toggleMute}
        className="absolute top-4 right-4 z-50 bg-white/80 hover:bg-white/90 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX size={24} className="text-gray-700" />
        ) : (
          <Volume2 size={24} className="text-gray-700" />
        )}
      </button>


      <DevHelper />

      {/* Game screens */}
      {isLoading && <LoadingAssets/>}
      {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'fourth' && !isLoading && <FourthScreen sendAdminMessage={sendAdminMessage}/>}
      {/* Select font */}
      {/* <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
          .font-jaro {
            font-family: "Jaro", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
          }
        `}</style> */}

    </div>
  )
}