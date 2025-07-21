import React from 'react';
import ConfettiAnimation from '../ConfettiAnimation';
import correctImage from '../../counting-stars-assets/image/correct.png';
import { CelebrationOverlayProps } from '../../types';

export default function CelebrationOverlay({
  showBlackFilm,
  showThumbsUp,
  showConfetti,
  correctImagePhase,
  onConfettiComplete
}: CelebrationOverlayProps) {
  if (!showBlackFilm && !showThumbsUp && !showConfetti) {
    return null;
  }

  return (
    <>
      {/* Black film overlay for final celebration */}
      {showBlackFilm && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            zIndex: 110,
            pointerEvents: 'none',
          }}
        />
      )}
      
      {/* Correct Image Animation */}
      {correctImagePhase !== 'hidden' && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            zIndex: 113,
            pointerEvents: 'none',
            transform: 'translate(-50%, -50%)',
            animation: correctImagePhase === 'appearing' 
              ? 'correctImageAppear 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)' 
              : correctImagePhase === 'visible' 
              ? 'correctImageBounce 1.5s ease-in-out infinite'
              : 'correctImageDisappear 0.5s ease-in-out',
          }}
        >
          <img
            src={correctImage.src}
            alt="Correct"
            style={{
              width: '180px', // scaled from 200px
              height: 'auto',
                              filter: 'drop-shadow(0 0 18px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 36px rgba(255, 215, 0, 0.4))', // scaled from 20px, 40px
            }}
          />
        </div>
      )}
      
      {/* Confetti Animation */}
      <ConfettiAnimation 
        visible={showConfetti} 
        onComplete={onConfettiComplete}
      />
      
      {/* Celebration animations */}
      <style>{`
        @keyframes correctImageAppear {
          0% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.8);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 1;
          }
        }
        
        @keyframes correctImageBounce {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1.3);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.4);
          }
        }
        
        @keyframes correctImageDisappear {
          0% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
} 