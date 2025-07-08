import { images } from '../utils/image';

interface CoachProps {
  word: string;
  iconSrc: string;
  iconAlt: string;
  showCallout: boolean;
  moveIcon: boolean;
  onWordClick: () => void;
  cross?: boolean;
  showCrossButton?: boolean;
  onCrossClick?: () => void;
  highlightCross?: boolean;
  highlightIcon?: boolean;
}

export default function Coach({ 
  word, 
  iconSrc, 
  iconAlt, 
  showCallout, 
  moveIcon, 
  onWordClick,
  cross,
  showCrossButton,
  onCrossClick,
  highlightCross,
  highlightIcon
}: CoachProps) {
  return (
    <div className="relative h-[40vh] w-[19vw] -mb-[1vh]">
      <img src={images.coach} alt="coach" className="h-full w-auto" />

      <img
        src={iconSrc}
        alt={iconAlt}
        style={{ animation: moveIcon ? 'moveicon 1.5s ease-in-out 1' : showCallout && highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
        className={`absolute top-[18%] left-[18%] z-40 h-[50%] w-[65%] ${moveIcon ? 'opacity-0' : 'hover:cursor-pointer'} `}
        onClick={onWordClick}
      />

      {/* <div style={{ backgroundImage: `url(${images.callout})`, backgroundSize: '100% 100%' }} className={`absolute z-50 top-[-30%] left-0 h-[12vh] min-w-[60%]  px-[12%] flex justify-center items-center text-[2.5vh] text-center font-bold pb-[1vh] transition-opacity duration-1000 ${showCallout ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-[#6f2a14] w-auto">{word}, it starts with /ā/</span>
      </div> */}

      <img 
        src={images.cross} 
        alt="cross" 
        style={{ animation: highlightCross ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
        className={`absolute z-50 top-[-25%] left-0 h-[20%] w-[60%] mx-[20%] transition-opacity duration-1000 hover:cursor-pointer ${(cross || showCrossButton) ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onCrossClick}
      />
    </div>
  );
} 

// New Coach component for Step0 with complex interaction logic
interface Coach2Props {
  word: string;
  iconSrc: string;
  iconAlt: string;
  moveIcon: boolean;
  onWordClick: () => void;
  onCrossClick: () => void;
  highlightIcon: boolean;
  highlightCross: boolean;
  showCross: boolean;
  wrongIconClick: boolean;
}

export function Coach2({ 
  word, 
  iconSrc, 
  iconAlt, 
  moveIcon, 
  onWordClick,
  onCrossClick,
  highlightIcon,
  highlightCross,
  showCross,
  wrongIconClick
}: Coach2Props) {
  return (
    <div className="relative h-[40vh] w-[19vw] -mb-[1vh]">
      <img src={images.coach} alt="coach" className="h-full w-auto" />

      <img
        src={iconSrc}
        alt={iconAlt}
        style={{ 
          animation: moveIcon ? 'moveicon 1.5s ease-in-out 1' : highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none',
          filter: `
            ${wrongIconClick ? 'grayscale(100%)' : ''}
            ${!showCross ? ' opacity(50%) brightness(50%)' : ''}
          `.trim().replace(/\s+/g, ' ')
        }}
        className={`absolute top-[18%] left-[18%] z-40 h-[50%] w-[65%] ${moveIcon ? 'opacity-0' : 'hover:cursor-pointer'} `}
        onClick={onWordClick}
      />

      <img 
        src={images.cross} 
        alt="cross" 
        style={{ animation: highlightCross ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
        className={`absolute z-50 top-[-25%] left-0 h-[20%] w-[60%] mx-[20%] transition-opacity duration-1000 hover:cursor-pointer ${showCross ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onCrossClick}
      />
    </div>
  );
} 