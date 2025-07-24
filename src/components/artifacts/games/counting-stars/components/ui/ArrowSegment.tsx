import React from 'react';
import { ArrowSegmentProps } from '../../types';

export default function ArrowSegment({ segment, isAnimating, container, countingAnimationActive = false, patternFading = false }: ArrowSegmentProps) {
  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 6,
        pointerEvents: 'none',
        opacity: patternFading ? 0.1 : countingAnimationActive ? 1.0 : 1,
        transition: patternFading ? 'opacity 2s ease-out' : 'opacity 0.3s ease-in-out',
      }}
      width={container?.width || 0}
      height={container?.height || 0}
    >
      <defs>
        <filter id={`glow-${segment.id}`}>
          <feGaussianBlur stdDeviation={countingAnimationActive ? "3" : "3"} result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <path
        d={segment.path}
        stroke={segment.isActive ? '#fffbe9' : segment.isCompleted ? (countingAnimationActive ? '#ffffff' : '#fffbe9') : '#fffbe9'}
        strokeWidth={segment.isActive ? 4 : segment.isCompleted ? (countingAnimationActive ? 6 : 3) : 2}
        strokeLinecap="round"
        fill="none"
        opacity={patternFading 
          ? 0.05 // Fade out arrows during pattern reset
          : countingAnimationActive 
            ? 1.0 // Fully opaque for recount arrows
            : (segment.isActive ? 1 : segment.isCompleted ? 0.6 : 0.4)}
        filter={segment.isActive && !patternFading ? `url(#glow-${segment.id})` : countingAnimationActive ? `url(#glow-${segment.id})` : 'none'}
        style={{
          transition: patternFading ? 'all 2s ease-out' : 'all 0.3s ease-in-out',
        }}
        className={isAnimating ? 'drawing-arrow' : ''}
      />
      <style>{`
        .drawing-arrow {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawArrow 0.8s ease-out forwards;
        }
        @keyframes drawArrow {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </svg>
  );
} 