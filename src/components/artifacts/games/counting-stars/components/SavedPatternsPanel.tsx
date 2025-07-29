import React, { useEffect, useState } from 'react';

interface StarPosition {
  top: string;
  left: string;
}

interface ArrowSegment {
  id: string;
  fromStar: number;
  toStar: number;
  path: string;
}

interface SavedPatternsPanelProps {
  savedPatterns: number[][];
  starPositions: StarPosition[];
  containerRect: DOMRect | null;
  newlyAddedPatternIndex?: number | null; // Track which pattern was just added
  panelGlowing?: boolean; // Whether the whole panel should glow
}

// Master scale for the entire saved pattern component (box + pattern)
const SAVED_PATTERN_SCALE = 0.9; // scaled from 1

// Scale down the patterns for the side panel
const PANEL_SCALE = 0.36; // scaled from 0.4
const BASE_PANEL_WIDTH = 288; // scaled from 320
const BASE_PANEL_HEIGHT = 216; // scaled from 240
const PANEL_WIDTH = BASE_PANEL_WIDTH * SAVED_PATTERN_SCALE;
const PANEL_HEIGHT = BASE_PANEL_HEIGHT * SAVED_PATTERN_SCALE;
const PANEL_MARGIN = 9 * SAVED_PATTERN_SCALE; // scaled from 10, Scale margin proportionally

function calculateMiniArrowPath(from: StarPosition, to: StarPosition, panelIndex: number, offsetX: number, offsetY: number, width: number = PANEL_WIDTH, height: number = PANEL_HEIGHT, scale: number = 1.3): string {
  // Convert percentage positions to panel coordinates with centering offset
  const fromX = (parseFloat(from.left) / 100) * width * scale + offsetX;
  const fromY = (parseFloat(from.top) / 100) * height * scale + offsetY;
  const toX = (parseFloat(to.left) / 100) * width * scale + offsetX;
  const toY = (parseFloat(to.top) / 100) * height * scale + offsetY;
  
  const dx = toX - fromX;
  const dy = toY - fromY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < 13.5) { // scaled from 15
    return `M ${fromX} ${fromY} L ${toX} ${toY}`;
  } else {
    const mx = (fromX + toX) / 2;
    const my = (fromY + toY) / 2;
    const norm = Math.sqrt(dx * dx + dy * dy) || 1;
    const offset = Math.min(distance * 0.25, 18); // scaled from 20
    const perpX = -dy / norm * offset;
    const perpY = dx / norm * offset;
    return `M ${fromX} ${fromY} Q ${mx + perpX} ${my + perpY} ${toX} ${toY}`;
  }
}

// Create a pure component that doesn't use hooks - this is safe to use in loops
export function SavedPattern({ 
  pattern, 
  index, 
  starPositions, 
  isAnimating,
  animationProgress = 1,
  customStyle = {},
  customWidth = PANEL_WIDTH,
  customHeight = PANEL_HEIGHT,
  customStrokeWidth = 0.9 * SAVED_PATTERN_SCALE, // scaled from 1
  customStarSize = 14.4 * SAVED_PATTERN_SCALE // scaled from 16
}: { 
  pattern: number[], 
  index: number, 
  starPositions: StarPosition[], 
  isAnimating: boolean,
  animationProgress?: number,
  customStyle?: React.CSSProperties,
  customWidth?: number,
  customHeight?: number,
  customStrokeWidth?: number,
  customStarSize?: number
}) {
  // No hooks in this component - all state is passed as props

  // Calculate bounding box and centering offsets
  const patternPositions = pattern.map(starIndex => starPositions[starIndex]);
  const leftValues = patternPositions.map(pos => parseFloat(pos.left));
  const topValues = patternPositions.map(pos => parseFloat(pos.top));
  
  const minLeft = Math.min(...leftValues);
  const maxLeft = Math.max(...leftValues);
  const minTop = Math.min(...topValues);
  const maxTop = Math.max(...topValues);
  
  // Calculate pattern center in original coordinate space (0-100%)
  const patternCenterXPercent = (minLeft + maxLeft) / 2;
  const patternCenterYPercent = (minTop + maxTop) / 2;
  
  // Convert to pixel coordinates and apply scaling
  const PATTERN_SCALE = 1.6; // Controls how much of the box the pattern fills (relative scale)
  const patternCenterX = (patternCenterXPercent / 100) * customWidth * PATTERN_SCALE;
  const patternCenterY = (patternCenterYPercent / 100) * customHeight * PATTERN_SCALE;
  
  const offsetX = customWidth / 2 - patternCenterX;
  const offsetY = customHeight / 2 - patternCenterY;

  // Generate arrows for this pattern with proper centering
  const arrows: ArrowSegment[] = [];
  // Generate arrows between consecutive stars (no closing loop)
  for (let i = 0; i < pattern.length - 1; i++) {
    const fromIndex = pattern[i];
    const toIndex = pattern[i + 1]; // Connect to next star only, no wrapping
    arrows.push({
      id: `saved-arrow-${index}-${i}`,
      fromStar: fromIndex,
      toStar: toIndex,
      path: calculateMiniArrowPath(starPositions[fromIndex], starPositions[toIndex], index, offsetX, offsetY, customWidth, customHeight, PATTERN_SCALE)
    });
  }

  const defaultStyle: React.CSSProperties = {
    width: `${customWidth}px`,
    height: `${customHeight}px`,
    background: 'linear-gradient(135deg, rgba(91, 33, 182, 0.8) 0%, rgba(59, 130, 246, 0.6) 50%, rgba(139, 69, 194, 0.8) 100%)',
    borderRadius: '16px',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(15px)',
    boxShadow: '0 12px 40px rgba(91, 33, 182, 0.4), 0 0 20px rgba(139, 69, 194, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
    transform: 'translateX(0) scale(1)',
    opacity: 1,
    transition: 'all 0.3s ease',
    zIndex: 15,
    overflow: 'hidden',
    position: 'relative',
  };

  return (
    <div style={{ ...defaultStyle, ...customStyle }}>
      {/* Simplified background - removed cosmic shimmer and starfield for cleaner look */}
      
      {/* SVG for arrows */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
        width={customWidth}
        height={customHeight}
      >
        <defs>
          <filter id={`cosmic-glow-${index}`}>
            <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/> {/* Reduced from 1.5 to 0.8 for minimal glow */}
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id={`arrow-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd700" stopOpacity="0.9"/> {/* Slightly reduced opacity */}
            <stop offset="50%" stopColor="#ffed4a" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.7"/>
          </linearGradient>
        </defs>
        {arrows.map((arrow, arrowIndex) => (
          <path
            key={arrow.id}
            d={arrow.path}
            stroke={`url(#arrow-gradient-${index})`}
            strokeWidth={customStrokeWidth}
            strokeLinecap="round"
            fill="none"
            opacity={0.9} // Increased from 0.8 to 0.9 for clearer arrows
            filter={`url(#cosmic-glow-${index})`}
            style={{
              transition: 'all 0.3s ease-in-out',
            }}
          />
        ))}
      </svg>

      {/* Mini stars */}
      {pattern.map((starIndex, patternIndex) => {
        const pos = starPositions[starIndex];
        const x = (parseFloat(pos.left) / 100) * customWidth * PATTERN_SCALE + offsetX;
        const y = (parseFloat(pos.top) / 100) * customHeight * PATTERN_SCALE + offsetY;
        
        return (
          <div
            key={`star-${starIndex}`}
            style={{
              position: 'absolute',
              left: `${x}px`,
              top: `${y}px`,
              width: `${customStarSize}px`,
              height: `${customStarSize}px`,
              background: 'radial-gradient(circle, #fff 20%, #ffd700 50%, #ffed4a 80%)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 4px rgba(255, 215, 0, 0.5), 0 0 8px rgba(255, 215, 0, 0.2)', // Further reduced glow for cleaner look
              zIndex: 3,
              opacity: 1,
              transition: 'all 0.3s ease-in-out',
            }}
          />
        );
      })}
    </div>
  );
}



// Move SavedPatternForPanel component to top level as well
function SavedPatternForPanel({ 
  pattern, 
  index, 
  starPositions, 
  isAnimating,
  isNewlyAdded,
  shouldPulse
}: { 
  pattern: number[], 
  index: number, 
  starPositions: StarPosition[], 
  isAnimating: boolean,
  isNewlyAdded?: boolean,
  shouldPulse?: boolean 
}) {
  const topPosition = index * (PANEL_HEIGHT + PANEL_MARGIN) + 18; // scaled from 20

  // Generate dynamic class names for animations
  const animationClasses = [];
  if (isNewlyAdded) {
    animationClasses.push('slide-in-pattern');
    animationClasses.push('pattern-color-transition');
  }
  if (shouldPulse) animationClasses.push('pulse-pattern');

  return (
    <div
      className={animationClasses.join(' ')}
      style={{
        position: 'absolute',
        top: `${topPosition}px`,
        right: '10px',   // 10px from panel's right edge
        transition: 'all 0.3s ease-out',
      }}
    >
      <SavedPattern
        pattern={pattern}
        index={index}
        starPositions={starPositions}
        isAnimating={isAnimating}
        animationProgress={1}
        customStyle={shouldPulse ? {
          filter: 'brightness(1.3) drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))'
        } : {}}
      />
    </div>
  );
}

export default function SavedPatternsPanel({ 
  savedPatterns, 
  starPositions, 
  containerRect,
  newlyAddedPatternIndex = null,
  panelGlowing = false
}: SavedPatternsPanelProps) {

  // Add CSS animations for mini star glow and panel effects
  useEffect(() => {
    if (!document.getElementById('savedPatternAnimationsStyle')) {
      const style = document.createElement('style');
      style.id = 'savedPatternAnimationsStyle';
      style.textContent = `
        @keyframes miniStarGlow {
          0% {
            box-shadow: 0 0 4px rgba(255, 215, 0, 0.5), 0 0 8px rgba(255, 215, 0, 0.2);
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            box-shadow: 0 0 6px rgba(255, 215, 0, 0.6), 0 0 12px rgba(255, 215, 0, 0.3);
            transform: translate(-50%, -50%) scale(1.05); 
          }
        }

        @keyframes slide-in-pattern {
          0% {
            opacity: 0;
            transform: translateX(50px) scale(0.8);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes pulse-pattern {
          0%, 100% {
            transform: scale(1);
            filter: brightness(1) drop-shadow(0 0 4px rgba(255, 215, 0, 0.3));
          }
          50% {
            transform: scale(1.05);
            filter: brightness(1.2) drop-shadow(0 0 12px rgba(255, 215, 0, 0.7));
          }
        }

        @keyframes panel-glow {
          0%, 100% {
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.2);
          }
          50% {
            box-shadow: 0 0 25px rgba(255, 215, 0, 0.5);
          }
        }

        .slide-in-pattern {
          animation: slide-in-pattern 0.6s ease-out;
        }

        .pulse-pattern {
          animation: pulse-pattern 2s ease-in-out infinite;
        }

        .pattern-color-transition {
          animation: pattern-color-transition 3s ease-out;
        }

        @keyframes pattern-color-transition {
          0% {
            filter: brightness(1.5) saturate(1.3) drop-shadow(0 0 8px rgba(255, 215, 0, 0.8));
          }
          100% {
            filter: brightness(1) saturate(1) drop-shadow(0 0 2px rgba(255, 215, 0, 0.2));
          }
        }

        .panel-glow {
          animation: panel-glow 1s ease-in-out 3; /* Repeat 3 times */
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (savedPatterns.length === 0) return null;

  return (
    <div
      className={panelGlowing ? 'panel-glow' : ''}
      style={{
        position: 'absolute',
        top: '80px',     // 80px down from top
        right: '30px',   // 30px inward from right edge
        width: `${PANEL_WIDTH + 20}px`, // Increased padding from 40px to 60px for larger panels
        height: '100%',
        pointerEvents: 'none',
        zIndex: 12,
        transition: 'box-shadow 0.3s ease-out',
      }}
    >
      {/* Saved patterns */}
      {savedPatterns.map((pattern, index) => (
        <SavedPatternForPanel
          key={`pattern-${index}`}
          pattern={pattern}
          index={index}
          starPositions={starPositions}
          isAnimating={false}
          isNewlyAdded={newlyAddedPatternIndex === index}
          shouldPulse={newlyAddedPatternIndex === index}
        />
      ))}
    </div>
  );
}