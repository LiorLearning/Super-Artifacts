import React from 'react';
import { SavedPattern } from '../SavedPatternsPanel';
import { STAR_POSITIONS } from '../../constants';
import { sounds } from '../../utils/sound';
import { useNarrations } from '../../state-utils';
import { FinalDecisionScreenProps } from '../../types';

export default function FinalDecisionScreen({
  showFinalDecision,
  animatingPatterns,
  savedPatterns,
  yesButtonPressed,
  noButtonPressed,
  onFinalDecision,
  onReplayQuestion,
  debugSendAdminMessage
}: FinalDecisionScreenProps) {
  const narration = useNarrations();

  if (!showFinalDecision && !animatingPatterns) {
    return null;
  }

  // Handle keyboard navigation for voice button
  const handleVoiceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sounds.click();
      onReplayQuestion();
    }
  };

  // Handle keyboard navigation for YES button
  const handleYesKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onFinalDecision('yes');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      // Focus the NO button
      const noButton = document.querySelector('[data-final-decision="no"]') as HTMLElement;
      if (noButton) {
        noButton.focus();
      }
    }
  };

  // Handle keyboard navigation for NO button
  const handleNoKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onFinalDecision('no');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      // Focus the YES button
      const yesButton = document.querySelector('[data-final-decision="yes"]') as HTMLElement;
      if (yesButton) {
        yesButton.focus();
      }
    }
  };

  return (
    <>
      {/* Black film overlay for focus */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          zIndex: 13,
          pointerEvents: 'none',
        }}
      />
      
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 14,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2.7rem', // scaled from 3rem
        }}
      >
        {/* Three patterns arranged horizontally - Full width */}
        <div
          style={{
            display: 'flex',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 9%', // scaled from 10%
            gap: '4.5rem', // scaled from 5rem
            animation: animatingPatterns ? 'patternsSlideIn 2s ease-out' : 'none',
          }}
        >
          {savedPatterns.map((pattern, patternIndex) => (
            <div
              key={patternIndex}
              style={{
                position: 'relative',
                flex: '1',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <SavedPattern
                pattern={pattern}
                index={patternIndex}
                starPositions={STAR_POSITIONS}
                isAnimating={animatingPatterns}
                customWidth={288} // scaled from 320
                customHeight={288} // scaled from 320
                customStrokeWidth={2.7} // scaled from 3
                customStarSize={21.6} // scaled from 24
                customStyle={{
                  transform: animatingPatterns 
                    ? 'scale(0.8)' 
                    : 'scale(1)',
                  transition: 'all 0.8s ease-out',
                  border: '3.6px solid rgba(255, 255, 255, 0.4)', // scaled from 4px
                  boxShadow: '0 18px 54px rgba(91, 33, 182, 0.8), 0 0 36px rgba(139, 69, 194, 0.6), inset 0 1.8px 0 rgba(255, 255, 255, 0.2)', // scaled from 20px, 60px, 40px, 2px
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Question text with voice button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <h2
            style={{
              fontSize: '32px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-work-sans), sans-serif',
              color: '#ffffff',
              textShadow: '0 4px 12px rgba(0,0,0,0.8), 0 2px 6px rgba(139, 69, 194, 0.6)',
              textAlign: 'center',
              margin: 0,
            }}
          >
            Did we get the same number every time?
          </h2>
          
          {/* Voice button to replay question */}
          <button
            onClick={() => {
              sounds.click();
              onReplayQuestion();
            }}
            onKeyDown={handleVoiceKeyDown}
            tabIndex={22}
            aria-label="Hear question again. Press Enter or Space to replay the question."
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #8B45C2 0%, #A855F7 50%, #C084FC 100%)',
              border: '3px solid #B868E5',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '4px 4px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.2)',
              transition: 'all 0.2s ease',
              transform: 'scale(1)',
              backdropFilter: 'blur(10px)',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '6px 6px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '4px 4px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.2)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)';
              e.currentTarget.style.boxShadow = '2px 2px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '6px 6px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
            }}
            title="Hear question again"
          >
            {/* Speaker Icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
              }}
            >
              <path
                d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
                fill="#FFFFFF"
              />
            </svg>
          </button>
        </div>
        
        {/* YES and NO buttons */}
        <div
          style={{
            display: 'flex',
            gap: '3rem',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <button
            data-final-decision="yes"
            onClick={() => onFinalDecision('yes')}
            onKeyDown={handleYesKeyDown}
            tabIndex={23}
            aria-label="Yes, we got the same number each time. Press Enter or Space to select. Use right arrow to navigate to No button."
            style={{
              padding: '16px 48px',
              fontSize: '28px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-work-sans), sans-serif',
              background: '#8B45C2',
              color: '#ffffff',
              border: '4px solid #B868E5',
              borderRadius: '16px',
              cursor: 'pointer',
              boxShadow: '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)',
              backdropFilter: 'blur(15px)',
              transition: yesButtonPressed ? 'all 0.1s ease-out' : 'all 0.3s ease',
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
              transform: yesButtonPressed ? 'scale(0.95)' : 'scale(1)',
            }}
            onMouseEnter={(e) => {
              if (!yesButtonPressed) {
                e.currentTarget.style.transform = 'scale(1.08)';
                e.currentTarget.style.boxShadow = '12px 12px 0px #581C87, inset 0 4px 16px rgba(255,255,255,0.3)';
                e.currentTarget.style.background = '#A855F7';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)';
              e.currentTarget.style.background = '#8B45C2';
            }}
          >
            YES
          </button>
          
          <button
            data-final-decision="no"
            onClick={() => onFinalDecision('no')}
            onKeyDown={handleNoKeyDown}
            tabIndex={24}
            aria-label="No, we did not get the same number each time. Press Enter or Space to select. Use left arrow to navigate to Yes button."
            style={{
              padding: '16px 48px',
              fontSize: '28px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-work-sans), sans-serif',
              background: '#8B45C2',
              color: '#ffffff',
              border: '4px solid #B868E5',
              borderRadius: '16px',
              cursor: 'pointer',
              boxShadow: '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)',
              backdropFilter: 'blur(15px)',
              transition: noButtonPressed ? 'all 0.1s ease-out' : 'all 0.3s ease',
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
              transform: noButtonPressed ? 'scale(0.95)' : 'scale(1)',
            }}
            onMouseEnter={(e) => {
              if (!noButtonPressed) {
                e.currentTarget.style.transform = 'scale(1.08)';
                e.currentTarget.style.boxShadow = '12px 12px 0px #581C87, inset 0 4px 16px rgba(255,255,255,0.3)';
                e.currentTarget.style.background = '#A855F7';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)';
              e.currentTarget.style.background = '#8B45C2';
            }}
          >
            NO
          </button>
        </div>
      </div>
      
      {/* Animations */}
      <style>{`
        @keyframes patternsSlideIn {
          0% {
            transform: translateX(100%);
            opacity: 0.3;
          }
          20% {
            transform: translateX(80%);
            opacity: 0.5;
          }
          60% {
            transform: translateX(20%);
            opacity: 0.8;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        /* Focus styles for keyboard navigation */
        button[tabindex]:focus {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 12px !important;
        }
        
        button[tabindex]:focus-visible {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 12px !important;
        }
      `}</style>
    </>
  );
} 