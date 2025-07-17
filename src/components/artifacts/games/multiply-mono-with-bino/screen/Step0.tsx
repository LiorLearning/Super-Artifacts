import { useEffect, useRef, useState } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep, nextStep } from '../utils/helper';
import { sounds } from '../utils/sound';

export default function Step0({ sendAdminMessage, captionsEnabled }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [currentFocus, setCurrentFocus] = useState<number>(-1); // -1: no focus, 0: button

  const hasGameStartedRef = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const keyboardContainerRef = useRef<HTMLDivElement>(null);

  const handleContinue = () => {
    sounds.click();
    goToStep('first', setGameStateRef, 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      // Allow Tab to move to other focusable elements outside this component
      // Only handle Tab navigation within this component if we're already focused on the button
      if (currentFocus === 0 && !e.shiftKey) {
        // If we're on the button and pressing Tab (not Shift+Tab), let it move to next element
        setCurrentFocus(-1);
        return;
      }
      
      if (currentFocus === -1 && e.shiftKey) {
        // If we're not focused on anything and pressing Shift+Tab, let it move to previous element
        return;
      }
      
      e.preventDefault();
      // Move focus to the button
      setCurrentFocus(0);
      buttonRef.current?.focus();
    }
  };

  useEffect(() => {
    const baseWidth = 1200;
    const baseHeight = 600;

    const scaleContent = () => {
      const container = containerRef.current;
      if (!container) return;

      const scaleX = window.innerWidth / baseWidth;
      const scaleY = window.innerHeight / baseHeight;
      const scale = Math.min(scaleX, scaleY);

      container.style.transform = `scale(${scale})`;
    };

    scaleContent();
    window.addEventListener("resize", scaleContent);
    return () => window.removeEventListener("resize", scaleContent);
  }, []);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      // Focus the keyboard container for navigation
      if (keyboardContainerRef.current) {
        keyboardContainerRef.current.focus();
      }

      // sendAdminMessage('agent', "Welcome to Multiply Master! Today we'll learn how to multiply a monomial by a binomial using the area model. We'll multiply 3x by (2x - 1). Let's start by setting up our factors!");
    }
  }, []);

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden" 
      style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
      role="main"
      aria-label="Multiplying Monomials and Binomials lesson introduction"
    >
      <div
        ref={containerRef}
        className="w-[1200px] h-[600px] flex flex-col items-center justify-center origin-center">
        <div 
          ref={keyboardContainerRef}
          className="w-full flex flex-col items-center" 
          style={{ outline: 'none' }}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <h1 
            className="text-3xl font-bold mb-6 text-center whitespace-nowrap" 
            style={{ color: '#6366F1', fontWeight: 700 }}
            role="heading"
            aria-level={1}
          >
            Multiplying Monomials and Binomials
          </h1>
          <div
            className="bg-white rounded-2xl p-8 w-full max-w-xl mb-3 flex flex-col items-center"
            style={{
              boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)`
            }}
            role="region"
            aria-labelledby="lesson-content"
          >
            <div 
              id="lesson-content"
              className="text-md mb-4 font-normal text-center" 
              style={{ color: '#6B7280' }}
            >
              Today we'll learn to multiply:
            </div>
            <div 
              className="text-2xl sm:text-3xl md:text-3xl font-medium mb-2 text-center" 
              style={{ color: '#6366F1', fontWeight: 600 }}
              role="math"
              aria-label="three x times open parenthesis two x minus one close parenthesis"
              aria-describedby="lesson-content"
            >
              3x(2x - 1)
            </div>
            <div className="w-12 border-t border-gray-200 my-2" aria-hidden="true" />
            <div 
              className="text-md font-normal text-center" 
              style={{ color: '#6B7280' }}
            >
              Using the area model approach
            </div>
          </div>
          <button
            ref={buttonRef}
            onClick={handleContinue}
            className={`mt-3 px-8 py-3 rounded-2xl font-medium text-base shadow-lg active:scale-95  focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
              currentFocus === 0 ? 'border-4 border-pink-400' : ''
            }`}
            style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
            onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
            onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
            aria-label="Start the multiplication lesson"
            type="button"
            tabIndex={0}
          >
            Let&apos;s Start!
          </button>
          <div 
            className="mt-2 text-sm text-gray-500 text-center"
            aria-live="polite"
          >
            Press Tab to navigate and Enter to continue
          </div>
        </div>
      </div>
    </div>
  );
} 