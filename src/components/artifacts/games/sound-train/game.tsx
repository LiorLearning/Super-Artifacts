import { useEffect, useState } from 'react';
import { useRef } from 'react';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import { sounds } from './utils/sound';
import { Volume2, VolumeX, Captions } from 'lucide-react';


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
  const [captionsEnabled, setCaptionsEnabled] = useState(false);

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

  const toggleCaptions = () => {
    setCaptionsEnabled(!captionsEnabled);
    console.log(`Captions ${!captionsEnabled ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="mx-auto h-full game">
      <div ref={bottomRef} style={{ height: 0 }} />
       {/* Mute/Unmute Button */}
       <button
        onClick={toggleMute}
        className="absolute top-[2vh] right-[10vh] z-50 bg-white/80 hover:bg-white/90 rounded-full p-[1.5vh] shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.5vh]"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX  className="text-gray-700 h-[3vh] w-[3vh]" />
        ) : (
          <Volume2  className="text-gray-700 h-[3vh] w-[3vh]" />
        )}
      </button>

       {/* Caption Button */}
       <button
        onClick={toggleCaptions}
        className="absolute top-[2vh] right-[2vh] z-50 bg-white/80 hover:bg-white/90 rounded-full p-[1.5vh] shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.5vh]"
        aria-label={captionsEnabled ? "Disable Captions" : "Enable Captions"}
      >
        <Captions className={`h-[3vh] w-[3vh] ${captionsEnabled ? 'text-blue-600' : 'text-gray-700'}`} />
      </button>



      <DevHelper />

      {/* Game screens */}
      {isLoading && <LoadingAssets/>}
      {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessage}/>}
      {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessage}/>}
      {/* Select font */}
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Balsamiq+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap');
          .font-balsamiq {
            font-family: "Balsamiq Sans", sans-serif;
            font-weight: 600;
            font-style: normal;
          }
        `}</style>

    </div>
  )
}