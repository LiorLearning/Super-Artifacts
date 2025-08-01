import { useState } from 'react';
import { Captions } from 'lucide-react';

interface CaptionsControlProps {
  className?: string;
  onCaptionsChange?: (enabled: boolean) => void;
  initialCaptionsEnabled?: boolean;
}

export default function CaptionsControl({ 
  className = '', 
  onCaptionsChange,
  initialCaptionsEnabled = true
}: CaptionsControlProps) {
  const [captionsEnabled, setCaptionsEnabled] = useState(initialCaptionsEnabled);

  const toggleCaptions = () => {
    const newCaptionsEnabled = !captionsEnabled;
    setCaptionsEnabled(newCaptionsEnabled);
    onCaptionsChange?.(newCaptionsEnabled);
  };

  return (
    <div className={`${className}`}>
      {/* Captions Toggle Button */}
      <button
        onClick={toggleCaptions}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleCaptions();
          }
        }}
        className={`hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 border-2 min-w-[24px] min-h-[24px] flex items-center justify-center border-gray-300`}
        aria-label={captionsEnabled ? "Turn off captions" : "Turn on captions"}
        tabIndex={1}
      >
        <Captions size={20} className={`${captionsEnabled ? 'text-blue-500' : 'text-gray-600'}`}/>
      </button>
    </div>
  );
} 