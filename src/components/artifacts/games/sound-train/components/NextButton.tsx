import { KeyboardEvent, forwardRef } from 'react';
import { images } from "../utils/image";

interface NextButtonProps {
  onClick: () => void;
  tabIndex?: number;
}

const NextButton = forwardRef<HTMLButtonElement, NextButtonProps>(function NextButton({
  onClick,
  tabIndex = 6,
}, ref) {
  
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center right-0 w-full gap-[5vh]">
      <button
        ref={ref}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#08746c] focus:outline-none focus:ring-4 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05]"
        aria-label="Continue to next step of the Sound Train game"
        tabIndex={tabIndex}
      >
        <img 
          src={images.next} 
          alt="" 
          className="h-full w-[20vw] pointer-events-none"
          role="presentation"
        />
      </button>
    </div>
  );
});

export default NextButton;
