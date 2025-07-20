import { useEffect, useRef, useState } from 'react';
import FirstScreen from './screen/first';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import { sounds } from './utils/sound';
import { Volume2, VolumeX } from 'lucide-react';

interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({ sendAdminMessage }: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  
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
  }, [step1, screen]);

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
  };

  const toggleCaptions = () => {
    setCaptionsEnabled(!captionsEnabled);
  };

  return (
    <div className="mx-auto h-full game font-jersey bg-gradient-to-b from-blue-50 to-purple-50">
      <div ref={bottomRef} style={{ height: 0 }} />

      {/* Mute/Unmute Button */}
      {/* <button
        onClick={toggleMute}
        className="absolute top-4 right-4 z-50 bg-white/80 hover:bg-white/90 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX size={24} className="text-gray-700" />
        ) : (
          <Volume2 size={24} className="text-gray-700" />
        )}
      </button> */}

      {/* Captions Toggle Button */}
      <button
        onClick={toggleCaptions}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleCaptions();
          }
        }}
        className={`absolute top-[2vh] right-[2vw] z-50 hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none border-2 captions-button min-w-[24px] min-h-[24px] flex items-center justify-center ${
          captionsEnabled 
            ? 'bg-black border-black' 
            : 'bg-white border-gray-300'
        }`}
        aria-label={captionsEnabled ? "Turn off captions" : "Turn on captions"}
        tabIndex={1}
      >
        <div 
          className={`font-bold text-[2vh] leading-none ${
            captionsEnabled ? 'text-white' : 'text-black'
          }`}
          style={{ fontFamily: 'monospace' }}
        >
          CC
        </div>
      </button>

      {/* Focus styles for captions button */}
      <style jsx>{`
        .captions-button:focus {
          outline: none !important;
          border: 2px solid white !important;
          box-shadow: 0 0 0 2px #003366 !important;
        }
      `}</style>

      <DevHelper />
      
      {/* Game screens */}
      {isLoading && <LoadingAssets />}
      {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage} captionsEnabled={captionsEnabled} />}

      {/* Select font */}
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Balsamiq+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
          .font-jersey {
            font-family: 'Jersey 25', cursive;
          }
          @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap');
          .font-patrick {
            font-family: 'Patrick Hand', cursive;
          }
          
          /* Dual-ring focus indicator for captions button */
          .captions-button:focus {
            transform: scale(1.02);
            box-shadow: 
              0 0 0 2px #FFFFFF,
              0 0 0 4px #003366,
              0 0 20px rgba(0, 51, 102, 0.3) !important;
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .captions-button:focus {
              outline: 3px solid #000000 !important;
              outline-offset: 2px !important;
              box-shadow: none !important;
            }
          }
          
          /* Reduced motion support */
          @media (prefers-reduced-motion: reduce) {
            .captions-button:focus {
              transition: none !important;
              transform: none !important;
            }
          }
      `}</style>
    </div>
  );
}