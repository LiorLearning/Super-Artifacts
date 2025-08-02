import { useState, useEffect, useRef } from 'react';
import { Captions, CaptionsOff, ChevronDown } from 'lucide-react';

interface CaptionSettings {
  enabled: boolean;
  size: number; // 50 to 150 (percentage)
  color: 'white' | 'red' | 'yellow';
}

interface CaptionsControlProps {
  enabled: boolean;
  onSettingsChange?: (settings: CaptionSettings) => void;
}

export default function CaptionsControl({ enabled, onSettingsChange }: CaptionsControlProps) {
  const [settings, setSettings] = useState<CaptionSettings>({
    enabled: enabled,
    size: 100,
    color: 'white'
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Update settings when enabled prop changes
  useEffect(() => {
    setSettings(prev => ({ ...prev, enabled }));
  }, [enabled]);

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

  const updateSettings = (newSettings: Partial<CaptionSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    if (onSettingsChange) {
      onSettingsChange(updatedSettings);
    }
  };

  const toggleCaptions = () => {
    updateSettings({ enabled: !enabled });
  };

  const handleSizeChange = (size: number) => {
    updateSettings({ size });
  };

  const handleColorChange = (color: 'white' | 'red' | 'yellow') => {
    updateSettings({ color });
  };



  const getColorStyles = (color: string) => {
    switch (color) {
      case 'white': return 'text-white';
      case 'red': return 'text-red-500';
      case 'yellow': return 'text-yellow-400';
      default: return 'text-white';
    }
  };

  return (
    <div className={`relative`} ref={menuRef} style={{ fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
      {/* Caption Button with Arrow */}
      <button
        onClick={toggleMenu}
        tabIndex={2}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
          }
        }}
        className="hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 border-2 min-w-[24px] min-h-[24px] flex items-center justify-center border-gray-300"
        aria-label="Caption controls">
        <div className="flex items-center gap-1">
          {enabled ? (
            <Captions size={20} className="text-blue-600" />
          ) : (
            <CaptionsOff size={20} className="text-red-500" />
          )}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-[#fcfdfd] border-2 border-gray-200 rounded-lg shadow-lg p-4 z-50">
          {/* Caption On/Off Toggle */}
          <button
            onClick={toggleCaptions}
            tabIndex={2}
            className="w-full text-center font-medium px-3 py-2 border bg-white border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {enabled ? 'Turn Off Captions' : 'Turn On Captions'}
          </button>

          {/* Caption Size */}
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Caption Size</h3>
            <div className="flex items-center justify-center gap-3">
              <input
                type="range"
                tabIndex={2}
                min="50"
                max="150"
                step="5"
                value={settings.size}
                onChange={(e) => handleSizeChange(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer border-1 border-gray-300 slider-thumb"
              />
              <span className="text-sm text-gray-600">{settings.size}%</span>
            </div>
          </div>

          {/* Caption Color */}
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Caption Color</h3>
            <div className="flex gap-2">
              {(['white', 'red', 'yellow'] as const).map((color) => (
                <button
                  key={color}
                  tabIndex={2}
                  onClick={() => handleColorChange(color)}
                  className={`flex-1 px-3 py-2 text-sm bg-black/80 rounded-lg transition-all duration-200 ${
                    settings.color === color
                      ? 'border-blue-500 border-4 scale-105'
                      : 'border-gray-600 border-2 hover:border-gray-400'
                  } ${getColorStyles(color)}`}
                >
                  Abcd
                </button>
              ))}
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

export type { CaptionSettings };