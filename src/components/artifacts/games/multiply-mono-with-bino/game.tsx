import { useEffect, useRef, useState } from 'react';
import FirstScreen from './screen/first';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import { sounds } from './utils/sound';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';
import { useAudioContext } from '@/components/utils/eleven_labs_v2';
import { Captions } from 'lucide-react';

interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({ sendAdminMessage }: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  
  // Audio context for volume control
  const { setVolume, getVolume } = useAudioContext();
  
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [volumeLevel, setVolumeLevel] = useState(1.0); // 0.0 = muted, 0.2 = half, 1.0 = full

  useEffect(() => {
    // Initialize volume from audio context
    setVolumeLevel(getVolume());
  }, [getVolume]);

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

  const toggleVolume = () => {
    let newVolume: number;
    
    if (volumeLevel === 1.0) {
      newVolume = 0.2; // Full to half
    } else if (volumeLevel === 0.2) {
      newVolume = 0.0; // Half to muted
    } else {
      newVolume = 1.0; // Muted to full
    }
    
    setVolumeLevel(newVolume);
    setVolume(newVolume);
  };

  const getVolumeIcon = () => {
    if (volumeLevel === 0.0) return <VolumeX size={20} />;
    if (volumeLevel === 0.2) return <Volume1 size={20} />;
    return <Volume2 size={20} />;
  };

  const getVolumeLabel = () => {
    if (volumeLevel === 0.0) return "Volume: Muted";
    if (volumeLevel === 0.2) return "Volume: Half";
    return "Volume: Full";
  };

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

      {/* Volume Toggle Button */}
      <button
        onClick={toggleVolume}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleVolume();
          }
        }}
        className={`absolute top-[2vh] right-20 z-50 hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none border-2 volume-button min-w-[24px] min-h-[24px] flex items-center justify-center ${
          volumeLevel === 0.0 ? 'text-red-500' : ' border-gray-300'
        }`}
        aria-label={getVolumeLabel()}
        tabIndex={1}
      >
        {getVolumeIcon()}
      </button>

      {/* Captions Toggle Button */}
      <button
        onClick={toggleCaptions}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleCaptions();
          }
        }}
        className={`absolute top-[2vh] right-6 z-50 hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline-none border-2 captions-button min-w-[24px] min-h-[24px] flex items-center justify-center `}
        aria-label={captionsEnabled ? "Turn off captions" : "Turn on captions"}
        tabIndex={1}
      >
        <Captions size={20} className={`bg-white ${captionsEnabled ? 'text-blue-500' : ''}`}/>
      </button>

      {/* Focus styles for buttons */}
      <style jsx>{`
        .captions-button:focus-visible {
          outline: none !important;
          border: 2px solid white !important;
          box-shadow: 0 0 0 2px #003366 !important;
        }
        .volume-button:focus-visible {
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
      <style jsx global>{`          @import url('https://fonts.googleapis.com/css2?family=Balsamiq+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
          .font-jersey {
            font-family: 'Jersey 25', cursive;
          }
          @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap');
          .font-patrick {
            font-family: 'Patrick Hand', cursive;
          }
          
          /* Dual-ring focus indicator for buttons */
          .captions-button:focus-visible, .volume-button:focus-visible {
            transform: scale(1.02);
            box-shadow: 
              0 0 0 2px #FFFFFF,
              0 0 0 4px #003366,
              0 0 20px rgba(0, 51, 102, 0.3) !important;
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .captions-button:focus-visible, .volume-button:focus-visible {
              outline: 3px solid #000000 !important;
              outline-offset: 2px !important;
              box-shadow: none !important;
            }
          }
          
          /* Reduced motion support */
          @media (prefers-reduced-motion: reduce) {
            .captions-button:focus-visible, .volume-button:focus-visible {
              transition: none !important;
              transform: none !important;
            }
          }
      `}</style>
    </div>
  );
}
