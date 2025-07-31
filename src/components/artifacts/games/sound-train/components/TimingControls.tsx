import { KeyboardEvent } from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';

interface TimingControlsProps {
  isPaused: boolean;
  onPause: () => void;
  onPlay: () => void;
  onNext: () => void;
  canGoNext: boolean;
  tabIndex?: number;
}

export default function TimingControls({ 
  isPaused, 
  onPause, 
  onPlay, 
  onNext, 
  canGoNext,
  tabIndex = 7
}: TimingControlsProps) {

  const handlePausePlayClick = () => {
    if (isPaused) {
      onPlay();
    } else {
      onPause();
    }
  };

  const handlePausePlayKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePausePlayClick();
    }
  };

  const handleNextKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <div className="timing-controls-group flex gap-2">
      {/* Pause/Play Button */}
      <button
        onClick={handlePausePlayClick}
        onKeyDown={handlePausePlayKeyDown}
        className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105 focus-visible:animate-pulse"
        aria-label={isPaused ? "Resume game" : "Pause game"}
        tabIndex={tabIndex}
      >
        {isPaused ? (
          <Play size={24} className="text-green-600" />
        ) : (
          <Pause size={24} className="text-gray-700" />
        )}
      </button>

      {/* Skip/Next Button - only show when paused */}
      {isPaused && canGoNext && (
        <button
          onClick={onNext}
          onKeyDown={handleNextKeyDown}
          className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105 focus-visible:animate-pulse"
          aria-label="Skip to next step"
          tabIndex={tabIndex + 3}
        >
          <SkipForward size={24} className="text-blue-600" />
        </button>
      )}
    </div>
  );
} 