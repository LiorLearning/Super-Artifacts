import { KeyboardEvent, forwardRef } from 'react';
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
  tabIndex?: number;
  ariaLabel?: string;
}

export const Coach2 = forwardRef<HTMLButtonElement, Coach2Props>(function Coach2({ 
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
  tabIndex=1,
  ariaLabel,
}, ref) {
  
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

  // Create educational but non-revealing aria-label or use custom one
  const defaultWordDescription = `${word} - Listen to the word and decide if it starts with the A sound. ${currentWord ? 'Your turn to choose.' : 'Wait for your turn.'}`;
  const finalAriaLabel = ariaLabel || `${defaultWordDescription}. ${currentWord ? 'Click to interact.' : 'Wait for your turn.'}`;

  return (
    <div className="relative h-[34vh] w-[18.5vw] moveicon" style={{ transform: 'translateZ(0)' }}>
      <img src={images.coach} alt={`Train coach carrying the word "${word}" - ${currentWord ? 'ready for interaction' : 'waiting for turn'}`} className="h-full w-full" />

      {!iconDone && (
        <button
          ref={ref}
          onClick={iconClicked ? undefined : onWordClick}
          onKeyDown={handleKeyDown}
        style={{ 
          animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
          filter: `
            ${wrongIconClick ? 'grayscale(100%)' : ''}
            ${!currentWord ? 'opacity(50%) brightness(50%)' : ''}
          `.trim().replace(/\s+/g, ' ')
        }}
          className="focus-coach absolute top-[15%] left-[23%] h-[55%] w-[55%] transition-all duration-500 z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
          aria-label={finalAriaLabel}
          tabIndex={currentWord ? tabIndex : -1}
          disabled={iconClicked || !currentWord}
        >
          <img
            src={iconSrc}
            alt=""
            className="h-full w-full pointer-events-none"
            style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
            role="presentation"
          />
        </button>
      )}

      {iconDone && (
        <div className="absolute top-[15%] left-[23%] h-[55%] w-[55%] transition-all duration-500 z-40 opacity-0">
          <img
            src={iconSrc}
            alt=""
            className="h-full w-full"
            style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
            role="presentation"
          />
        </div>
      )}

      {clickAnimation && (
        <button
          onClick={onWordClick}
          onKeyDown={handleClickKeyDown}
          className="focus-hand absolute top-[45%] left-[40%] h-[50%] w-[50%] z-40 hover:cursor-pointer focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
          aria-label={`Click animation - select ${word}`}
          tabIndex={tabIndex + 1}
        >
          <img src={images.click} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>
      )}
    </div>
  );
}); 