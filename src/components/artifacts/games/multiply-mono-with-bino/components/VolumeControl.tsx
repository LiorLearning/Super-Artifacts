import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { useAudioContext } from '@/components/utils/eleven_labs_v2';

interface VolumeControlProps {
  className?: string;
  onVolumeChange?: (volume: number) => void;
}

export default function VolumeControl({
  className = '',
  onVolumeChange
}: VolumeControlProps) {
  const { setVolume, getVolume } = useAudioContext();
  const [volumeLevel, setVolumeLevel] = useState(1.0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize volume from audio context
    setVolumeLevel(getVolume());
  }, [getVolume]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleMute = () => {
    const newVolume = volumeLevel === 0.0 ? 1.0 : 0.0;
    setVolumeLevel(newVolume);
    setVolume(newVolume);
    onVolumeChange?.(newVolume);
  };

  const handleVolumeChange = (value: number) => {
    const newVolume = value / 100; // Convert percentage to 0-1 range
    setVolumeLevel(newVolume);
    setVolume(newVolume);
    onVolumeChange?.(newVolume);
  };

  const getVolumeIcon = () => {
    if (volumeLevel === 0.0) return <VolumeX size={20} className="text-red-500" />;
    return <Volume2 size={20} />;
  };

  return (
    <div className={`relative ${className}`} ref={menuRef} style={{ fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
      {/* Volume Button with Arrow */}
      <button
        onClick={toggleMenu}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
          }
        }}
        
        className="hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 border-2 min-w-[24px] min-h-[24px] flex items-center justify-center border-gray-300"
        aria-label="Volume controls"
        tabIndex={1}
      >
        <div className="flex items-center gap-1">
          {getVolumeIcon()}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-[#fcfdfd] border border-gray-300 rounded-lg shadow-lg p-4 z-50">
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleMute}
            className="w-full text-center font-medium px-3 py-2 border bg-white border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {volumeLevel === 0.0 ? 'Unmute Audio' : 'Mute Audio'}
          </button>

          {/* Volume Slider */}
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Volume</h3>
            <div className="flex items-center justify-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                step="10"
                value={Math.round(volumeLevel * 100)}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer border-1 border-gray-300 slider-thumb"
              />
              <span className="text-sm text-gray-600 min-w-[3rem]">{Math.round(volumeLevel * 100)}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Custom slider styles */}
      <style jsx>{`
         .slider-thumb::-webkit-slider-thumb {
           appearance: none;
           height: 18px;
           width: 18px;
           border-radius: 50%;
           background: #6b7280;
           cursor: pointer;
           border: 2px solid #ffffff;
           box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
         }
         
         .slider-thumb::-moz-range-thumb {
           height: 18px;
           width: 18px;
           border-radius: 50%;
           background: #6b7280;
           cursor: pointer;
           border: 2px solid #ffffff;
           box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
         }
       `}</style>
    </div>
  );
} 