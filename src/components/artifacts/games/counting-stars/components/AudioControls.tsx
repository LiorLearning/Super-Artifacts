import { useState, useEffect, KeyboardEvent, useRef } from 'react';
import { Volume2, VolumeX, Music, MessageCircle, ChevronDown } from 'lucide-react';
import { sounds } from '../utils/sound';

interface AudioControlsProps {
  tabIndex?: number;
  onToggleMute?: () => void;
  isMuted?: boolean;
}

export default function AudioControls({ tabIndex = 2, onToggleMute, isMuted: propIsMuted }: AudioControlsProps) {
  const muteButtonRef = useRef<HTMLButtonElement>(null);

  // Helper function to get global audio controls
  const getGlobalAudioControls = () => {
    return typeof window !== 'undefined' ? (window as any).globalAudioControls : null;
  };

  const [musicVolume, setMusicVolume] = useState(() => {
    const controls = getGlobalAudioControls();
    const volume = controls ? controls.getMusicVolume() : sounds.getBgmVolume();
    console.log('🎵 Initial music volume:', volume);
    return volume;
  });
  const [narrationVolume, setNarrationVolume] = useState(() => {
    const controls = getGlobalAudioControls();
    const volume = controls ? controls.getNarrationVolume() : sounds.getNarrationVolume();
    console.log('🗣️ Initial narration volume:', volume);
    return volume;
  });
  const [localIsMuted, setLocalIsMuted] = useState(() => {
    const controls = getGlobalAudioControls();
    return controls ? controls.isMuted() : sounds.isMuted();
  });
  // Initialize global dropdown controls if they don't exist
  const initializeGlobalDropdownControls = () => {
    if (typeof window !== 'undefined' && !(window as any).globalDropdownControls) {
      console.log('🎛️ Initializing global dropdown controls from AudioControls component');
      (window as any).globalDropdownControls = {
        currentOpenDropdown: null, // 'caption' | 'audio' | null
        openDropdown: (type: string) => {
          (window as any).globalDropdownControls.currentOpenDropdown = type;
          // Trigger update in all components
          if ((window as any).dropdownChangeListeners) {
            (window as any).dropdownChangeListeners.forEach((listener: () => void) => {
              listener();
            });
          }
        },
        closeDropdown: () => {
          (window as any).globalDropdownControls.currentOpenDropdown = null;
          // Trigger update in all components
          if ((window as any).dropdownChangeListeners) {
            (window as any).dropdownChangeListeners.forEach((listener: () => void) => {
              listener();
            });
          }
        },
        isOpen: (type: string) => (window as any).globalDropdownControls.currentOpenDropdown === type,
      };
      
      // Initialize listeners array if it doesn't exist
      if (!(window as any).dropdownChangeListeners) {
        (window as any).dropdownChangeListeners = [];
      }
    }
  };

  // Helper function to get global dropdown controls
  const getGlobalDropdownControls = () => {
    initializeGlobalDropdownControls();
    return typeof window !== 'undefined' ? (window as any).globalDropdownControls : null;
  };

  const [showControls, setShowControls] = useState(() => {
    const controls = getGlobalDropdownControls();
    return controls ? controls.isOpen('audio') : false;
  });

  // Use prop mute state if provided, otherwise use local state
  const isMuted = propIsMuted !== undefined ? propIsMuted : localIsMuted;

  useEffect(() => {
    // Ensure global controls are initialized and update them
    const controls = getGlobalAudioControls();
    if (controls) {
      console.log('🎵 AudioControls updating global values:', { musicVolume, narrationVolume, isMuted });
      controls.setMusicVolume(musicVolume);
      controls.setNarrationVolume(narrationVolume);
      controls.setMuted(isMuted);
    }
  }, [musicVolume, narrationVolume, isMuted]);

  useEffect(() => {
    // Listen for dropdown state changes
    const updateDropdownState = () => {
      const controls = getGlobalDropdownControls();
      if (controls) {
        const isOpen = controls.isOpen('audio');
        setShowControls(isOpen);
      }
    };

    // Add listener
    if (typeof window !== 'undefined') {
      if (!(window as any).dropdownChangeListeners) {
        (window as any).dropdownChangeListeners = [];
      }
      (window as any).dropdownChangeListeners.push(updateDropdownState);
    }

    // Cleanup on unmount
    return () => {
      if (typeof window !== 'undefined' && (window as any).dropdownChangeListeners) {
        const index = (window as any).dropdownChangeListeners.indexOf(updateDropdownState);
        if (index > -1) {
          (window as any).dropdownChangeListeners.splice(index, 1);
        }
      }
    };
  }, []);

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
    const controls = getGlobalDropdownControls();
    if (controls) {
      if (showControls) {
        controls.closeDropdown();
      } else {
        controls.openDropdown('audio');
      }
    }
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
    } else if (e.key === 'Escape' && showControls) {
      e.preventDefault();
      const controls = getGlobalDropdownControls();
      if (controls) {
        controls.closeDropdown();
      }
    }
  };

  const handleMusicSliderKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const step = 0.1; // 10% in decimal form
    let newValue = musicVolume;

    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      newValue = Math.min(1, newValue + step);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      newValue = Math.max(0, newValue - step);
    }

    setMusicVolume(newValue);
  };

  const handleNarrationSliderKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const step = 0.1; // 10% in decimal form
    let newValue = narrationVolume;

    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      newValue = Math.min(1, newValue + step);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      newValue = Math.max(0, newValue - step);
    }

    setNarrationVolume(newValue);
  };

  return (
    <div className="relative inline-block">
      {/* Main Audio Control Button */}
      <button
        onClick={toggleControls}
        onKeyDown={handleToggleKeyDown}
        className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-lg p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:scale-105"
        aria-label={showControls ? "Close audio settings" : "Open audio settings"}
        aria-expanded={showControls}
        tabIndex={getGlobalDropdownControls()?.isOpen('caption') && !showControls ? tabIndex + 6 : tabIndex}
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
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-md bg-gray-50 hover:bg-gray-100 transition-colors"
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              tabIndex={showControls ? (getGlobalDropdownControls()?.isOpen('caption') ? tabIndex + 6 + 1 : tabIndex + 1) : -1}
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
                onChange={(e) => {
                  const newVolume = parseInt(e.target.value) / 100;
                  console.log('🎵 Slider changed to:', newVolume);
                  setMusicVolume(newVolume);
                }}
                onKeyDown={handleMusicSliderKeyDown}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none slider"
                aria-label="Background music volume control"
                aria-valuetext={`Background music, current volume is ${Math.round(musicVolume * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? (getGlobalDropdownControls()?.isOpen('caption') ? tabIndex + 6 + 2 : tabIndex + 2) : -1}
              />
              <span 
                className="text-xs text-gray-600 w-8 text-right"
                aria-hidden="true"
              >
                {Math.round(musicVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Narration Volume Control */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <MessageCircle size={18} className="text-purple-600 mr-2" />
              <label 
                htmlFor="narration-volume" 
                className="text-sm font-medium text-gray-700"
              >
                Narration & Voice
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="narration-volume"
                type="range"
                min="0"
                max="100"
                step="10"
                value={Math.round(narrationVolume * 100)}
                onChange={(e) => {
                  const newVolume = parseInt(e.target.value) / 100;
                  console.log('🗣️ Narration slider changed to:', newVolume);
                  setNarrationVolume(newVolume);
                }}
                onKeyDown={handleNarrationSliderKeyDown}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none slider"
                aria-label="Narration volume control"
                aria-valuetext={`Narration and voice, current volume is ${Math.round(narrationVolume * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? (getGlobalDropdownControls()?.isOpen('caption') ? tabIndex + 6 + 3 : tabIndex + 3) : -1}
              />
              <span 
                className="text-xs text-gray-600 w-8 text-right"
                aria-hidden="true"
              >
                {Math.round(narrationVolume * 100)}%
              </span>
            </div>
          </div>

        </div>
      )}

      {/* Custom Audio Controls Styles */}
      <style jsx global>{`
        /* Pink focus for main audio control button */
        .control-button:focus,
        .control-button:focus-visible {
          outline: 3px solid #f24574 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
          box-shadow: none !important;
          -webkit-focus-ring-color: transparent !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        
        /* Blue focus for dropdown audio control buttons */
        button[aria-label*="audio"]:focus,
        button[aria-label*="Audio"]:focus,
        button[aria-label*="Mute"]:focus,
        button[aria-label*="Unmute"]:focus,
        button[aria-label*="settings"]:focus,
        button[aria-label*="audio"]:focus-visible,
        button[aria-label*="Audio"]:focus-visible,
        button[aria-label*="Mute"]:focus-visible,
        button[aria-label*="Unmute"]:focus-visible,
        button[aria-label*="settings"]:focus-visible {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
          box-shadow: none !important;
          -webkit-focus-ring-color: transparent !important;
          -webkit-tap-highlight-color: transparent !important;
        }

        .slider:focus {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
        }

        .slider:focus-visible {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
        }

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
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3);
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