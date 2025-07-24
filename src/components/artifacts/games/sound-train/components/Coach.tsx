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
  return (
    <div className="relative h-[35vh] w-[19vw] moveicon" style={{ transform: 'translateZ(0)' }}>
      <img src={images.coach} alt="coach" className="h-full w-full" draggable={false} />

      <button
        type="button"
        aria-label={iconAlt}
        disabled={iconDone || iconClicked}
        onClick={iconClicked ? undefined : onWordClick}
        className={`
          absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 p-0 m-0 border-none bg-transparent
          focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[0.7vh] focus:rounded-[1vh]
          transition-all duration-500
          ${iconDone ? 'opacity-0 pointer-events-none' : 'hover:cursor-pointer'}
        `}
        style={{
          animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
          filter: `
            ${wrongIconClick ? 'grayscale(100%)' : ''}
            ${!currentWord ? 'opacity(50%) brightness(50%)' : ''}
          `.trim().replace(/\s+/g, ' ')
        }}
        tabIndex={(currentWord) ? 0 : -1}
      >
        <img
          src={iconSrc}
          alt={iconAlt}
          className="h-full w-full"
          draggable={false}
          aria-hidden="true"
        />
      </button>
      {clickAnimation && <img src={images.click}  onClick={onWordClick} alt="click" className="absolute top-[50%] left-[45%] h-[40%] w-[40%] z-40 hover:cursor-pointer" draggable={false} />}
    </div>
  );
} 