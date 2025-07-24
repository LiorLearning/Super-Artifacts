import { useEffect, useState } from 'react';
import { useRef } from 'react';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import { sounds, setBgmVolume, setInstructionalVolume } from './utils/sound';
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
  const [bgmVolume, setBgmVolumeState] = useState(20); // percent
  const [instructionalVolume, setInstructionalVolumeState] = useState(100); // percent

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

  // Master mute/unmute for all audio
  const toggleMute = () => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (newMuted) {
        sounds.stopBgm();
        setBgmVolume(0);
        setInstructionalVolume(0);
        setBgmVolumeState(0);
        setInstructionalVolumeState(0);
      } else {
        // Restore to previous or default values
        setBgmVolume(bgmVolume / 100);
        setInstructionalVolume(instructionalVolume / 100);
        sounds.bgm();
      }
      return newMuted;
    });
  };

  // Dropdown open/close handler
  const handleVolumeButtonClick = () => {
    setShowVolumeDropdown((prev) => !prev);
  };

  // Handlers for sliders (0-100, step 10)
  const handleBgmVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setBgmVolumeState(value);
    setBgmVolume(value / 100);
    if (value === 0) setIsMuted(true);
    else setIsMuted(false);
  };
  const handleInstructionalVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setInstructionalVolumeState(value);
    setInstructionalVolume(value / 100);
    if (value === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleCaptions = () => {
    setCaptionsEnabled(!captionsEnabled);
    console.log(`Captions ${!captionsEnabled ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="mx-auto h-full game">
      <div ref={bottomRef} style={{ height: 0 }} />

        
      {/* Master Mute/Unmute Button with Dropdown */}
      <div className="absolute top-[2vh] right-[10vh] z-50 flex flex-col items-end">
        <button
          onClick={handleVolumeButtonClick}
          className="bg-white/80 hover:bg-white/90 rounded-full p-[1.5vh] shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.5vh] flex items-center gap-1"
          aria-label={isMuted ? "Unmute all" : "Mute all"}
        >
          {isMuted ? (
            <VolumeX className="text-gray-700 h-[3vh] w-[3vh]" />
          ) : (
            <Volume2 className="text-gray-700 h-[3vh] w-[3vh]" />
          )}
          <ChevronDown className="h-[2vh] w-[2vh] text-gray-500" />
        </button>
        
        {showVolumeDropdown && (
          <div className="mt-[1vh] w-[20vw] bg-white/85 rounded-[2vh] shadow-xl border border-gray-200 p-[3vh] flex flex-col gap-[2vh] animate-fade-in z-50" role="menu" aria-label="Volume controls">
            <button
              onClick={toggleMute}
              className="w-full text-[2vh] py-[1vh] rounded-[2vh] bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 mb-2"
              aria-label={isMuted ? 'Unmute all audio' : 'Mute all audio'}
              type="button">
              {isMuted ? 'Unmute all audio' : 'Mute all audio'}
            </button>
            <div>
              <label htmlFor="bgm-volume-slider" className="block text-[1.8vh] text-gray-600 mb-[1vh]">Background music volume</label>
              <div className='flex'>
                <input
                  id="bgm-volume-slider"
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  value={bgmVolume}
                  onChange={handleBgmVolumeChange}
                  className="w-full accent-gray-500 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.2vh] focus-visible:rounded-full"
                  aria-valuenow={bgmVolume}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Background music volume"
                  disabled={isMuted}
                />
                <span className="text-[1.8vh] text-gray-700 ml-[1.5vh]">{bgmVolume}%</span>
              </div>
            </div>
            <div>
              <label htmlFor="instructional-volume-slider" className="block text-[1.8vh] text-gray-600 mb-[1vh]">Instructional audio volume</label>
              <div className='flex'>
                <input
                  id="instructional-volume-slider"
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  value={instructionalVolume}
                  onChange={handleInstructionalVolumeChange}
                  className="w-full accent-gray-500 focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.2vh] focus-visible:rounded-full"
                  aria-valuenow={instructionalVolume}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Instructional audio volume"
                  disabled={isMuted}
                />
                <span className="text-[1.8vh] text-gray-700 ml-[1.5vh]">{instructionalVolume}%</span>
              </div>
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