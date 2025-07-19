import React, { useEffect, useState } from 'react';

interface ThumbsUpAnimationProps {
  visible: boolean;
  onComplete?: () => void;
}

export default function ThumbsUpAnimation({ visible, onComplete }: ThumbsUpAnimationProps) {
  const [animationPhase, setAnimationPhase] = useState<'hidden' | 'appearing' | 'visible' | 'disappearing'>('hidden');

  useEffect(() => {
    if (visible && animationPhase === 'hidden') {
      setAnimationPhase('appearing');
      
      // Animation sequence
      setTimeout(() => {
        setAnimationPhase('visible');
      }, 100);
      
      // Complete after 3 seconds
      setTimeout(() => {
        setAnimationPhase('disappearing');
        setTimeout(() => {
          setAnimationPhase('hidden');
          onComplete?.();
        }, 500);
      }, 3000);
    }
  }, [visible, animationPhase, onComplete]);

  // Add CSS animations
  useEffect(() => {
    if (!document.getElementById('thumbsUpAnimationStyles')) {
      const style = document.createElement('style');
      style.id = 'thumbsUpAnimationStyles';
      style.textContent = `
        @keyframes thumbsUpAppear {
          0% {
            transform: translate(-50%, -50%) scale(0.3);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }
        
        @keyframes thumbsUpBounce {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
        
        @keyframes thumbsUpDisappear {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (animationPhase === 'hidden') {
    return null;
  }

  const getAnimationStyle = () => {
    switch (animationPhase) {
      case 'appearing':
        return 'thumbsUpAppear 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
      case 'visible':
        return 'thumbsUpBounce 1.5s ease-in-out infinite';
      case 'disappearing':
        return 'thumbsUpDisappear 0.5s ease-in-out';
      default:
        return 'none';
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        zIndex: 113,
        pointerEvents: 'none',
        animation: getAnimationStyle(),
      }}
    >
      {/* Thumbs up emoji with glow effect */}
      <div
        style={{
          fontSize: '120px',
          filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 40px rgba(255, 215, 0, 0.4))',
          textShadow: '0 0 30px rgba(255, 255, 255, 0.8)',
        }}
      >
        👍
      </div>
    </div>
  );
} 