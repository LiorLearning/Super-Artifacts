import { useEffect } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { nextStep } from '../utils/helper';

export default function Step0({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();

  // Sound playing function
  const playSound = (soundFile: string) => {
    try {
      const audio = new Audio(`/sounds/${soundFile}`);
      audio.volume = 0.5; // Set volume to 50%
      audio.play().catch(console.error);
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  useEffect(() => {
    // Send introduction message
    sendAdminMessage('agent', "Welcome to Multiply Master! Today we'll learn how to multiply a monomial by a binomial using the area model. We'll multiply 3x by (2x - 1). Let's start by setting up our factors!");
    // Removed auto-advance
    return () => {};
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
              <div className="w-full flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center whitespace-nowrap" style={{ color: '#6366F1', fontWeight: 700 }}>
              Multiplying Monomials and Binomials
            </h1>
                      <div
              className="bg-white rounded-2xl p-8 w-full max-w-xl mb-3 flex flex-col items-center"
              style={{
                boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)`
              }}
            >
            <div className="text-base sm:text-lg mb-4 font-normal text-center" style={{ color: '#6B7280' }}>
              Today we'll learn to multiply:
            </div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-medium mb-2 text-center" style={{ color: '#6366F1', fontWeight: 500 }}>
              3x × (2x - 1)
            </div>
            <div className="w-12 border-t border-gray-200 my-2" />
            <div className="text-sm sm:text-base font-normal text-center" style={{ color: '#6B7280' }}>
              Using the area model approach
            </div>
          </div>
          <button
            onClick={() => {
              playSound('click2.mp3');
              nextStep(gameStateRef, setGameStateRef);
            }}
            className="mt-3 px-8 py-3 rounded-2xl font-medium text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 500 }}
            onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
            onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
          >
            Let&apos;s Start!
          </button>
        </div>
      </div>
    </div>
  );
} 