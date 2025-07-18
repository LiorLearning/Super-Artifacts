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

interface SavedPatternProps {
  pattern: number[];
  index: number;
  starPositions: StarPosition[];
  isAnimating: boolean;
  customStyle?: React.CSSProperties;
  customWidth?: number;
  customHeight?: number;
  customStrokeWidth?: number;
  customStarSize?: number;
}

const PANEL_WIDTH = 400;
const PANEL_HEIGHT = 300;

function calculateMiniArrowPath(from: StarPosition, to: StarPosition, panelIndex: number, offsetX: number, offsetY: number, width: number = PANEL_WIDTH, height: number = PANEL_HEIGHT): string {
  // Convert percentage positions to panel coordinates with centering offset
  const fromX = (parseFloat(from.left) / 100) * width * 0.95 + offsetX;
  const fromY = (parseFloat(from.top) / 100) * height * 0.95 + offsetY;
  const toX = (parseFloat(to.left) / 100) * width * 0.95 + offsetX;
  const toY = (parseFloat(to.top) / 100) * height * 0.95 + offsetY;
  
  const dx = toX - fromX;
  const dy = toY - fromY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < 15) {
    return `M ${fromX} ${fromY} L ${toX} ${toY}`;
  } else {
    const mx = (fromX + toX) / 2;
    const my = (fromY + toY) / 2;
    const norm = Math.sqrt(dx * dx + dy * dy) || 1;
    const offset = Math.min(distance * 0.25, 20);
    const perpX = -dy / norm * offset;
    const perpY = dx / norm * offset;
    return `M ${fromX} ${fromY} Q ${mx + perpX} ${my + perpY} ${toX} ${toY}`;
  }
}

const SavedPattern = React.memo<SavedPatternProps>(({ 
  pattern, 
  index, 
  starPositions, 
  isAnimating,
  customStyle = {},
  customWidth = PANEL_WIDTH,
  customHeight = PANEL_HEIGHT,
  customStrokeWidth = 1,
  customStarSize = 16
}) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [animationProgress, setAnimationProgress] = useState(0);
  
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (isAnimating) {
      setAnimationProgress(0);
      const timer = setTimeout(() => {
        setAnimationProgress(1);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  // Calculate bounding box and centering offsets
  const patternPositions = pattern.map(starIndex => starPositions[starIndex]);
  const leftValues = patternPositions.map(pos => parseFloat(pos.left));
  const topValues = patternPositions.map(pos => parseFloat(pos.top));
  
  const minLeft = Math.min(...leftValues);
  const maxLeft = Math.max(...leftValues);
  const minTop = Math.min(...topValues);
  const maxTop = Math.max(...topValues);
  
  const patternCenterX = (minLeft + maxLeft) / 2 / 100 * customWidth * 0.95;
  const patternCenterY = (minTop + maxTop) / 2 / 100 * customHeight * 0.95;
  
  const offsetX = customWidth / 2 - patternCenterX;
  const offsetY = customHeight / 2 - patternCenterY;

  // Generate arrows for this pattern with proper centering
  const arrows: ArrowSegment[] = [];
  for (let i = 0; i < pattern.length; i++) {
    const fromIndex = pattern[i];
    const toIndex = pattern[(i + 1) % pattern.length];
    arrows.push({
      id: `saved-arrow-${index}-${i}`,
      fromStar: fromIndex,
      toStar: toIndex,
      path: calculateMiniArrowPath(starPositions[fromIndex], starPositions[toIndex], index, offsetX, offsetY, customWidth, customHeight)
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
    transform: isAnimating 
      ? `translateX(${(1 - animationProgress) * 300}px) scale(${0.5 + animationProgress * 0.5})` 
      : 'translateX(0) scale(1)',
    opacity: isAnimating ? animationProgress : 1,
    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    zIndex: 50,
    overflow: 'hidden',
    position: 'relative',
  };

  return (
    <div style={{ ...defaultStyle, ...customStyle }}>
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
            <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id={`arrow-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd700" stopOpacity="0.9"/>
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
            opacity={0.9}
            filter={`url(#cosmic-glow-${index})`}
            style={{
              transition: 'all 0.3s ease-in-out',
              strokeDasharray: isAnimating ? '100' : 'none',
              strokeDashoffset: isAnimating ? `${100 * (1 - animationProgress)}` : '0',
              animationDelay: `${arrowIndex * 0.1}s`,
            }}
          />
        ))}
      </svg>

      {/* Mini stars */}
      {pattern.map((starIndex, patternIndex) => {
        const pos = starPositions[starIndex];
        const x = (parseFloat(pos.left) / 100) * customWidth * 0.95 + offsetX;
        const y = (parseFloat(pos.top) / 100) * customHeight * 0.95 + offsetY;
        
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
              boxShadow: '0 0 4px rgba(255, 215, 0, 0.5), 0 0 8px rgba(255, 215, 0, 0.2)',
              zIndex: 2,
              opacity: isAnimating ? animationProgress : 1,
              transition: 'all 0.3s ease-in-out',
              animation: isAnimating ? 'miniStarGlow 0.6s ease-in-out infinite alternate' : 'none',
              animationDelay: `${patternIndex * 0.1}s`,
            }}
          />
        );
      })}
    </div>
  );
});

SavedPattern.displayName = 'SavedPattern';

export default SavedPattern;