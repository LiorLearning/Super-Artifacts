import { useState, useEffect, KeyboardEvent, useRef } from 'react';
import { Subtitles, Type, Palette, Eye, ChevronDown } from 'lucide-react';

interface CaptionControlsProps {
  tabIndex?: number;
  enabled: boolean;
  onToggle: () => void;
}

export default function CaptionControls({ tabIndex = 6, enabled, onToggle }: CaptionControlsProps) {
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Initialize global caption controls if they don't exist
  const initializeGlobalCaptionControls = () => {
    if (typeof window !== 'undefined' && !(window as any).globalCaptionControls) {
      console.log('📝 Initializing global caption controls from CaptionControls component');
      (window as any).globalCaptionControls = {
        textSize: 1.0, // 1.0 = 100%, range 0.5 to 2.0
        textColor: 'white', // 'red', 'white', 'yellow'
        opacity: 0.9, // 0.0 to 1.0
        setTextSize: (size: number) => {
          (window as any).globalCaptionControls.textSize = Math.max(0.5, Math.min(2.0, size));
          console.log('📝 Caption text size set to:', size);
          // Apply to any existing caption elements
          applyCaptionStyles();
        },
        setTextColor: (color: string) => {
          (window as any).globalCaptionControls.textColor = color;
          console.log('📝 Caption text color set to:', color);
          applyCaptionStyles();
        },
        setOpacity: (opacity: number) => {
          (window as any).globalCaptionControls.opacity = Math.max(0, Math.min(1, opacity));
          console.log('📝 Caption opacity set to:', opacity);
          applyCaptionStyles();
        },
        getTextSize: () => (window as any).globalCaptionControls.textSize,
        getTextColor: () => (window as any).globalCaptionControls.textColor,
        getOpacity: () => (window as any).globalCaptionControls.opacity,
      };
    }
  };

  // Apply caption styles to existing caption elements
  const applyCaptionStyles = () => {
    if (typeof window === 'undefined') return;
    
    const controls = (window as any).globalCaptionControls;
    if (!controls) return;

    // Find all caption elements and apply styles
    const captionElements = document.querySelectorAll('.caption-text, [data-caption="true"]');
    captionElements.forEach((element: any) => {
      if (element) {
        const fontSize = `${controls.textSize * 16}px`; // Use pixel size like CaptionDisplay
        const color = controls.textColor;
        const opacity = controls.opacity;
        
        element.style.setProperty('font-size', fontSize, 'important');
        element.style.setProperty('color', color, 'important');
        element.style.setProperty('opacity', opacity.toString(), 'important');
        
        // Add text shadow for better readability
        if (color === 'white') {
          element.style.setProperty('text-shadow', '2px 2px 4px rgba(0,0,0,0.8)', 'important');
        } else if (color === 'yellow') {
          element.style.setProperty('text-shadow', '2px 2px 4px rgba(0,0,0,0.6)', 'important');
        } else if (color === 'red') {
          element.style.setProperty('text-shadow', '2px 2px 4px rgba(0,0,0,0.7)', 'important');
        }
      }
    });

    // Notify all caption components to re-render
    if ((window as any).captionStyleChangeListeners) {
      (window as any).captionStyleChangeListeners.forEach((listener: () => void) => {
        listener();
      });
    }
  };

  // Helper function to get global caption controls
  const getGlobalCaptionControls = () => {
    initializeGlobalCaptionControls();
    return typeof window !== 'undefined' ? (window as any).globalCaptionControls : null;
  };

  const [textSize, setTextSize] = useState(() => {
    const controls = getGlobalCaptionControls();
    return controls ? controls.getTextSize() : 1.0;
  });
  const [textColor, setTextColor] = useState(() => {
    const controls = getGlobalCaptionControls();
    return controls ? controls.getTextColor() : 'white';
  });
  const [opacity, setOpacity] = useState(() => {
    const controls = getGlobalCaptionControls();
    return controls ? controls.getOpacity() : 0.9;
  });
  // Initialize global dropdown controls if they don't exist
  const initializeGlobalDropdownControls = () => {
    if (typeof window !== 'undefined' && !(window as any).globalDropdownControls) {
      console.log('🎛️ Initializing global dropdown controls from CaptionControls component');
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
    return controls ? controls.isOpen('caption') : false;
  });

  useEffect(() => {
    // Ensure global controls are initialized and update them
    const controls = getGlobalCaptionControls();
    if (controls) {
      console.log('📝 CaptionControls updating global values:', { textSize, textColor, opacity });
      controls.setTextSize(textSize);
      controls.setTextColor(textColor);
      controls.setOpacity(opacity);
    }
  }, [textSize, textColor, opacity]);

  useEffect(() => {
    // Listen for dropdown state changes
    const updateDropdownState = () => {
      const controls = getGlobalDropdownControls();
      if (controls) {
        const isOpen = controls.isOpen('caption');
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
    if (showControls && toggleButtonRef.current) {
      // Small delay to ensure the dropdown is fully rendered
      setTimeout(() => {
        toggleButtonRef.current?.focus();
      }, 100);
    }
  }, [showControls]);

  const toggleControls = () => {
    const controls = getGlobalDropdownControls();
    if (controls) {
      if (showControls) {
        controls.closeDropdown();
      } else {
        controls.openDropdown('caption');
      }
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

  const handleCaptionToggleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLInputElement>, type: 'size' | 'opacity') => {
    const step = type === 'size' ? 0.1 : 0.05; // Different steps for different controls
    let newValue = type === 'size' ? textSize : opacity;

    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      newValue = type === 'size' ? Math.min(2.0, newValue + step) : Math.min(1.0, newValue + step);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      newValue = type === 'size' ? Math.max(0.5, newValue - step) : Math.max(0.0, newValue - step);
    }

    if (type === 'size') {
      setTextSize(newValue);
    } else {
      setOpacity(newValue);
    }
  };

  const colorOptions = [
    { value: 'white', label: 'White', color: '#ffffff', bgColor: 'bg-white', textColor: 'text-gray-800' },
    { value: 'yellow', label: 'Yellow', color: '#fbbf24', bgColor: 'bg-yellow-400', textColor: 'text-gray-800' },
    { value: 'red', label: 'Red', color: '#ef4444', bgColor: 'bg-red-500', textColor: 'text-white' }
  ];

  return (
    <div className="relative inline-block">
      {/* Main Caption Control Button */}
      <button
        onClick={toggleControls}
        onKeyDown={handleToggleKeyDown}
        className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-lg p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:scale-105"
        aria-label={showControls ? "Close caption settings" : "Open caption settings"}
        aria-expanded={showControls}
        tabIndex={tabIndex}
      >
        <div className="flex items-center">
          <Subtitles size={24} className={enabled ? "text-blue-600" : "text-gray-700"} />
          <ChevronDown size={16} className={`ml-1 text-gray-700 transition-transform duration-200 ${showControls ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Caption Control Panel */}
      {showControls && (
        <div 
          className="absolute top-full right-0 mt-2 bg-white/95 border border-gray-200/60 rounded-lg p-4 shadow-xl transition-all duration-300 min-w-[300px] z-50"
          role="group"
          aria-label="Caption settings"
        >
          
          {/* Caption Enable/Disable Toggle */}
          <div className="mb-4 pb-3 border-b border-gray-200">
            <button
              ref={toggleButtonRef}
              onClick={onToggle}
              onKeyDown={handleCaptionToggleKeyDown}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-md bg-gray-50 hover:bg-gray-100 transition-colors"
              aria-label={enabled ? "Disable captions" : "Enable captions"}
              tabIndex={showControls ? tabIndex + 1 : -1}
            >
              <Subtitles size={20} className={enabled ? "text-blue-600" : "text-gray-600"} />
              <span className={`text-sm font-medium ${enabled ? "text-blue-600" : "text-gray-600"}`}>
                {enabled ? "Captions On" : "Captions Off"}
              </span>
            </button>
          </div>
            
          {/* Text Size Control */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Type size={18} className="text-purple-600 mr-2" />
              <label 
                htmlFor="text-size" 
                className="text-sm font-medium text-gray-700"
              >
                Text Size
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="text-size"
                type="range"
                min="50"
                max="200"
                step="10"
                value={Math.round(textSize * 100)}
                onChange={(e) => setTextSize(parseInt(e.target.value) / 100)}
                onKeyDown={(e) => handleSliderKeyDown(e, 'size')}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none slider"
                aria-label="Caption text size control"
                aria-valuetext={`Text size, current size is ${Math.round(textSize * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? tabIndex + 2 : -1}
              />
              <span 
                className="text-xs text-gray-600 w-10 text-right"
                aria-hidden="true"
              >
                {Math.round(textSize * 100)}%
              </span>
            </div>
          </div>

          {/* Text Color Control */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Palette size={18} className="text-indigo-600 mr-2" />
              <label className="text-sm font-medium text-gray-700">
                Text Color
              </label>
            </div>
            <div className="flex space-x-2">
              {colorOptions.map((color, index) => (
                <button
                  key={color.value}
                  onClick={() => setTextColor(color.value)}
                  className={`flex-1 py-2 px-3 rounded-md border-2 transition-all duration-200 focus:outline-none ${
                    textColor === color.value 
                      ? `${color.bgColor} ${color.textColor} border-gray-400 shadow-md` 
                      : `bg-gray-50 text-gray-700 border-gray-200 hover:${color.bgColor} hover:${color.textColor}`
                  }`}
                  aria-label={`Set caption color to ${color.label}`}
                  aria-pressed={textColor === color.value}
                  tabIndex={showControls ? tabIndex + 3 + index : -1}
                >
                  <span className="text-xs font-medium">{color.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Control */}
          <div>
            <div className="flex items-center mb-2">
              <Eye size={18} className="text-teal-600 mr-2" />
              <label 
                htmlFor="caption-opacity" 
                className="text-sm font-medium text-gray-700"
              >
                Opacity
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                id="caption-opacity"
                type="range"
                min="0"
                max="100"
                step="5"
                value={Math.round(opacity * 100)}
                onChange={(e) => setOpacity(parseInt(e.target.value) / 100)}
                onKeyDown={(e) => handleSliderKeyDown(e, 'opacity')}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none slider"
                aria-label="Caption opacity control"
                aria-valuetext={`Caption opacity, current opacity is ${Math.round(opacity * 100)}%, press arrow keys to change`}
                tabIndex={showControls ? tabIndex + 6 : -1}
              />
              <span 
                className="text-xs text-gray-600 w-8 text-right"
                aria-hidden="true"
              >
                {Math.round(opacity * 100)}%
              </span>
            </div>
          </div>

        </div>
      )}

      {/* Custom Caption Controls Styles */}
      <style jsx global>{`
        /* Pink focus for main caption control button */
        .control-button:focus,
        .control-button:focus-visible {
          outline: 3px solid #f24574 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
          box-shadow: none !important;
          -webkit-focus-ring-color: transparent !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        
        /* Blue focus for dropdown caption control buttons */
        button[aria-label*="caption"]:focus,
        button[aria-label*="Caption"]:focus,
        button[aria-label*="Disable captions"]:focus,
        button[aria-label*="Enable captions"]:focus,
        button[aria-label*="settings"]:focus,
        button[aria-label*="Set caption color"]:focus,
        button[aria-label*="caption"]:focus-visible,
        button[aria-label*="Caption"]:focus-visible,
        button[aria-label*="Disable captions"]:focus-visible,
        button[aria-label*="Enable captions"]:focus-visible,
        button[aria-label*="settings"]:focus-visible,
        button[aria-label*="Set caption color"]:focus-visible {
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