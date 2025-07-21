import React from 'react';

interface ArrowSegment {
  id: string;
  fromStar: number;
  toStar: number;
  isActive: boolean;
  isCompleted: boolean;
  path: string;
}

interface PatternCompletionAnimationProps {
  arrows: ArrowSegment[];
  container: DOMRect | null;
  isVisible: boolean;
}

export default function PatternCompletionAnimation({ 
  arrows, 
  container, 
  isVisible 
}: PatternCompletionAnimationProps) {
  if (!isVisible || !container) return null;

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 10,
        pointerEvents: 'none',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.5s ease-in-out',
      }}
      width={container.width}
      height={container.height}
    >
      <defs>
        <filter id="tracing-glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="pattern-highlight">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Tracing animation */}
      <path
        d={arrows.map(arrow => arrow.path).join(' ')}
        stroke="#FFD700"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
        filter="url(#tracing-glow)"
        className="pattern-trace"
        style={{
          opacity: 0.9,
        }}
      />
      
      {/* Pattern highlight overlay */}
      <path
        d={arrows.map(arrow => arrow.path).join(' ')}
        stroke="#FFD700"
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
        filter="url(#pattern-highlight)"
        className="pattern-highlight"
        style={{
          opacity: 0.4,
        }}
      />
      
      <style>{`
        .pattern-trace {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: tracePattern 3s ease-in-out infinite;
        }
        
        .pattern-highlight {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: highlightPattern 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        
        @keyframes tracePattern {
          0% {
            stroke-dashoffset: 1000;
            opacity: 0.9;
          }
          50% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.9;
          }
        }
        
        @keyframes highlightPattern {
          0% {
            stroke-dashoffset: 1000;
            opacity: 0.4;
          }
          50% {
            stroke-dashoffset: 0;
            opacity: 0.6;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.4;
          }
        }
        
        @keyframes starPulse {
          0%, 100% {
            transform: translate(-50%, -50%) rotate(var(--rotation, 0deg)) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) rotate(var(--rotation, 0deg)) scale(1.1);
          }
        }
        
        @keyframes starGlow {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(255,215,0,0.8)) drop-shadow(0 4px 0px rgba(0,0,0,0.8));
          }
          50% {
            filter: drop-shadow(0 0 30px rgba(255,215,0,1)) drop-shadow(0 4px 0px rgba(0,0,0,0.8));
          }
        }
        
        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.9;
            transform: translate(-50%, -50%) rotate(var(--rotation, 0deg)) scale(1);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) rotate(var(--rotation, 0deg)) scale(1.1);
          }
        }
        
        @keyframes starGlitter {
          0%, 100% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.8)) drop-shadow(0 0 8px rgba(255,255,180,0.6));
          }
          25% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.8)) drop-shadow(0 0 12px rgba(255,255,180,0.8)) drop-shadow(0 0 20px rgba(255,255,180,0.4));
          }
          50% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.8)) drop-shadow(0 0 16px rgba(255,255,180,1)) drop-shadow(0 0 25px rgba(255,255,180,0.6));
          }
          75% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.8)) drop-shadow(0 0 10px rgba(255,255,180,0.7)) drop-shadow(0 0 15px rgba(255,255,180,0.3));
          }
        }
        
        @keyframes pointerBounce {
          0% {
            transform: rotate(-15deg) translateY(0px) scale(1);
          }
          100% {
            transform: rotate(-15deg) translateY(-8px) scale(1.05);
          }
        }
      `}</style>
    </svg>
  );
} 