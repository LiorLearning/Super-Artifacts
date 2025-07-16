import { KeyboardEvent } from 'react';
import { images } from '../utils/image';

// New Coach component for Step0 with complex interaction logic
interface Coach2Props {
  word: string;
  iconSrc: string;
  iconAlt: string;
  onWordClick?: () => void;
  highlightIcon?: boolean;
  currentWord?: boolean;
  wrongIconClick?: boolean;
  iconDone?: boolean;
  clickAnimation?: boolean;
  iconClicked?: boolean;  
}

export function Coach2({ 
  word, 
  iconSrc, 
  iconAlt, 
  iconDone=false, 
  onWordClick=()=>{},
  highlightIcon=false,
  currentWord=true,
  wrongIconClick=false,
  clickAnimation=false,   
  iconClicked=false,
}: Coach2Props) {
  
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!iconClicked && currentWord) {
        onWordClick();
      }
    }
  };

  const handleClickKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onWordClick();
    }
  };

  // Create educational but non-revealing aria-label
  const wordDescription = `${word} - Listen to the word and decide if it starts with the A sound. ${currentWord ? 'Your turn to choose.' : 'Wait for your turn.'}`;

  return (
    <div className="relative h-[35vh] w-[19vw] moveicon" style={{ transform: 'translateZ(0)' }}>
      <img src={images.coach} alt={`Train coach carrying the word "${word}" - ${currentWord ? 'ready for interaction' : 'waiting for turn'}`} className="h-full w-full" />

      {!iconDone && (
        <button
          onClick={iconClicked ? undefined : onWordClick}
          onKeyDown={handleKeyDown}
        style={{ 
          animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
          filter: `
            ${wrongIconClick ? 'grayscale(100%)' : ''}
            ${!currentWord ? 'opacity(50%) brightness(50%)' : ''}
          `.trim().replace(/\s+/g, ' ')
        }}
          className="focus-coach absolute top-[20%] left-[28%] h-[45%] w-[45%] transition-all duration-500 z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-black focus:ring-offset-2 focus:ring-offset-white/80 bg-transparent border-none p-0 focus-visible:animate-pulse"
          aria-label={`${wordDescription}. ${currentWord ? 'Click to interact.' : 'Wait for your turn.'}`}
          tabIndex={currentWord ? 1 : -1}
          disabled={iconClicked || !currentWord}
        >
          <img
            src={iconSrc}
            alt=""
            className="h-full w-full pointer-events-none"
            role="presentation"
          />
        </button>
      )}

      {iconDone && (
        <div className="absolute top-[20%] left-[28%] h-[45%] w-[45%] transition-all duration-500 z-40 opacity-0">
          <img
            src={iconSrc}
            alt=""
            className="h-full w-full"
            role="presentation"
          />
        </div>
      )}

      {clickAnimation && (
        <button
          onClick={onWordClick}
          onKeyDown={handleClickKeyDown}
          className="focus-hand absolute top-[50%] left-[45%] h-[40%] w-[40%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-black focus:ring-offset-2 focus:ring-offset-white/90 bg-transparent border-none p-0 focus-visible:animate-pulse"
          aria-label={`Click animation - select ${word}`}
          tabIndex={1}
        >
          <img src={images.click} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>
      )}
    </div>
  );
} 