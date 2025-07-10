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
      <img src={images.coach} alt="coach" className="h-full w-full" />

      <img
        src={iconSrc}
        alt={iconAlt}
        style={{ 
          animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
          filter: `
            ${wrongIconClick ? 'grayscale(100%)' : ''}
            ${!currentWord ? 'opacity(50%) brightness(50%)' : ''}
          `.trim().replace(/\s+/g, ' ')
        }}
        className={`absolute top-[20%] left-[28%] h-[45%] w-[45%] transition-all duration-500 z-40 ${iconDone ? 'opacity-0' : 'hover:cursor-pointer'} `}
        onClick={iconClicked  ? undefined : onWordClick}
      />
      {clickAnimation && <img src={images.click}  onClick={onWordClick} alt="click" className="absolute top-[50%] left-[45%] h-[40%] w-[40%] z-40 hover:cursor-pointer" />}
    </div>
  );
} 