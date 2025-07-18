import React, { useEffect, useState } from 'react';
import SavedPattern from './SavedPattern';

interface StarPosition {
  top: string;
  left: string;
}

interface SavedPatternsPanelProps {
  savedPatterns: number[][];
  starPositions: StarPosition[];
  containerRect: DOMRect | null;
}

interface SavedPatternForPanelProps {
  pattern: number[];
  index: number;
  starPositions: StarPosition[];
  isAnimating: boolean;
}

// Scale down the patterns for the side panel
const PANEL_WIDTH = 400; // Increased from 200 to 500 (2.5x)
const PANEL_HEIGHT = 300; // Increased from 150 to 375 (2.5x)
const PANEL_MARGIN = 10; // Increased margin proportionally

function SavedPatternForPanel({ 
  pattern, 
  index, 
  starPositions, 
  isAnimating 
}: SavedPatternForPanelProps) {
  const topPosition = index * (PANEL_HEIGHT + PANEL_MARGIN) + 20; // Reduced from 30 to 20 for more compact spacing

  return (
    <div
      style={{
        position: 'absolute',
        top: `${topPosition}px`,
        right: '20px', // Increased from 20px to 30px for better spacing
      }}
    >
      <SavedPattern
        pattern={pattern}
        index={index}
        starPositions={starPositions}
        isAnimating={isAnimating}
      />
    </div>
  );
}

function SavedPatternsPanel({ 
  savedPatterns, 
  starPositions, 
  containerRect 
}: SavedPatternsPanelProps) {
  const [animatingPattern, setAnimatingPattern] = useState<number | null>(null);

  useEffect(() => {
    if (savedPatterns.length > 0) {
      const latestIndex = savedPatterns.length - 1;
      setAnimatingPattern(latestIndex);
      
      // Reset animation after it completes
      const timer = setTimeout(() => {
        setAnimatingPattern(null);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [savedPatterns.length]);

  // Add CSS animation for mini star glow
  useEffect(() => {
    if (!document.getElementById('miniStarGlowStyle')) {
      const style = document.createElement('style');
      style.id = 'miniStarGlowStyle';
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
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (savedPatterns.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: `${PANEL_WIDTH + 20}px`, // Increased padding from 40px to 60px for larger panels
        height: '300vh',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      {/* Saved patterns */}
      {savedPatterns.map((pattern, index) => (
        <SavedPatternForPanel
          key={`pattern-${index}`}
          pattern={pattern}
          index={index}
          starPositions={starPositions}
          isAnimating={animatingPattern === index}
        />
      ))}
    </div>
  );
}

export { default as SavedPattern } from './SavedPattern';
export default SavedPatternsPanel;