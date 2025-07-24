import { useState, useEffect, KeyboardEvent, useRef } from 'react';
import { Volume2, VolumeX, Music, BookOpen, ChevronDown } from 'lucide-react';

interface AudioControlsProps {
  tabIndex?: number;
  onToggleMute?: () => void;
  isMuted?: boolean;
}

export default function AudioControls({ tabIndex = 2, onToggleMute, isMuted: propIsMuted }: AudioControlsProps) {
  const muteButtonRef = useRef<HTMLButtonElement>(null);

  // Initialize global audio controls if they don't exist
  const initializeGlobalAudioControls = () => {
    if (typeof window !== 'undefined' && !(window as any).globalAudioControls) {
      console.log('🎵 Initializing global audio controls from AudioControls component');
      (window as any).globalAudioControls = {
        musicVolume: 0.2,
        instructionalVolume: 1.0,
        mutedState: false,
        setMusicVolume: (volume: number) => {
          (window as any).globalAudioControls.musicVolume = Math.max(0, Math.min(1, volume));
          console.log('🎵 Music volume set to:', volume);
        },
        setInstructionalVolume: (volume: number) => {
          (window as any).globalAudioControls.instructionalVolume = Math.max(0, Math.min(1, volume));
          console.log('🎵 Instructional volume set to:', volume);
        },
        getMusicVolume: () => (window as any).globalAudioControls.musicVolume,
        getInstructionalVolume: () => (window as any).globalAudioControls.instructionalVolume,
        setMuted: (muted: boolean) => {
          (window as any).globalAudioControls.mutedState = muted;
          console.log('🎵 Muted set to:', muted);
        },
        isMuted: () => (window as any).globalAudioControls.mutedState,
      };
    }
  };

  // Helper function to get global audio controls
  const getGlobalAudioControls = () => {
    initializeGlobalAudioControls();
    return typeof window !== 'undefined' ? (window as any).globalAudioControls : null;
  };

  const [musicVolume, setMusicVolume] = useState(() => {
    const controls = getGlobalAudioControls();
    return controls ? controls.getMusicVolume() : 0.2;
  });
  const [instructionalVolume, setInstructionalVolume] = useState(() => {
    const controls = getGlobalAudioControls();
    return controls ? controls.getInstructionalVolume() : 1.0;
  });
  const [localIsMuted, setLocalIsMuted] = useState(() => {
    const controls = getGlobalAudioControls();
    return controls ? controls.isMuted() : false;
  });
  const [showControls, setShowControls] = useState(false);

  // Use prop mute state if provided, otherwise use local state
  const isMuted = propIsMuted !== undefined ? propIsMuted : localIsMuted;

  useEffect(() => {
    // Ensure global controls are initialized and update them
    const controls = getGlobalAudioControls();
    if (controls) {
      console.log('🎵 AudioControls updating global values:', { musicVolume, instructionalVolume, isMuted });
      controls.setMusicVolume(musicVolume);
      controls.setInstructionalVolume(instructionalVolume);
      controls.setMuted(isMuted);
    }
  }, [musicVolume, instructionalVolume, isMuted]);

  // Auto-focus first control when dropdown opens
  useEffect(() => {
    if (showControls && muteButtonRef.current) {
      // Small delay to ensure the dropdown is fully rendered
      setTimeout(() => {
        muteButtonRef.current?.focus();
      }, 100);
    }
  }, [showControls]);

  const toggleMute = () => {
    if (onToggleMute) {
      onToggleMute(); // Use parent's toggle function
    } else {
      setLocalIsMuted(!localIsMuted); // Fallback to local state
    }
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const handleMuteKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMute();
    }
  };

  const handleToggleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleControls();
    }
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLInputElement>, type: 'music' | 'instructional') => {
    const step = 0.1; // 10% in decimal form
    let newValue = type === 'music' ? musicVolume : instructionalVolume;

    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      newValue = Math.min(1, newValue + step);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      newValue = Math.max(0, newValue - step);
    }

    if (type === 'music') {
      setMusicVolume(newValue);
    } else {
      setInstructionalVolume(newValue);
    }
  };

  return (
    <div className="relative inline-block">
      {/* Main Audio Control Button */}
      <button
        onClick={toggleControls}
        onKeyDown={handleToggleKeyDown}
        className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105 focus-visible:animate-pulse"
        aria-label={showControls ? "Close audio settings" : "Open audio settings"}
        aria-expanded={showControls}
        tabIndex={tabIndex}
      >
        <div className="flex items-center">
          {isMuted ? (
            <VolumeX size={24} className="text-gray-700" />
          ) : (
            <Volume2 size={24} className="text-gray-700" />
          )}
          <ChevronDown size={16} className={`ml-1 text-gray-700 transition-transform duration-200 ${showControls ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Volume Control Panel */}
      {showControls && (
        <div 
          className="absolute top-full right-0 mt-2 bg-white/95 border border-gray-200/60 rounded-lg p-4 shadow-xl transition-all duration-300 min-w-[280px] z-50"
          role="group"
          aria-label="Audio settings"
        >
          
          {/* Quick Mute Toggle */}
          <div className="mb-4 pb-3 border-b border-gray-200">
            <button
              ref={muteButtonRef}
              onClick={toggleMute}
              onKeyDown={handleMuteKeyDown}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-md bg-gray-50 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus-visible:animate-pulse"
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              tabIndex={showControls ? tabIndex + 1 : -1}
            >
              {isMuted ? (
                <>
                  <VolumeX size={20} className="text-red-600" />
                  <span className="text-sm font-medium text-red-600">Unmute Audio</span>
                </>
              ) : (
                <>
                  <Volume2 size={20} className="text-green-600" />
                  <span className="text-sm font-medium text-green-600">Mute Audio</span>
                </>
              )}
            </button>
          </div>
            
          {/* Music Volume Control */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Music size={18} className="text-blue-600 mr-2" />
              <label 
                htmlFor="music-volume" 
                className="text-sm font-medium text-gray-700"
              >
                Background Music
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="music-volume"
                type="range"
                min="0"
                max="100"
                step="10"
                value={Math.round(musicVolume * 100)}
                onChange={(e) => setMusicVolume(parseInt(e.target.value) / 100)}
                onKeyDown={(e) => handleSliderKeyDown(e, 'music')}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 slider"
                aria-label="Background music volume control"
                aria-valuetext={`Background music, current volume is ${Math.round(musicVolume * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? tabIndex + 2 : -1}
              />
              <span 
                className="text-xs text-gray-600 w-8 text-right"
                aria-hidden="true"
              >
                {Math.round(musicVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Instructional Audio Volume Control */}
          <div>
            <div className="flex items-center mb-2">
              <BookOpen size={18} className="text-green-600 mr-2" />
              <label 
                htmlFor="instructional-volume" 
                className="text-sm font-medium text-gray-700"
              >
                Instructional Audio
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="instructional-volume"
                type="range"
                min="0"
                max="100"
                step="10"
                value={Math.round(instructionalVolume * 100)}
                onChange={(e) => setInstructionalVolume(parseInt(e.target.value) / 100)}
                onKeyDown={(e) => handleSliderKeyDown(e, 'instructional')}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 slider"
                aria-label="Instructional audio volume control"
                aria-valuetext={`Instructional audio, current volume is ${Math.round(instructionalVolume * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? tabIndex + 3 : -1}
              />
              <span 
                className="text-xs text-gray-600 w-8 text-right"
                aria-hidden="true"
              >
                {Math.round(instructionalVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-3 text-xs text-gray-500 border-t pt-2">
            Use arrow keys to adjust sliders
          </div>
        </div>
      )}

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-webkit-slider-thumb:hover {
          background: #db2777;
          transform: scale(1.1);
        }

        .slider::-webkit-slider-thumb:focus-visible {
          outline: none;
          box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.3);
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb:hover {
          background: #db2777;
        }

        .slider::-moz-range-track {
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
} 