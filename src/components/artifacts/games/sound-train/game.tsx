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
import { setBgmVolume, setInstructionalVolume } from './utils/sound';
import { Volume2, VolumeX, Captions, ChevronDown } from 'lucide-react';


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
  const [showVolumeDropdown, setShowVolumeDropdown] = useState(false);
  const [bgmVolume, setBgmVolume] = useState(0.2); // Default from soundVolumes.bgm
  const [instructionalVolume, setInstructionalVolume] = useState(1); // Default for instructional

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

  // Dropdown open/close handler
  const handleVolumeButtonClick = () => {
    setShowVolumeDropdown((prev) => !prev);
  };

  // Handlers for sliders
  const handleBgmVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBgmVolume(Number(e.target.value));
    setBgmVolume(Number(e.target.value));
    setBgmVolume(Number(e.target.value)); // update sound utils
  };
  const handleInstructionalVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInstructionalVolume(Number(e.target.value));
    setInstructionalVolume(Number(e.target.value)); // update sound utils
  };

  const toggleCaptions = () => {
    setCaptionsEnabled(!captionsEnabled);
    console.log(`Captions ${!captionsEnabled ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="mx-auto h-full game">
      <div ref={bottomRef} style={{ height: 0 }} />
       {/* Mute/Unmute Button with Dropdown */}
      <div className="absolute top-[2vh] right-[10vh] z-50 flex flex-col items-end">
        <button
          onClick={handleVolumeButtonClick}
          className="bg-white/80 hover:bg-white/90 rounded-full p-[1.5vh] shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.5vh] flex items-center gap-1"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX className="text-gray-700 h-[3vh] w-[3vh]" />
          ) : (
            <Volume2 className="text-gray-700 h-[3vh] w-[3vh]" />
          )}
          <ChevronDown className="h-[2vh] w-[2vh] text-gray-500" />
        </button>
        {showVolumeDropdown && (
          <div className="mt-2 w-[22vw] min-w-[220px] max-w-[320px] bg-white/95 rounded-xl shadow-xl border border-gray-200 p-4 flex flex-col gap-3 animate-fade-in z-50" role="menu" aria-label="Volume controls">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isMuted}
                onChange={toggleMute}
                className="accent-pink-500 h-4 w-4"
                aria-label="Mute background music"
              />
              <span className="text-gray-700 text-sm">Mute background music</span>
            </label>
            <div>
              <label htmlFor="bgm-volume-slider" className="block text-xs text-gray-600 mb-1">Background music volume</label>
              <input
                id="bgm-volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={bgmVolume}
                onChange={handleBgmVolumeChange}
                className="w-full accent-pink-500"
                aria-valuenow={bgmVolume}
                aria-valuemin={0}
                aria-valuemax={1}
                aria-label="Background music volume"
                disabled={isMuted}
              />
            </div>
            <div>
              <label htmlFor="instructional-volume-slider" className="block text-xs text-gray-600 mb-1">Instructional audio volume</label>
              <input
                id="instructional-volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={instructionalVolume}
                onChange={handleInstructionalVolumeChange}
                className="w-full accent-pink-500"
                aria-valuenow={instructionalVolume}
                aria-valuemin={0}
                aria-valuemax={1}
                aria-label="Instructional audio volume"
              />
            </div>
          </div>
        )}
      </div>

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