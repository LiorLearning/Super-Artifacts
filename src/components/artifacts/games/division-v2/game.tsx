import { useEffect, useState } from 'react';
import { useRef } from 'react';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import FourthScreen from './screen/FourthScreen/fourth';
import FifthScreen from './screen/FifthScreen/fifth';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import SixthScreen from './screen/SixthScreen/sixth';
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
  const { step: step5 } = gameStateRef.current.state5;
  const { step: step6 } = gameStateRef.current.state6;
  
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
  }, [step1, step2, step3, step4, step5, step6, screen]);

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
    <div className="mx-auto h-full game font-jaro relative">

      <DevHelper />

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

      <div ref={bottomRef} style={{ height: 0 }} />


      {/* Game screens */}
      {isLoading && <LoadingAssets/>}
      {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'fourth' && !isLoading && <FourthScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'fifth' && !isLoading && <FifthScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'sixth' && !isLoading && <SixthScreen sendAdminMessage={sendAdminMessage}/>}

      {/* Select font */}
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
          .font-jaro {
            font-family: "Jaro", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
          }
        `}</style>

    </div>
  )
}