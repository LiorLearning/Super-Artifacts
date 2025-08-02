import { fontWeight } from 'html2canvas/dist/types/css/property-descriptors/font-weight';
import { useRef, useState, useEffect } from 'react';

interface SkipButtonProps {
  ariaLabel?: string;
  buttonText?: string;
  targetTabIndex?: string;
}

export default function SkipButton({ 
  ariaLabel = "Skip to tile bank - Jump directly to the tiles you can use",
  buttonText = "Skip to Tile Bank",
  targetTabIndex = "7"
}: SkipButtonProps) {
  const [showSkipButton, setShowSkipButton] = useState(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  // Handle keyboard events for skip button
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && !showSkipButton) {
        // Show skip button on first tab press
        setShowSkipButton(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showSkipButton]);

  const handleSkipClick = () => {
    // Focus on the target element (usually first tile in tile bank)
    const targetElement = document.querySelector(`[tabindex="${targetTabIndex}"]`) as HTMLElement;
    if (targetElement) {
      targetElement.focus();
    }
  };

  if (!showSkipButton) return null;

  return (
    <button
      ref={skipButtonRef}
      onClick={handleSkipClick}
      tabIndex={2}
      style={{fontWeight: '500'}}
      className="hover:opacity-80 rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 border-2 min-w-[24px] min-h-[10px]  flex items-center justify-center border-gray-300 absolute top-[2vh] left-6 z-50"
      aria-label={ariaLabel}
    >
      {buttonText}
    </button>
  );
}