import { KeyboardEvent } from 'react';
import { Subtitles } from 'lucide-react';

interface CaptionToggleProps {
  enabled: boolean;
  onToggle: () => void;
  tabIndex?: number;
}

export default function CaptionToggle({ enabled, onToggle, tabIndex = 6 }: CaptionToggleProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <button
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105 focus-visible:animate-pulse"
      aria-label={enabled ? "Hide captions" : "Show captions"}
      aria-pressed={enabled}
      tabIndex={tabIndex}
    >
      <Subtitles size={24} className={enabled ? "text-blue-600" : "text-gray-700"} />
    </button>
  );
} 