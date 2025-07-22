import { KeyboardEvent } from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';

interface TimingControlsProps {
  isPaused: boolean;
  onPause: () => void;
  onPlay: () => void;
  onNext: () => void;
  canGoNext: boolean;
}

export default function TimingControls({ 
  isPaused, 
  onPause, 
  onPlay, 
  onNext, 
  canGoNext 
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
      {/* Status Information - Screen Reader Only */}
      <div id="timing-status" className="sr-only" aria-live="polite">
        Game is currently {isPaused ? 'paused' : 'playing'}
        {canGoNext && '. You can skip to the next step.'}
      </div>

      {/* Pause/Play Button - styled exactly like mute/caption buttons */}
      <button
        onClick={handlePausePlayClick}
        onKeyDown={handlePausePlayKeyDown}
        className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105"
        aria-label={isPaused ? "Resume game audio and animations" : "Pause game audio and animations"}
        aria-describedby="timing-status"
        tabIndex={3}
      >
        {isPaused ? (
          <Play size={24} className="text-green-600" />
        ) : (
          <Pause size={24} className="text-gray-700" />
        )}
      </button>

      {/* Skip/Next Button - only show when paused - styled like other buttons */}
      {isPaused && canGoNext && (
        <button
          onClick={onNext}
          onKeyDown={handleNextKeyDown}
          className="control-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105"
          aria-label="Go to next step"
          tabIndex={4}
        >
          <SkipForward size={24} className="text-green-600" />
        </button>
      )}
    </div>
  );
} 