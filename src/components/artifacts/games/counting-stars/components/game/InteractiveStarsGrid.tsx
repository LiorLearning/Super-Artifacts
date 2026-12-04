import React from 'react';
import { 
  STAR_POSITIONS, 
  STAR_ROTATIONS, 
  STAR_SHADOW_BLUR, 
  STAR_SHADOW_OPACITY, 
  STAR_SHADOW_SPREAD 
} from '../../constants';
import { getOffsetStarPosition, getStarCenterPx } from '../../utils';
import { createDetailedStarAriaLabel } from '../../utils/accessibility';
import starImage from '../../counting-stars-assets/image/star.png';
import { InteractiveStarsGridProps } from '../../types';

// Define logical tab order for keyboard navigation
// Based on visual layout: top to bottom, left to right
// Order: 2,1,7,8,3,6,5,4 (1-based) = [1,0,6,7,2,5,4,3] (0-based indices)
const TAB_ORDER = [1, 0, 6, 7, 2, 5, 4, 3]; // Star indices (0-based) in tab order

// Define arrow key navigation mapping
const ARROW_NAVIGATION = {
  0: { up: null, down: 6, left: null, right: 1 }, // Star 1
  1: { up: null, down: 7, left: 0, right: 6 },    // Star 2
  2: { up: 6, down: 7, left: null, right: 8 },    // Star 3
  3: { up: 8, down: 4, left: 5, right: null },    // Star 4
  4: { up: 3, down: null, left: 8, right: null }, // Star 5
  5: { up: 7, down: 3, left: 6, right: 8 },       // Star 6
  6: { up: 1, down: 2, left: 7, right: 5 },       // Star 7
  7: { up: 2, down: 5, left: 1, right: 3 },       // Star 8 (center)
};

export default function InteractiveStarsGrid({
  selectedStars,
  showFinalDecision,
  savedPatterns,
  isDemoMode,
  startPointerVisible,
  suggestedStartStar,
  nextStar,
  isPatternCompleted,
  countingStarZoomIndex,
  demoSequence,
  demoStep,
  countingAnimationActive,
  currentCountingIndex,
  containerRect,
  patternFading,
  inputDisabled,
  focusedStarIndex,
  setFocusedStarIndex,
  onStarClick
}: InteractiveStarsGridProps) {
  // Calculate base tabIndex for stars based on control buttons present and dropdown state
  const getStarTabIndexOffset = () => {
    const baseOffset = isDemoMode ? 4 : 3; // Skip(1) + CC(2) + Mute(3) OR CC(1) + Mute(2)
    
    if (typeof window === 'undefined') return baseOffset;
    const controls = (window as any).globalDropdownControls;
    if (!controls) return baseOffset;
    
    if (controls.isOpen('caption')) return baseOffset + 6; // Caption dropdown has 6 elements
    if (controls.isOpen('audio')) return baseOffset + 3; // Audio dropdown has 3 elements
    return baseOffset;
  };
  
  const starTabIndexOffset = getStarTabIndexOffset();
  return (
    <>
      {/* Stars with click handlers and state */}
      {STAR_POSITIONS.map((pos, i) => {
        const offsetPos = getOffsetStarPosition(pos);
        let left = offsetPos.left;
        let top = offsetPos.top;
        if (containerRect) {
          const px = getStarCenterPx(offsetPos, containerRect);
          left = `${px.x}px`;
          top = `${px.y}px`;
        }
        const isActive = selectedStars.includes(i);
        const isClickable = !showFinalDecision && savedPatterns.length < 3 && !isDemoMode && (
          (selectedStars.length === 0 && startPointerVisible && suggestedStartStar === i) || // Only suggested star is clickable when pointer is visible
          (i === nextStar) // Allow clicking next star in sequence
        );
        const isPatternStar = isPatternCompleted && selectedStars.includes(i);
        const isCountingZoom = countingStarZoomIndex === i;
        const isSuggestedStart = suggestedStartStar === i; // Check if this is the suggested starting star
        const isDemoTargetStar = isDemoMode && demoSequence.length > demoStep && demoSequence[demoStep] === i; // Check if this is the current demo target
        
        // Determine glow level during counting animation
        let glowLevel = 0; // Default: not counted yet
        if (countingAnimationActive) {
          const starPositionInSequence = selectedStars.indexOf(i);
          if (starPositionInSequence !== -1) {
            if (isCountingZoom) {
              glowLevel = 2; // Max glow: currently being counted
            } else if (starPositionInSequence < currentCountingIndex - 1) {
              glowLevel = 1; // Medium glow: already counted
            } else {
              glowLevel = 0; // Least glow: not counted yet
            }
          }
        }
        
        // Calculate background for star glow
        let starBackground = '';
        if (countingAnimationActive) {
          if (glowLevel === 2) {
            starBackground = 'radial-gradient(circle, rgba(255,215,0,1) 0%, rgba(255,215,0,0.8) 40%, rgba(255,215,0,0.4) 70%, rgba(255,215,0,0) 100%)';
          } else if (glowLevel === 1) {
            starBackground = 'radial-gradient(circle, rgba(255,255,180,0.6) 0%, rgba(255,255,180,0.3) 60%, rgba(255,255,180,0) 100%)';
          } else {
            starBackground = 'radial-gradient(circle, rgba(180,180,180,0.15) 0%, rgba(180,180,180,0.08) 60%, rgba(180,180,180,0) 100%)';
          }
        } else if (isDemoTargetStar) {
          starBackground = 'radial-gradient(circle, rgba(255,215,0,0.9) 0%, rgba(255,215,0,0.6) 40%, rgba(255,215,0,0.3) 70%, rgba(255,215,0,0) 100%)';
        } else if (isSuggestedStart) {
          starBackground = 'radial-gradient(circle, rgba(0,191,255,0.8) 0%, rgba(0,191,255,0.5) 40%, rgba(0,191,255,0.2) 70%, rgba(0,191,255,0) 100%)';
        } else if (isPatternStar) {
          starBackground = 'radial-gradient(circle, rgba(255,215,0,0.9) 0%, rgba(255,215,0,0.6) 40%, rgba(255,215,0,0.3) 70%, rgba(255,215,0,0) 100%)';
        } else if (isActive) {
          starBackground = 'radial-gradient(circle, rgba(255,255,180,0.8) 0%, rgba(255,255,180,0.4) 60%, rgba(255,255,180,0) 100%)';
        } else {
          // Improved glow for inactive stars - more visible and consistent with active stars
          starBackground = 'radial-gradient(circle, rgba(255,255,180,0.5) 0%, rgba(255,255,180,0.25) 60%, rgba(255,255,180,0) 100%)';
        }
        
        // Create detailed accessible aria-label using accessibility utilities
        const gameState = {
          selectedStars,
          nextStar,
          isPatternCompleted,
          countingAnimationActive,
          currentCountingIndex,
          showQuestionPanel: false, // Not directly available in this component
          showFinalDecision,
          savedPatterns,
          suggestedStartStar,
          startPointerVisible
        };
        
        const ariaLabel = createDetailedStarAriaLabel(i, gameState);
        
        // Handle keyboard navigation for this star
        const handleKeyDown = (e: React.KeyboardEvent, starIndex: number) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (isClickable) {
              onStarClick(starIndex);
            }
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const navigation = ARROW_NAVIGATION[starIndex as keyof typeof ARROW_NAVIGATION];
            let nextStarIndex: number | null = null;
            
            switch (e.key) {
              case 'ArrowUp':
                nextStarIndex = navigation.up;
                break;
              case 'ArrowDown':
                nextStarIndex = navigation.down;
                break;
              case 'ArrowLeft':
                nextStarIndex = navigation.left;
                break;
              case 'ArrowRight':
                nextStarIndex = navigation.right;
                break;
            }
            
            if (nextStarIndex !== null) {
              const nextStarElement = document.querySelector(`[data-star-index="${nextStarIndex}"]`) as HTMLElement;
              if (nextStarElement) {
                nextStarElement.focus();
              }
            }
          }
        };
        
        return (
          <React.Fragment key={i}>
            {/* Glow behind the star */}
            <span
              style={{
                position: 'absolute',
                top,
                left,
                transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                ['--rotation' as string]: `${STAR_ROTATIONS[i]}deg`,
                zIndex: 7,
                width: '5vw',
                minWidth: 60,
                maxWidth: 120,
                height: '5vw',
                minHeight: 60,
                maxHeight: 120,
                borderRadius: '70%',
                background: starBackground,
                filter: 'blur(15px)',
                pointerEvents: 'none',
                userSelect: 'none',
                transition: patternFading ? 'all 2s ease-out' : 'all 0.3s ease-in-out',
                opacity: patternFading && isActive ? 0.05 : 1, // Fade out glow for selected stars
                animation: patternFading && isActive
                  ? 'none' // Stop animations during fade
                  : countingAnimationActive && glowLevel === 2
                    ? 'glowPulse 0.4s ease-in-out infinite alternate'
                    : isSuggestedStart
                      ? 'glowPulse 1s ease-in-out infinite alternate'
                      : isDemoTargetStar
                        ? 'glowPulse 0.6s ease-in-out infinite alternate'
                        : isPatternStar 
                          ? 'glowPulse 2s ease-in-out infinite' 
                          : 'none',
              }}
            />
            {/* Independent selection circle - always fully visible when star is focused */}
            {focusedStarIndex === i && (
              <div
                style={{
                  position: 'absolute',
                  top,
                  left,
                  transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                  width: '8vw',
                  minWidth: 60,
                  maxWidth: 110,
                  height: '8vw',
                  minHeight: 60,
                  maxHeight: 110,
                  border: '4px solid #ffffff',
                  borderRadius: '50%',
                  boxShadow: '0 0 0 2px rgba(0, 0, 0, 0.8)',
                  zIndex: 9, // Between glow (7) and star (8)
                  pointerEvents: 'none',
                  opacity: 1, // Always full opacity regardless of star state
                  transition: 'all 0.3s ease-in-out',
                }}
              />
            )}
            <img
              src={starImage.src}
              alt={`Star ${i + 1}`}
              data-star-index={i}
              tabIndex={isDemoMode ? -1 : TAB_ORDER.indexOf(i) + starTabIndexOffset}
              role="button"
              aria-label={ariaLabel}
                             onClick={() => {
                 if (!inputDisabled && !isDemoMode && !countingAnimationActive) {
                   onStarClick(i);
                 }
               }}
               onKeyDown={(e) => {
                 if (!inputDisabled && !isDemoMode && !countingAnimationActive && (e.key === 'Enter' || e.key === ' ')) {
                   e.preventDefault();
                   onStarClick(i);
                 }
               }}
               onFocus={() => setFocusedStarIndex(i)}
               onBlur={() => setFocusedStarIndex(null)}
               aria-disabled={inputDisabled || isDemoMode || countingAnimationActive}
              style={{
                position: 'absolute',
                top,
                left,
                width: '6.3vw', // scaled from 7vw
                minWidth: 43.2, // scaled from 48
                maxWidth: 81, // scaled from 90
                height: 'auto',
                zIndex: 8,
                pointerEvents: isClickable ? 'auto' : 'none',
                userSelect: 'none',
                transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                filter: countingAnimationActive
                  ? glowLevel === 2
                    ? `drop-shadow(0 0 27px rgba(255,215,0,1)) drop-shadow(0 0 45px rgba(255,215,0,0.8)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                      (STAR_SHADOW_SPREAD > 0
                        ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                        : '')
                    : glowLevel === 1
                      ? `drop-shadow(0 0 13.5px rgba(255,255,180,0.6)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                        (STAR_SHADOW_SPREAD > 0
                          ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                          : '')
                      : 'drop-shadow(0 4px 0px rgba(0,0,0,0.2))'
                  : isDemoTargetStar
                    ? `drop-shadow(0 0 25px rgba(255,215,0,0.9)) drop-shadow(0 0 40px rgba(255,215,0,0.6)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                      (STAR_SHADOW_SPREAD > 0
                        ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                        : '')
                    : isSuggestedStart
                      ? `drop-shadow(0 0 25px rgba(0,191,255,0.9)) drop-shadow(0 0 40px rgba(0,191,255,0.6)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                        (STAR_SHADOW_SPREAD > 0
                          ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                          : '')
                      : isPatternStar
                        ? `drop-shadow(0 0 20px rgba(255,215,0,0.8)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                          (STAR_SHADOW_SPREAD > 0
                            ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                            : '')
                        : isActive
                          ? `drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                            (STAR_SHADOW_SPREAD > 0
                              ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                              : '')
                          : 'drop-shadow(0 4px 0px rgba(0,0,0,0.3))',
                cursor: (!inputDisabled && !isDemoMode && !countingAnimationActive && isClickable) ? 'pointer' : 'default',
                transition: patternFading ? 'all 2s ease-out' : 'all 0.3s ease-in-out',
                opacity: patternFading && isActive
                  ? 0.1
                  : countingAnimationActive
                    ? glowLevel === 2 
                      ? 1 
                      : glowLevel === 1 
                        ? 0.8 
                        : 0.3
                    : isDemoTargetStar
                      ? 1
                      : isSuggestedStart
                        ? 1
                        : showFinalDecision
                          ? 0.3
                          : isDemoMode
                            ? (isActive ? 0.8 : 0.2)
                            : isActive ? 1 : 0.2,
                animation: countingAnimationActive && glowLevel === 2
                  ? 'starGlow 0.4s ease-in-out infinite alternate'
                  : isDemoTargetStar
                    ? 'starGlow 0.6s ease-in-out infinite alternate'
                    : isSuggestedStart
                      ? 'starGlow 1s ease-in-out infinite alternate'
                    : isPatternStar 
                      ? 'starGlow 2s ease-in-out infinite' 
                      : isActive 
                        ? 'starGlitter 3s ease-in-out infinite' 
                        : 'none',
              }}
            />
            <span
              style={{
                position: 'absolute',
                top,
                left,
                transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                ['--rotation' as string]: `${STAR_ROTATIONS[i]}deg`,
                zIndex: 9,
                color: isPatternStar ? '#FFD700' : isActive ? '#fffbe9' : '#888',
                fontWeight: 700,
                fontSize: '2vw',
                textShadow: isPatternStar
                  ? '0 1px 4px #2d2d2d, 0 0 12px #FFD700, 0 0 20px #FFD700'
                  : isActive
                    ? '0 1px 4px #2d2d2d, 0 0 8px #fffbe9'
                    : '0 1px 4px #fff, 0 0 2px #fff',
                pointerEvents: 'none',
                userSelect: 'none',
                fontFamily: 'var(--font-work-sans), sans-serif',
                transition: 'all 0.3s ease-in-out',
                animation: isPatternStar ? 'starPulse 2s ease-in-out infinite' : 'none',
                opacity: showFinalDecision ? 0.5 : 1,
                display: 'none',
              }}
            >
              {i + 1}
            </span>
          </React.Fragment>
        );
      })}
      
      {/* Star animations */}
      <style>{`
        @keyframes glowPulse {
          0% {
            filter: blur(15px);
          }
          100% {
            filter: blur(20px) brightness(1.2);
          }
        }
        
        @keyframes starGlow {
          0% {
            filter: drop-shadow(0 0 20px rgba(255,215,0,0.8));
          }
          100% {
            filter: drop-shadow(0 0 30px rgba(255,215,0,1)) drop-shadow(0 0 40px rgba(255,215,0,0.6));
          }
        }
        
        @keyframes starGlitter {
          0%, 100% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.3));
          }
          50% {
            filter: drop-shadow(0 4px 0px rgba(0,0,0,0.3)) drop-shadow(0 0 10px rgba(255,255,255,0.3));
          }
        }
        
        @keyframes starPulse {
          0%, 100% {
            transform: translate(-50%, -50%) rotate(var(--rotation)) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) rotate(var(--rotation)) scale(1.1);
          }
        }
        
        /* Remove default focus outline since we use custom selection circle */
        img[tabindex]:focus {
          outline: none !important;
        }
        
        img[tabindex]:focus-visible {
          outline: none !important;
        }
      `}</style>
    </>
  );
}