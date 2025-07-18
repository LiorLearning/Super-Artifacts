import { useGameState, useNarrations } from '../state-utils';
import { BaseProps } from '../utils/types';
import { Button } from '@/components/ui/button';
import React, { useEffect, useRef, useState } from 'react';
import QuestionPanel from '../components/QuestionPanel';
import SavedPatternsPanel, { SavedPattern } from '../components/SavedPatternsPanel';
import { sounds } from '../utils/sound';
import PatternCompletionAnimation from '../components/PatternCompletionAnimation';
import ConfettiAnimation from '../components/ConfettiAnimation';

// Asset imports
import starImage from '../counting-stars-assets/image/star.png';
import pointerImage from '../counting-stars-assets/image/pointer.png';
import surfaceImage from '../counting-stars-assets/image/surface.png';
import shelbyImage from '../counting-stars-assets/image/shelby.png';
import backgroundImage from '../counting-stars-assets/image/background.png';
import correctImage from '../counting-stars-assets/image/correct.png';

// ShiningStarsOverlay: overlays a few softly glowing, animated circles
const shiningStars = [
  { top: '20%', left: '30%', size: 12, delay: 0 },
  { top: '40%', left: '60%', size: 10, delay: 1 },
  { top: '65%', left: '25%', size: 8, delay: 2 },
  { top: '75%', left: '70%', size: 14, delay: 0.5 },
  { top: '55%', left: '80%', size: 9, delay: 1.5 },
];

function ShiningStarsOverlay() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
      {shiningStars.map((star, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fffbe9 60%, #fff0 100%)',
            boxShadow: '0 0 12px 4px #fffbe9',
            opacity: 0.7,
            animation: `shine 2.2s ${star.delay}s infinite ease-in-out`,
          }}
        />
      ))}
      <style>{`
        @keyframes shine {
          0%, 100% { opacity: 0.7; box-shadow: 0 0 12px 4px #fffbe9; }
          40% { opacity: 1; box-shadow: 0 0 24px 8px #fffbe9; }
          60% { opacity: 0.5; box-shadow: 0 0 8px 2px #fffbe9; }
        }
      `}</style>
    </div>
  );
}

// FloatingNebula: softly colored, blurred blobs that drift slowly
function FloatingNebula() {
  return (
    <>
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '60%',
        width: 220,
        height: 120,
        background: 'radial-gradient(circle at 30% 30%, #aaf 0%, #fff0 80%)',
        opacity: 0.13,
        filter: 'blur(24px)',
        animation: 'drift1 38s linear infinite alternate',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: '60%',
        left: '20%',
        width: 180,
        height: 100,
        background: 'radial-gradient(circle at 60% 60%, #f9f 0%, #fff0 80%)',
        opacity: 0.10,
        filter: 'blur(20px)',
        animation: 'drift2 44s linear infinite alternate',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <style>{`
        @keyframes drift1 {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-60px) translateY(30px); }
        }
        @keyframes drift2 {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(80px) translateY(-20px); }
        }
      `}</style>
    </>
  );
}

// ShootingStarsOverlay: occasionally animates a shooting star across the screen
function ShootingStarsOverlay() {
  const [shootingStar, setShootingStar] = useState(null as null | { key: number, top: string, left: string, angle: number });
  const starKey = useRef(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    function launchStar() {
      // Randomize position and angle
      const top = `${10 + Math.random() * 70}%`;
      const left = `${5 + Math.random() * 70}%`;
      const angle = -20 + Math.random() * 40; // -20 to +20 degrees
      starKey.current += 1;
      setShootingStar({ key: starKey.current, top, left, angle });
      // Next star in 10-20 seconds
      timeout = setTimeout(launchStar, 10000 + Math.random() * 10000);
    }
    timeout = setTimeout(launchStar, 4000 + Math.random() * 6000); // first star
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      {shootingStar && (
        <div
          key={shootingStar.key}
          style={{
            position: 'absolute',
            top: shootingStar.top,
            left: shootingStar.left,
            width: 2,
            height: 60,
            background: 'linear-gradient(180deg, #fffbe9 0%, #fff0 80%)',
            borderRadius: 2,
            opacity: 0.7,
            transform: `rotate(${shootingStar.angle}deg)`,
            pointerEvents: 'none',
            zIndex: 2,
            animation: 'shooting-star 1.1s linear',
          }}
          onAnimationEnd={() => setShootingStar(null)}
        />
      )}
      <style>{`
        @keyframes shooting-star {
          0% { opacity: 0; transform: translateY(0) scaleY(0.5) rotate(var(--angle, 0deg)); }
          10% { opacity: 0.7; }
          80% { opacity: 0.7; }
          100% { opacity: 0; transform: translateY(120px) scaleY(1.2) rotate(var(--angle, 0deg)); }
        }
      `}</style>
    </>
  );
}

// === Adjustable variables for image position and scale ===
// const SURFACE_SCALE = 0.5; // 1 = original, 2 = double size, etc.
// const SURFACE_LEFT_DIST = '0vw'; // distance from left edge
// const SURFACE_BOTTOM_DIST = '-20vh'; // distance from bottom edge
// const SHELBY_SCALE = 0.75;
// const SHELBY_LEFT_DIST = '2vw';
// const SHELBY_BOTTOM_DIST = '8vh';
// =========================================

// === Star Grid Positioning ===
const STAR_GRID_OFFSET_X = '-5%'; // Horizontal offset for entire star grid (positive moves right, negative moves left)
const STAR_GRID_OFFSET_Y = '-5%'; // Vertical offset for entire star grid (positive moves down, negative moves up)

// === Star positions (percentages of container) ===
const STAR_POSITIONS = [
  { top: '20%', left: '64%' }, // 1
  { top: '18%', left: '52%' }, // 2
  { top: '38%', left: '70%' }, // 3
  { top: '59%', left: '67%' }, // 4
  { top: '65%', left: '56%' }, // 5
  { top: '53%', left: '43%' }, // 6
  { top: '32%', left: '42%' }, // 7
  { top: '40%', left: '56%' }, // 8 (center-ish)
];
// =========================================

// === Star shadow variables ===
const STAR_SHADOW_OPACITY = 0.8; // 0 to 1
const STAR_SHADOW_BLUR = 0; // px
const STAR_SHADOW_SPREAD = 200; // px (simulated by a second shadow)
// ============================

// === Stable random rotation for each star ===
const STAR_ROTATIONS = [
  12,  // 1
  -18, // 2
  7,   // 3
  23,  // 4
  -5,  // 5
  15,  // 6
  -12, // 7
  8,   // 8
];
// =========================================

// === Glow-stars (background, not main stars) ===
const GLOW_STAR_POSITIONS = [
  { top: '8%', left: '12%' },
  { top: '18%', left: '85%' },
  { top: '80%', left: '20%' },
  { top: '75%', left: '80%' },
  { top: '60%', left: '10%' },
  { top: '10%', left: '70%' },
  { top: '85%', left: '60%' },
  { top: '30%', left: '90%' },
  { top: '90%', left: '40%' },
];
const GLOW_STAR_SIZE = '1.5vw';       // Reduced from 3vw to 1.5vw (50% smaller)
const GLOW_STAR_MIN = 12;             // Reduced from 24 to 12 (50% smaller)
const GLOW_STAR_MAX = 24;             // Reduced from 48 to 24 (50% smaller)
const GLOW_STAR_BLUR = 8;             // Reduced from 18 to 8 (more subtle)
const GLOW_STAR_OPACITY = 0.08;       // Reduced from 0.18 to 0.08 (more subtle)

// MoonCounter: displays current star count in a moon/asteroid shape
function MoonCounter({ count }: { count: number }) {
  const [isGlittering, setIsGlittering] = useState(false);
  const [prevCount, setPrevCount] = useState(count);

  // Trigger glitter animation when count changes
  useEffect(() => {
    if (count > prevCount) {
      setIsGlittering(true);
      setTimeout(() => setIsGlittering(false), 1000); // Animation duration
    }
    setPrevCount(count);
  }, [count, prevCount]);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: MOON_TOP,
          left: MOON_LEFT,
          width: MOON_SIZE,
          height: MOON_SIZE,
          minWidth: MOON_MIN_SIZE,
          minHeight: MOON_MIN_SIZE,
          maxWidth: MOON_MAX_SIZE,
          maxHeight: MOON_MAX_SIZE,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.95) 0%, rgba(250,250,250,0.9) 30%, rgba(240,240,240,0.95) 60%, rgba(220,220,220,1) 100%)',
          border: '3px solid rgba(200,200,200,0.8)',
          boxShadow: 
            'inset -3px -3px 12px rgba(0,0,0,0.4), ' +
            'inset 3px 3px 8px rgba(255,255,255,0.6), ' +
            '0 0 30px rgba(200,200,200,0.7), ' +
            '0 6px 20px rgba(0,0,0,0.6)',
          zIndex: MOON_ZINDEX,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(-15deg)',
          animation: `moonFloat 6s ease-in-out infinite${isGlittering ? ', moonGlitter 1s ease-out' : ''}`,
          filter: isGlittering ? 'brightness(1.3) saturate(1.4)' : 'brightness(1)',
          transition: 'filter 0.3s ease',
        }}
      >
        {/* Crater effects */}
        <div
          style={{
            position: 'absolute',
            width: '25%',
            height: '25%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(180,180,180,0.8) 0%, rgba(210,210,210,0.3) 100%)',
            top: '20%',
            right: '25%',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '15%',
            height: '15%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(170,170,170,0.7) 0%, rgba(200,200,200,0.3) 100%)',
            bottom: '25%',
            left: '30%',
            boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.4)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '12%',
            height: '12%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(160,160,160,0.6) 0%, rgba(190,190,190,0.3) 100%)',
            top: '60%',
            right: '40%',
            boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.3)',
          }}
        />
        
                {/* Count display */}
        <span
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '4.5vw',
            fontWeight: '800',
            textShadow: 
              '0 2px 4px rgba(0,0,0,0.3), ' +
              '0 4px 8px rgba(102,126,234,0.4), ' +
              '0 8px 16px rgba(118,75,162,0.3)',
            fontFamily: 'var(--font-work-sans), sans-serif',
            zIndex: 1,
            transform: 'rotate(15deg)',
            minWidth: '1.5em',
            textAlign: 'center',
            filter: isGlittering 
              ? 'drop-shadow(0 0 25px rgba(102,126,234,0.8)) drop-shadow(0 0 40px rgba(118,75,162,0.6)) brightness(1.2)'
              : 'drop-shadow(0 0 15px rgba(102,126,234,0.5)) drop-shadow(0 0 25px rgba(118,75,162,0.4))',
            transition: 'all 0.3s ease',
            animation: isGlittering ? 'countGlitter 1s ease-out' : 'none',
            position: 'relative',
          }}
        >
          {count}
        </span>
      </div>
      
      {/* Floating animation for the moon */}
      <style>{`
        @keyframes moonFloat {
          0%, 100% {
            transform: rotate(-15deg) translateY(0px) scale(1);
          }
          25% {
            transform: rotate(-12deg) translateY(-8px) scale(1.02);
          }
          50% {
            transform: rotate(-18deg) translateY(-4px) scale(1);
          }
          75% {
            transform: rotate(-15deg) translateY(-12px) scale(0.98);
          }
        }
        
        @keyframes moonGlitter {
          0% {
            box-shadow: 
              inset -3px -3px 12px rgba(0,0,0,0.4),
              inset 3px 3px 8px rgba(255,255,255,0.6),
              0 0 30px rgba(200,200,200,0.7),
              0 6px 20px rgba(0,0,0,0.6);
          }
          50% {
            box-shadow: 
              inset -3px -3px 12px rgba(0,0,0,0.4),
              inset 3px 3px 8px rgba(255,255,255,0.8),
              0 0 50px rgba(200,200,200,1),
              0 6px 20px rgba(0,0,0,0.6),
              0 0 80px rgba(255,255,255,0.4);
          }
          100% {
            box-shadow: 
              inset -3px -3px 12px rgba(0,0,0,0.4),
              inset 3px 3px 8px rgba(255,255,255,0.6),
              0 0 30px rgba(200,200,200,0.7),
              0 6px 20px rgba(0,0,0,0.6);
          }
        }
        
        @keyframes countGlitter {
          0% {
            transform: rotate(15deg) scale(1);
          }
          25% {
            transform: rotate(15deg) scale(1.15);
          }
          50% {
            transform: rotate(15deg) scale(1.1);
          }
          75% {
            transform: rotate(15deg) scale(1.05);
          }
          100% {
            transform: rotate(15deg) scale(1);
          }
        }
      `}</style>
    </>
  );
}

function GlowStarsBackground() {
  return (
    <>
      {GLOW_STAR_POSITIONS.map((pos, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: pos.top,
            left: pos.left,
            width: GLOW_STAR_SIZE,
            minWidth: GLOW_STAR_MIN,
            maxWidth: GLOW_STAR_MAX,
            height: GLOW_STAR_SIZE,
            minHeight: GLOW_STAR_MIN,
            maxHeight: GLOW_STAR_MAX,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(255,255,200,${GLOW_STAR_OPACITY}) 0%, rgba(255,255,200,0) 100%)`,
            filter: `blur(${GLOW_STAR_BLUR}px)`,
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 2,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
}

function StarsLayout() {
  return (
    <>
      {STAR_POSITIONS.map((pos, i) => {
        const offsetPos = getOffsetStarPosition(pos);
        return (
          <React.Fragment key={i}>
            {/* Glow behind the star */}
            <span
              style={{
                position: 'absolute',
                top: offsetPos.top,
                left: offsetPos.left,
              transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg)`,
              zIndex: 9,
              width: '5vw',
              minWidth: 60,
              maxWidth: 120,
              height: '5vw',
              minHeight: 60,
              maxHeight: 120,
              borderRadius: '70%',
              background: 'radial-gradient(circle, rgba(255,255,180,0.45) 0%, rgba(255,255,180,0.18) 60%, rgba(255,255,180,0) 100%)',
              filter: 'blur(15px)',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />
          <img
            src="/counting-stars-assets/image/star.png"
            alt={`Star ${i + 1}`}
            style={{
              position: 'absolute',
              top: offsetPos.top,
              left: offsetPos.left,
              width: '7vw',
              minWidth: 48,
              maxWidth: 90,
              height: 'auto',
              zIndex: 10,
              pointerEvents: 'none',
              userSelect: 'none',
              transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg)`,
              filter:
                `drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                (STAR_SHADOW_SPREAD > 0
                  ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                  : ''),
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: offsetPos.top,
              left: offsetPos.left,
              transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg)`,
              zIndex: 11,
              color: '#2d2d2d',
              fontWeight: 700,
              fontSize: '2vw',
              textShadow: '0 1px 4px #fff, 0 0 2px #fff',
              pointerEvents: 'none',
              userSelect: 'none',
              fontFamily: 'var(--font-work-sans), sans-serif',
              display: 'none',
            }}
          >
            {i + 1}
          </span>
        </React.Fragment>
        );
      })}
    </>
  );
}

// === Surface (moon) image variables for lower edge coverage ===
const SURFACE_TOP = 10; // e.g., 'auto' or '60vh' (leave undefined to anchor to bottom)
const SURFACE_LEFT = 0;        // e.g., '0', '5vw', etc.
const SURFACE_ZINDEX = 3;      // z-index for layering
const SURFACE_SCALE = 1;       // 1 = original size, 2 = double, etc.
const SURFACE_HEIGHT = '100%'; // Height of the surface image
// =========================================
// === Shelby image position and scale variables ===
const SHELBY_SCALE = 0.3;
const SHELBY_LEFT_DIST = '9vw';
const SHELBY_BOTTOM_DIST = '10vh';

// === Moon/Asteroid Counter positioning ===
const MOON_SIZE = '12vw';
const MOON_MIN_SIZE = 120;
const MOON_MAX_SIZE = 180;
const MOON_LEFT = '8vw';
const MOON_TOP = '12vh';
const MOON_ZINDEX = 15;
// =========================================

// === Arrow types and utilities ===
interface ArrowSegment {
  id: string;
  fromStar: number;
  toStar: number;
  isActive: boolean;
  isCompleted: boolean;
  path: string;
}

// Background Zoom Controls (similar to intro screen)
const BACKGROUND_ZOOM_DURATION = 30;     // Duration in seconds for zoom in/out cycle
const BACKGROUND_ZOOM_SCALE = 1.2;       // Maximum zoom scale (1.0 = no zoom, 1.2 = 20% zoom)

interface StarPosition {
  top: string;
  left: string;
}

// Apply grid offset to a star position
function getOffsetStarPosition(pos: StarPosition): StarPosition {
  const topPercent = parseFloat(pos.top);
  const leftPercent = parseFloat(pos.left);
  const offsetXPercent = parseFloat(STAR_GRID_OFFSET_X);
  const offsetYPercent = parseFloat(STAR_GRID_OFFSET_Y);
  
  return {
    top: `${topPercent + offsetYPercent}%`,
    left: `${leftPercent + offsetXPercent}%`,
  };
}

// Calculate pixel position of a star given container size
function getStarCenterPx(pos: StarPosition, container: DOMRect | null): { x: number; y: number } {
  if (!container) return { x: 0, y: 0 };
  const topPercent = parseFloat(pos.top) / 100;
  const leftPercent = parseFloat(pos.left) / 100;
  return {
    x: container.width * leftPercent,
    y: container.height * topPercent,
  };
}

// Calculate arrow path between two stars in pixel coordinates
function calculateArrowPathPx(from: StarPosition, to: StarPosition, container: DOMRect | null): string {
  const fromPx = getStarCenterPx(from, container);
  const toPx = getStarCenterPx(to, container);
  const dx = toPx.x - fromPx.x;
  const dy = toPx.y - fromPx.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  if (distance < 40) {
    // Short distance: straight line
    return `M ${fromPx.x} ${fromPx.y} L ${toPx.x} ${toPx.y}`;
  } else {
    // Curve: control point offset perpendicular to the line
    const mx = (fromPx.x + toPx.x) / 2;
    const my = (fromPx.y + toPx.y) / 2;
    // Perpendicular offset for curve
    const norm = Math.sqrt(dx * dx + dy * dy) || 1;
    const offset = Math.min(distance * 0.25, 60);
    const perpX = -dy / norm * offset;
    const perpY = dx / norm * offset;
    return `M ${fromPx.x} ${fromPx.y} Q ${mx + perpX} ${my + perpY} ${toPx.x} ${toPx.y}`;
  }
}

function ArrowSegment({ segment, isAnimating, container, countingAnimationActive = false }: { segment: ArrowSegment; isAnimating: boolean; container: DOMRect | null; countingAnimationActive?: boolean }) {
  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 8,
      }}
      width={container?.width || 0}
      height={container?.height || 0}
    >
      <defs>
        <filter id={`glow-${segment.id}`}>
          <feGaussianBlur stdDeviation={countingAnimationActive ? "1" : "3"} result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <path
        d={segment.path}
        stroke={segment.isActive ? '#fffbe9' : segment.isCompleted ? '#fffbe9' : '#fffbe9'}
        strokeWidth={segment.isActive ? 4 : segment.isCompleted ? 3 : 2}
        strokeLinecap="round"
        fill="none"
        opacity={countingAnimationActive 
          ? (segment.isActive ? 0.3 : segment.isCompleted ? 0.2 : 0.1)
          : (segment.isActive ? 1 : segment.isCompleted ? 0.6 : 0.4)}
        filter={segment.isActive ? `url(#glow-${segment.id})` : 'none'}
        style={{
          transition: 'all 0.3s ease-in-out',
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

export default function FirstScreen({ sendAdminMessage }: BaseProps) {
  // Helper function to debug and fallback sendAdminMessage
  const debugSendAdminMessage = (role: string, content: string, onComplete?: () => void) => {
    console.log('COUNTING STARS: Calling sendAdminMessage with:', { role, content });
    
    if (!sendAdminMessage) {
      console.error('COUNTING STARS: sendAdminMessage is not provided!');
      // Fallback: just call onComplete after a delay
      setTimeout(() => {
        console.log('COUNTING STARS: Using fallback for sendAdminMessage - calling onComplete');
        onComplete?.();
      }, 100);
      return;
    }
    
    try {
      const result = sendAdminMessage(role, content, () => {
        console.log('COUNTING STARS: sendAdminMessage onComplete called for:', content.substring(0, 50) + '...');
        onComplete?.();
      });
      
      if (result && result.catch) {
        result.catch((error: any) => {
          console.error('COUNTING STARS: sendAdminMessage failed:', error);
          // Fallback: call onComplete anyway
          setTimeout(() => {
            console.log('COUNTING STARS: Calling onComplete after sendAdminMessage error');
            onComplete?.();
          }, 100);
        });
      }
    } catch (error) {
      console.error('COUNTING STARS: Error calling sendAdminMessage:', error);
      // Fallback: call onComplete anyway
      setTimeout(() => {
        console.log('COUNTING STARS: Calling onComplete after sendAdminMessage exception');
        onComplete?.();
      }, 100);
    }
  };

  const { setGameState } = useGameState();
  const narration = useNarrations();
  const [selectedStars, setSelectedStars] = useState<number[]>([]); // order of selection
  const [arrows, setArrows] = useState<ArrowSegment[]>([]);
  const [animatingArrow, setAnimatingArrow] = useState<string | null>(null);
  const [nextStar, setNextStar] = useState<number | null>(null); // which star is clickable
  const [firstStar, setFirstStar] = useState<number | null>(null); // for closing loop
  const [isPatternCompleted, setIsPatternCompleted] = useState(false); // New state for pattern completion
  const [showQuestionPanel, setShowQuestionPanel] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showValidation, setShowValidation] = useState(false); // Show validation colors
  const [savedPatterns, setSavedPatterns] = useState<number[][]>([]); // Save previous patterns locally
  
  // New state for final decision mode
  const [showFinalDecision, setShowFinalDecision] = useState(false);
  const [animatingPatterns, setAnimatingPatterns] = useState(false);
  
  // New state variables for counting animation
  const [countingAnimationActive, setCountingAnimationActive] = useState(false);
  const [currentCountingIndex, setCurrentCountingIndex] = useState(0);
  const [countingStarZoomIndex, setCountingStarZoomIndex] = useState<number | null>(null);
  
  // New state variables for pointer animation
  const [pointerVisible, setPointerVisible] = useState(false);
  const [pointerPosition, setPointerPosition] = useState({ x: 0, y: 0 });

  // New state variables for random starting star
  const [suggestedStartStar, setSuggestedStartStar] = useState<number | null>(null);
  const [startPointerVisible, setStartPointerVisible] = useState(false);
  const [startPointerPosition, setStartPointerPosition] = useState({ x: 0, y: 0 });
  const [thirdPatternStartStar, setThirdPatternStartStar] = useState<number | null>(null); // Store third pattern start star

  // Demo mode state variables
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [demoStep, setDemoStep] = useState(0);
  const [demoPointerVisible, setDemoPointerVisible] = useState(false);
  const [demoPointerPosition, setDemoPointerPosition] = useState({ x: 0, y: 0 });
  const [demoSequence, setDemoSequence] = useState<number[]>([]);
  const [demoPointerClicking, setDemoPointerClicking] = useState(false);
  
  // Final celebration state variables
  const [showThumbsUp, setShowThumbsUp] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showBlackFilm, setShowBlackFilm] = useState(false);
  const [correctImagePhase, setCorrectImagePhase] = useState<'hidden' | 'appearing' | 'visible' | 'disappearing'>('hidden');
  const [yesButtonPressed, setYesButtonPressed] = useState(false);
  const [noButtonPressed, setNoButtonPressed] = useState(false);
  
  // Mute button state
  const [isBgmMuted, setIsBgmMuted] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerRect, setContainerRect] = useState<DOMRect | null>(null);
  
  // console.log('DEMO: Component state', { 
  //   isDemoMode, 
  //   containerRect: !!containerRect, 
  //   selectedStarsLength: selectedStars.length,
  //   demoPointerVisible,
  //   demoSequence: demoSequence.length 
  // });

  useEffect(() => {
    if (containerRef.current) {
      setContainerRect(containerRef.current.getBoundingClientRect());
    }
    const handleResize = () => {
      if (containerRef.current) {
        setContainerRect(containerRef.current.getBoundingClientRect());
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper: pick a random unconnected star
  const pickRandomUnconnected = (connected: number[]): number | null => {
    const all = Array.from({ length: STAR_POSITIONS.length }, (_, i) => i);
    const available = all.filter(i => !connected.includes(i));
    return available.length > 0 ? available[Math.floor(Math.random() * available.length)] : null;
  };

  // Demo functions
  const generateDemoSequence = (): number[] => {
    const sequence: number[] = [];
    let connected: number[] = [];
    
    // Pick random starting star
    const start = Math.floor(Math.random() * STAR_POSITIONS.length);
    sequence.push(start);
    connected.push(start);
    
    // Generate remaining sequence
    while (connected.length < STAR_POSITIONS.length) {
      const next = pickRandomUnconnected(connected);
      if (next !== null) {
        sequence.push(next);
        connected.push(next);
      }
    }
    
    return sequence;
  };

  const startDemoAnimation = () => {
    console.log('DEMO: startDemoAnimation called', { containerRect: !!containerRect });
    if (!containerRect) {
      console.error('DEMO: No containerRect available');
      return;
    }
    
    // Play demo start narration
    console.log('DEMO: Calling sendAdminMessage for DemoStart narration');
    debugSendAdminMessage(narration.DemoStart.role, narration.DemoStart.content, () => {
      console.log('DEMO: DemoStart narration onComplete callback triggered');
      // Generate demo sequence
      const sequence = generateDemoSequence();
      console.log('DEMO: Generated sequence:', sequence);
      
      // Reset all demo state
      setDemoSequence(sequence);
      setDemoStep(0);
      setDemoPointerVisible(true);
      setSelectedStars([]);
      setArrows([]);
      setFirstStar(null);
      setNextStar(null);
      setIsPatternCompleted(false);
      
      console.log('DEMO: Starting with first star:', sequence[0]);
      
      // Play pattern creation narration
      console.log('DEMO: Calling sendAdminMessage for DemoPatternCreation narration');
      debugSendAdminMessage(narration.DemoPatternCreation.role, narration.DemoPatternCreation.content, () => {
        console.log('DEMO: DemoPatternCreation narration onComplete callback triggered');
        // Start with first star
        animateDemoStep(sequence, 0, []);
      });
    });
  };

  const animateDemoStep = (sequence: number[], stepIndex: number, currentSelectedStars: number[]) => {
    console.log(`DEMO: animateDemoStep called - step ${stepIndex}, star ${sequence[stepIndex]}, selected: [${currentSelectedStars.join(',')}]`);
    
    if (!containerRect || stepIndex >= sequence.length) {
      console.error('DEMO: Invalid step or no containerRect', { containerRect: !!containerRect, stepIndex, sequenceLength: sequence.length });
      return;
    }
    
    const starIndex = sequence[stepIndex];
    const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
    const px = getStarCenterPx(starPos, containerRect);
    
    console.log(`DEMO: Moving pointer to star ${starIndex} at position (${px.x}, ${px.y})`);
    
    // Calculate pointer position
    const POINTER_WIDTH = 80;
    const POINTER_HEIGHT = 80;
    const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
    const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
    
    // Move pointer to star
    setDemoPointerPosition({
      x: px.x - TIP_OFFSET_X,
      y: px.y - TIP_OFFSET_Y
    });
    
    // Wait for pointer movement, then simulate click
    setTimeout(() => {
      console.log(`DEMO: About to simulate click on star ${starIndex}`);
      triggerPointerClick(); // Add click animation
      sounds.click(); // Play click sound
      simulateDemoClick(starIndex, sequence, stepIndex, currentSelectedStars);
    }, 1200); // Increased from 800ms to 1200ms to allow more time for narration
  };

  const simulateDemoClick = (starIndex: number, sequence: number[], stepIndex: number, currentSelectedStars: number[]) => {
    // Simulate the star click logic
    let newSelectedStars: number[];
    
    console.log(`Demo click: star ${starIndex}, step ${stepIndex}/${sequence.length - 1}, sequence:`, sequence);
    
    if (stepIndex === 0) {
      // First star
      setFirstStar(starIndex);
      newSelectedStars = [starIndex];
      setSelectedStars(newSelectedStars);
      
      // Play individual star count narration
      sendAdminMessage(narration.DemoStarClickOne.role, narration.DemoStarClickOne.content);
      
      if (sequence.length > 1) {
        const next = sequence[1];
        setNextStar(next);
        
        // Draw arrow
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[next]),
          containerRect
        );
        const newArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${next}`,
          fromStar: starIndex,
          toStar: next,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows([newArrow]);
        setAnimatingArrow(newArrow.id);
        setTimeout(() => setAnimatingArrow(null), 800);
      }
    } else {
      // Subsequent stars
      newSelectedStars = [...currentSelectedStars, starIndex];
      setSelectedStars(newSelectedStars);
      
      // Play individual star count narration based on count
      const starCount = newSelectedStars.length;
      const narrationKey = `DemoStarClick${starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      sendAdminMessage(narration[narrationKey].role, narration[narrationKey].content);
      
      // Check if this is the last star (8 total stars)
      if (newSelectedStars.length === STAR_POSITIONS.length) {
        const firstStarIndex = sequence[0]; // Use sequence directly instead of React state
        console.log('DEMO: Last star reached! Closing loop...', { 
          starIndex, 
          firstStarIndex, 
          firstStar, 
          newSelectedStars: newSelectedStars.length,
          sequence: sequence
        });
        
        // Last star - close the loop
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[firstStarIndex]),
          containerRect
        );
        const closingArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${firstStarIndex}`,
          fromStar: starIndex,
          toStar: firstStarIndex,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([closingArrow]));
        setAnimatingArrow(closingArrow.id);
        sounds.path(); // Play path sound when drawing closing arrow
        setNextStar(null);
        
        setTimeout(() => {
          console.log('DEMO: Setting pattern completed!');
          setAnimatingArrow(null);
          setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })));
          setIsPatternCompleted(true);
          setDemoPointerVisible(false);
          
          // Play pattern completion sound
          sounds.complete();
          
          // Add pattern completion narration for demo mode and wait for it to complete
          sendAdminMessage(narration.PatternComplete.role, narration.PatternComplete.content);
        }, 800);
        return; // Don't continue to next step for last star
      } else {
        // More stars to go
        const next = sequence[stepIndex + 1];
        setNextStar(next);
        
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[next]),
          containerRect
        );
        const newArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${next}`,
          fromStar: starIndex,
          toStar: next,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([newArrow]));
        setAnimatingArrow(newArrow.id);
        sounds.path(); // Play path sound when drawing arrow
        setTimeout(() => setAnimatingArrow(null), 800);
      }
    }
    
    // Continue to next step (only if not the last star)
    if (newSelectedStars.length < STAR_POSITIONS.length) {
      setTimeout(() => {
        setDemoStep(stepIndex + 1);
        animateDemoStep(sequence, stepIndex + 1, newSelectedStars);
      }, 2000); // Increased from 1200ms to 2000ms to allow narration to complete
    }
  };

  const moveDemoPointerToAnswer8 = () => {
    console.log('DEMO: Moving pointer to answer 8...');
    
    // Wait a bit for the question panel to fully render
    setTimeout(() => {
      // Find the "8" button in the DOM
      const button8 = Array.from(document.querySelectorAll('button')).find(btn => 
        btn.textContent?.trim() === '8' && btn.getAttribute('aria-label')?.includes('Select 8')
      ) as HTMLButtonElement;
      
      if (button8) {
        const rect = button8.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        console.log('DEMO: Found button 8 at position:', { centerX, centerY, rect });
        
        // Position demo pointer at button 8
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80;
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
        
        setDemoPointerVisible(true);
        setDemoPointerPosition({
          x: centerX - TIP_OFFSET_X,
          y: centerY - TIP_OFFSET_Y
        });
        
        console.log('DEMO: Pointer positioned at:', { x: centerX - TIP_OFFSET_X, y: centerY - TIP_OFFSET_Y });
        
        // After pointer movement, simulate clicking the "8" button
        setTimeout(() => {
          console.log('DEMO: Clicking button 8');
          triggerPointerClick(); // Add click animation
          sounds.click(); // Play click sound
          setSelectedAnswer(8);
          
          // Play correct answer narration
          sendAdminMessage(narration.DemoCorrectAnswer.role, narration.DemoCorrectAnswer.content, () => {
            // Reduced delay for OK button press
            setTimeout(() => {
              // Play OK button prompt narration before moving pointer
              sendAdminMessage(narration.DemoOkButtonPrompt.role, narration.DemoOkButtonPrompt.content, () => {
                moveDemoPointerToOkButton();
              });
            }, 800); // Reduced from 2500ms to 800ms
          });
        }, 1000);
      } else {
        console.error('DEMO: Could not find button 8 in DOM');
        // Fallback to just selecting the answer without pointer movement
        triggerPointerClick(); // Add click animation even in fallback
        sounds.click(); // Play click sound
        setSelectedAnswer(8);
        
        // Play correct answer narration
        sendAdminMessage(narration.DemoCorrectAnswer.role, narration.DemoCorrectAnswer.content, () => {
          setTimeout(() => {
            // Play OK button prompt narration before moving pointer
            sendAdminMessage(narration.DemoOkButtonPrompt.role, narration.DemoOkButtonPrompt.content, () => {
              moveDemoPointerToOkButton();
            });
          }, 800); // Reduced to match the main path timing
        });
      }
    }, 200); // Wait for panel to render
  };

  const moveDemoPointerToOkButton = () => {
    console.log('DEMO: Moving pointer to OK button...');
    
    // Wait a bit for the selection to take effect
    setTimeout(() => {
      // Find the OK button in the DOM
      const okButton = Array.from(document.querySelectorAll('button')).find(btn => {
        const img = btn.querySelector('img');
        return img && img.alt === 'OK';
      }) as HTMLButtonElement;
      
      if (okButton) {
        const rect = okButton.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        console.log('DEMO: Found OK button at position:', { centerX, centerY, rect });
        
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80;
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
        
        setDemoPointerPosition({
          x: centerX - TIP_OFFSET_X,
          y: centerY - TIP_OFFSET_Y
        });
        
        console.log('DEMO: Pointer positioned at OK button:', { x: centerX - TIP_OFFSET_X, y: centerY - TIP_OFFSET_Y });
        
        // After pointer movement, simulate clicking OK with visual press effect
        setTimeout(() => {
          console.log('DEMO: Pressing OK button');
          triggerPointerClick(); // Add click animation
          
          // Simulate mousedown to show button press effect
          const mouseDownEvent = new MouseEvent('mousedown', { bubbles: true });
          okButton.dispatchEvent(mouseDownEvent);
          
          // Wait a bit to show the pressed state, then release and click
          setTimeout(() => {
            console.log('DEMO: Releasing and clicking OK button');
            const mouseUpEvent = new MouseEvent('mouseup', { bubbles: true });
            okButton.dispatchEvent(mouseUpEvent);
            
            // Actually trigger the demo OK handler
            sounds.click(); // Play click sound
            handleDemoOk();
          }, 300); // Show pressed state for 300ms
        }, 800);
      } else {
        console.error('DEMO: Could not find OK button in DOM');
        // Fallback to just clicking OK without pointer movement
        sounds.click(); // Play click sound
        handleDemoOk();
      }
    }, 200); // Wait for selection to take effect
  };

  // Helper function to trigger pointer click animation
  const triggerPointerClick = () => {
    setDemoPointerClicking(true);
    setTimeout(() => setDemoPointerClicking(false), 200);
  };

  const handleDemoOk = () => {
    // Hide demo pointer and show validation
    setDemoPointerVisible(false);
    setShowValidation(true);
    
    setTimeout(() => {
      setShowValidation(false);
      
      // Play recounting start narration
      sendAdminMessage(narration.DemoRecountingStart.role, narration.DemoRecountingStart.content, () => {
        startDemoCountingAnimation();
        
        // After counting animation, end demo mode
        setTimeout(() => {
          // Play demo end narration
          sendAdminMessage(narration.DemoEnd.role, narration.DemoEnd.content, () => {
            // Save the demo pattern
            const newSavedPatterns = [...savedPatterns, selectedStars];
            setSavedPatterns(newSavedPatterns);
            
            // Reset for normal gameplay
            setSelectedStars([]);
            setArrows([]);
            setAnimatingArrow(null);
            setNextStar(null);
            setFirstStar(null);
            setIsPatternCompleted(false);
            setShowQuestionPanel(false);
            setSelectedAnswer(null);
            setShowValidation(false);
            setCountingAnimationActive(false);
            setCurrentCountingIndex(0);
            setCountingStarZoomIndex(null);
            setPointerVisible(false);
            
            // Reset third pattern star for fresh normal gameplay
            setThirdPatternStartStar(null);
            
            // Exit demo mode
            setIsDemoMode(false);
            
            // Start normal gameplay
            setTimeout(() => {
              selectRandomStartingStar();
            }, 1000);
          });
        }, selectedStars.length * 1200 + 800); // Updated from 700ms to 1200ms per star + buffer
      });
    }, 1500);
  };

  // Function to randomly select a starting star and show pointer
  const selectRandomStartingStar = () => {
    // Only proceed if containerRect is available
    if (!containerRect) {
      // If containerRect is not available, try again after a short delay
      setTimeout(() => {
        selectRandomStartingStar();
      }, 100);
      return;
    }
    
    let randomStarIndex: number;
    let narrationToUse: any;
    
    // Check if this is the third pattern
    if (savedPatterns.length === 2) {
      // Third pattern - use consistent star and different narration
      if (thirdPatternStartStar === null) {
        // First time setting third pattern star - choose randomly but store it
        randomStarIndex = Math.floor(Math.random() * STAR_POSITIONS.length);
        setThirdPatternStartStar(randomStarIndex);
      } else {
        // Use the stored third pattern star
        randomStarIndex = thirdPatternStartStar;
      }
      narrationToUse = narration.ThirdPatternStart;
    } else {
      // First or second pattern - use normal random selection
      randomStarIndex = Math.floor(Math.random() * STAR_POSITIONS.length);
      narrationToUse = narration.NewPatternStart;
    }
    
    const starPos = getOffsetStarPosition(STAR_POSITIONS[randomStarIndex]);
    const px = getStarCenterPx(starPos, containerRect);
    
    // Use same calibration constants as the counting pointer
    const POINTER_WIDTH = 80;
    const POINTER_HEIGHT = 80;
    const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
    const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
    
    // Set all states together immediately to avoid timing issues
    setSuggestedStartStar(randomStarIndex);
    setStartPointerPosition({ 
      x: px.x - TIP_OFFSET_X,
      y: px.y - TIP_OFFSET_Y
    });
    setStartPointerVisible(true);
    
    // Play appropriate pattern start narration after everything is set
    sendAdminMessage(narrationToUse.role, narrationToUse.content);
  };

  const handleStarClick = (starIndex: number) => {
    // Prevent clicks during demo mode
    if (isDemoMode) return;
    
    sounds.click(); // Play click sound
    
    // Prevent new patterns if we already have 3 or are in final decision mode
    if (savedPatterns.length >= 3 || showFinalDecision) return;
    
    // Hide the starting pointer when any star is clicked
    setStartPointerVisible(false);
    setSuggestedStartStar(null);
    
    // If no stars selected, this is the first pick
    if (selectedStars.length === 0) {
      // Reset any previous pattern states when starting fresh
      setIsPatternCompleted(false);
      setShowQuestionPanel(false);
      setSelectedAnswer(null);
      setShowValidation(false);
      
      setFirstStar(starIndex);
      setSelectedStars([starIndex]);
      
      // Play first star click narration
      sendAdminMessage(narration.StarClickOne.role, narration.StarClickOne.content);
      
      // Pick next random star
      const next = pickRandomUnconnected([starIndex]);
      setNextStar(next);
      if (next !== null) {
        // Draw arrow from first to next
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[next]),
          containerRect
        );
        const newArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${next}`,
          fromStar: starIndex,
          toStar: next,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows([newArrow]);
        setAnimatingArrow(newArrow.id);
        sounds.path(); // Play path sound when drawing arrow
        setTimeout(() => setAnimatingArrow(null), 800);
      }
      return;
    }
    // Only allow clicking the nextStar
    if (starIndex !== nextStar) return;
    const newSelectedStars = [...selectedStars, starIndex];
    setSelectedStars(newSelectedStars);
    
    // Play star click narration based on count
    const starCount = newSelectedStars.length;
    const narrationKey = `StarClick${starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
    sendAdminMessage(narration[narrationKey].role, narration[narrationKey].content);
    // If this is the last unconnected star, close the loop
    if (newSelectedStars.length === STAR_POSITIONS.length && firstStar !== null) {
      const path = calculateArrowPathPx(
        getOffsetStarPosition(STAR_POSITIONS[starIndex]),
        getOffsetStarPosition(STAR_POSITIONS[firstStar]),
        containerRect
      );
      const closingArrow: ArrowSegment = {
        id: `arrow-${starIndex}-${firstStar}`,
        fromStar: starIndex,
        toStar: firstStar,
        isActive: true,
        isCompleted: false,
        path,
      };
      setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([closingArrow]));
      setAnimatingArrow(closingArrow.id);
      sounds.path(); // Play path sound when drawing closing arrow
      setNextStar(null);
      setTimeout(() => {
        setAnimatingArrow(null);
        setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })));
        setIsPatternCompleted(true); // Mark pattern as completed
        
        // Play pattern completion sound
        sounds.complete();
        
        // Play pattern completion narration
        sendAdminMessage(narration.PatternComplete.role, narration.PatternComplete.content);
      }, 800);
      return;
    }
    // Otherwise, pick next random unconnected star
    const next = pickRandomUnconnected(newSelectedStars);
    setNextStar(next);
    if (next !== null) {
      const path = calculateArrowPathPx(
        getOffsetStarPosition(STAR_POSITIONS[starIndex]),
        getOffsetStarPosition(STAR_POSITIONS[next]),
        containerRect
      );
      const newArrow: ArrowSegment = {
        id: `arrow-${starIndex}-${next}`,
        fromStar: starIndex,
        toStar: next,
        isActive: true,
        isCompleted: false,
        path,
      };
      setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([newArrow]));
      setAnimatingArrow(newArrow.id);
      sounds.path(); // Play path sound when drawing arrow
      setTimeout(() => setAnimatingArrow(null), 800);
    }
  };

  const handleNextScreen = () => {
    sounds.click(); // Play click sound
    setGameState({ screen: 'second' });
  };

  // Function to start the sequential star counting animation with individual demo recount narrations
  const startDemoCountingAnimation = () => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    
    // Start with the first star immediately (no pre-recorded sentence)
    const animateNextStar = (index: number) => {
      if (index >= selectedStars.length) {
        // Animation complete
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        return;
      }
      
      const starIndex = selectedStars[index];
      setCurrentCountingIndex(index + 1); // Moon counter shows 1-8, not 0-7
      setCountingStarZoomIndex(starIndex);
      
      // Calculate pointer position for current star
      if (containerRect) {
        const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
        const px = getStarCenterPx(starPos, containerRect);
        
        // Calibration constants - adjust these to match your pointer image
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80; // Estimate based on aspect ratio
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4; // Where the tip is horizontally (80% from left)
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4; // Where the tip is vertically (90% from top)
        
        setPointerPosition({ 
          x: px.x - TIP_OFFSET_X, // Position so tip points to star center
          y: px.y - TIP_OFFSET_Y  // Position so tip points to star center
        });
      }
      
      // Play individual recount narration immediately when star is highlighted
      const starCount = index + 1;
      const narrationKey = `DemoRecount${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      sendAdminMessage(narration[narrationKey].role, narration[narrationKey].content);
      
      // Zoom in for longer duration, then move to next star with delay for narration to complete
      setTimeout(() => {
        setCountingStarZoomIndex(null);
        setTimeout(() => animateNextStar(index + 1), 200); // Brief pause between stars
      }, 1200); // Increased timing to allow narration to complete
    };
    
    animateNextStar(0);
  };

  // Function to start the sequential star counting animation
  const startCountingAnimation = () => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    
    // Start with the first star immediately (no pre-recorded sentence)
    const animateNextStar = (index: number) => {
      if (index >= selectedStars.length) {
        // Animation complete
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        return;
      }
      
      const starIndex = selectedStars[index];
      setCurrentCountingIndex(index + 1); // Moon counter shows 1-8, not 0-7
      setCountingStarZoomIndex(starIndex);
      
      // Calculate pointer position for current star
      if (containerRect) {
        const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
        const px = getStarCenterPx(starPos, containerRect);
        
        // Calibration constants - adjust these to match your pointer image
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80; // Estimate based on aspect ratio
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4; // Where the tip is horizontally (80% from left)
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4; // Where the tip is vertically (90% from top)
        
        setPointerPosition({ 
          x: px.x - TIP_OFFSET_X, // Position so tip points to star center
          y: px.y - TIP_OFFSET_Y  // Position so tip points to star center
        });
      }
      
      // Play individual recount narration immediately when star is highlighted
      const starCount = index + 1;
      const narrationKey = `DemoRecount${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      sendAdminMessage(narration[narrationKey].role, narration[narrationKey].content);
      
      // Zoom in for longer duration, then move to next star with delay for narration to complete
      setTimeout(() => {
        setCountingStarZoomIndex(null);
        setTimeout(() => animateNextStar(index + 1), 200); // Brief pause between stars
      }, 1200); // Increased timing to allow narration to complete
    };
    
    animateNextStar(0);
  };

  // Function to reset the star pattern to initial state
  const resetStarPattern = () => {
    setSelectedStars([]);
    setArrows([]);
    setAnimatingArrow(null);
    setNextStar(null);
    setFirstStar(null);
    setIsPatternCompleted(false);
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
    setCountingAnimationActive(false);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(false);
    setSuggestedStartStar(null);
    setStartPointerVisible(false);
    
    // Only reset thirdPatternStartStar when all patterns are complete or starting over
    if (savedPatterns.length >= 3) {
      setThirdPatternStartStar(null);
    }
    
    // After a short delay, select a new random starting star
    setTimeout(() => {
      selectRandomStartingStar();
    }, 1500); // Increased from 500ms to 1500ms for longer wait
  };

  // Function to save current pattern and reset
  const savePatternAndReset = () => {
    // Immediately reset critical states to prevent race condition with useEffect
    setIsPatternCompleted(false);
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
    
    // Save the current pattern locally
    const newSavedPatterns = [...savedPatterns, selectedStars];
    setSavedPatterns(newSavedPatterns);
    
    // Check if we've completed 3 patterns
    if (newSavedPatterns.length >= 3) {
      // Start the final decision flow
      setTimeout(() => {
        resetStarPattern();
        // First show the patterns and start animation
        setAnimatingPatterns(true);
        setTimeout(() => {
          setShowFinalDecision(true);
          
          // Play final intro narration
          sendAdminMessage(narration.FinalIntro.role, narration.FinalIntro.content, () => {
            // Play final prompt narration
            sendAdminMessage(narration.FinalPrompt.role, narration.FinalPrompt.content);
          });
          
          setTimeout(() => {
            setAnimatingPatterns(false);
          }, 100);
        }, 2000); // Wait for animation to complete
      }, 100);
    } else {
      // Reset the pattern normally
      setTimeout(() => {
        resetStarPattern();
      }, 100);
    }
  };

  // Show question panel after pattern is completed
  useEffect(() => {
    if (isPatternCompleted && savedPatterns.length < 3 && selectedStars.length === STAR_POSITIONS.length) {
      if (isDemoMode) {
        // For demo mode, wait longer for pattern completion narration to finish, then show question panel
        setTimeout(() => {
          setShowQuestionPanel(true);
          
          // Play question narration
          sendAdminMessage(narration.DemoQuestionPhase.role, narration.DemoQuestionPhase.content, () => {
            // Move demo pointer to the "8" button after panel appears and narration completes
            setTimeout(() => {
              moveDemoPointerToAnswer8();
            }, 1500); // Increased delay to ensure panel is fully rendered
          });
        }, 3000); // Increased from 1200ms to 3000ms to wait for "You've connected all the stars!" narration
      } else {
        // For normal mode, wait for pattern completion narration to finish
        setTimeout(() => {
          setShowQuestionPanel(true);
          
          // Play question narration  
          sendAdminMessage(narration.QuestionPrompt.role, narration.QuestionPrompt.content);
        }, 3000); // Increased from 1200ms to 3000ms to wait for "You've connected all the stars!" narration
      }
    }
  }, [isPatternCompleted, savedPatterns.length, selectedStars.length, isDemoMode]);

  // Trigger initial random starting star selection when game loads (only for normal mode)
  useEffect(() => {
    if (containerRect && selectedStars.length === 0 && savedPatterns.length < 3 && !showFinalDecision && !isDemoMode) {
      // Only show starting star pointer if no pattern is in progress, with a delay for better UX
      setTimeout(() => {
        selectRandomStartingStar();
      }, 1000); // Initial delay when game first loads
    }
  }, [containerRect, selectedStars.length, savedPatterns.length, showFinalDecision, isDemoMode]);

  // Start demo animation when component is ready
  useEffect(() => {
    if (isDemoMode && containerRect && selectedStars.length === 0 && !demoPointerVisible) {
      console.log('DEMO: Starting demo animation...');
      setTimeout(() => {
        startDemoAnimation();
      }, 1500); // Give some time for everything to load
    }
  }, [isDemoMode, containerRect, selectedStars.length, demoPointerVisible]);

  // Start BGM when component mounts
  useEffect(() => {
    console.log('COUNTING STARS: Starting BGM...');
    sounds.bgm();
    
    // Stop BGM when component unmounts
    return () => {
      console.log('COUNTING STARS: Stopping BGM...');
      sounds.stopBgm();
    };
  }, []);

  // Handler for OK button
  const handleOk = () => {
    if (selectedAnswer === null) return;
    
    sounds.click(); // Play click sound
    
    // Show validation colors
    setShowValidation(true);
    
    if (selectedAnswer === 8) {
      // Correct answer - show green validation, then start counting animation
      setTimeout(() => {
        setShowValidation(false);
        
        // Play correct answer feedback
        sendAdminMessage(narration.CorrectAnswerFeedback.role, narration.CorrectAnswerFeedback.content, () => {
          startCountingAnimation();
          
          // Save pattern and reset after counting animation completes
          setTimeout(() => {
            savePatternAndReset();
          }, selectedStars.length * 1200 + 800); // Updated from 700ms to 1200ms per star + buffer
        });
      }, 1500);
    } else {
      // Wrong answer - show red validation, then start counting animation
      setTimeout(() => {
        setShowValidation(false);
        
        // Play incorrect answer feedback
        sendAdminMessage(narration.IncorrectAnswerFeedback.role, narration.IncorrectAnswerFeedback.content, () => {
          startCountingAnimation();
          
          // Save pattern and reset after counting animation completes
          setTimeout(() => {
            savePatternAndReset();
          }, selectedStars.length * 1200 + 800); // Updated from 700ms to 1200ms per star + buffer
        });
      }, 1500);
    }
  };

  // Handler for final decision buttons
  const handleFinalDecision = (choice: 'yes' | 'no') => {
    // Handle the final decision here
    console.log('Final decision:', choice);
    
    sounds.click(); // Play click sound
    
    if (choice === 'yes') {
      // YES: Show black film, correct image, and confetti immediately, then play narration
      setYesButtonPressed(true);
      setTimeout(() => setYesButtonPressed(false), 200); // Reset button press effect
      
      setShowBlackFilm(true);
      setShowThumbsUp(true);
      setShowConfetti(true); // Show confetti immediately with the correct image
      
      // Play correct feedback narration (confetti already showing)
      sendAdminMessage(narration.FinalCorrectFeedback.role, narration.FinalCorrectFeedback.content);
    } else {
      // NO: Play narration then show confetti (no thumbs up or black film)
      setNoButtonPressed(true);
      setTimeout(() => setNoButtonPressed(false), 200); // Reset button press effect
      
      // Play incorrect feedback narration
      sendAdminMessage(narration.FinalIncorrectFeedback.role, narration.FinalIncorrectFeedback.content, () => {
        // After narration completes, show confetti
        setShowConfetti(true);
      });
    }
  };

  // Handle confetti completion (module completion)
  const handleConfettiComplete = () => {
    // Reset all animation states
    setShowThumbsUp(false);
    setShowConfetti(false);
    setShowBlackFilm(false);
    
    // Module completed - could transition to next module or show completion screen
    console.log('Module completed!');
  };

  // Handle thumbs up completion
  const handleThumbsUpComplete = () => {
    setShowThumbsUp(false);
  };

  // Handle correct image animation
  useEffect(() => {
    if (showThumbsUp && correctImagePhase === 'hidden') {
      setCorrectImagePhase('appearing');
      
      // Animation sequence
      setTimeout(() => {
        setCorrectImagePhase('visible');
      }, 100);
      
      // Complete after 3 seconds
      setTimeout(() => {
        setCorrectImagePhase('disappearing');
        setTimeout(() => {
          setCorrectImagePhase('hidden');
          handleThumbsUpComplete();
        }, 500);
      }, 3000);
    }
  }, [showThumbsUp, correctImagePhase]);

  // Handler for mute button toggle
  const handleMuteToggle = () => {
    sounds.click(); // Play click sound (this will still work even when muted since it's not BGM)
    const newMuteState = sounds.toggleMute();
    setIsBgmMuted(newMuteState);
    console.log('COUNTING STARS: BGM mute toggled to:', newMuteState);
  };

  // TEMPORARY: Test function to directly show final screen with mock patterns
  const handleTestFinalScreen = () => {
    sounds.click(); // Play click sound
    const mockPatterns = [
      [0, 1, 2, 3, 4, 5, 6, 7], // Full pattern
      [0, 2, 4, 6], // Every other star
      [1, 3, 5, 7], // Remaining stars
    ];
    setSavedPatterns(mockPatterns);
    setShowFinalDecision(true);
    setAnimatingPatterns(false);
  };

  // TEMPORARY: Reset function to go back from test final screen
  const handleResetTest = () => {
    sounds.click(); // Play click sound
    setSavedPatterns([]);
    setShowFinalDecision(false);
    setAnimatingPatterns(false);
  };

  return (
    <div
      ref={containerRef}
      className="mx-auto space-y-4 p-4 flex justify-center items-center min-h-screen relative"
      style={{
        overflow: 'hidden',
      }}
    >
      {/* Background with slow zoom effect */}
      <div 
        className="absolute inset-0 slow-zoom-background"
        style={{
          backgroundImage: `url(${backgroundImage.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Film overlay over background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(6, 0, 129, 0.7)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <GlowStarsBackground />
      <FloatingNebula />
      <ShiningStarsOverlay />
      

      
      {/* Moon/Asteroid counter showing current star count */}
      <MoonCounter count={countingAnimationActive ? currentCountingIndex : selectedStars.length} />
      
      {/* Pointer image that follows the current star during counting animation */}
      {pointerVisible && (
        <>
                      <img
              src={pointerImage.src}
              alt="Pointer"
            style={{
              position: 'absolute',
              left: `${pointerPosition.x}px`,
              top: `${pointerPosition.y}px`,
              width: '80px',
              height: 'auto',
              zIndex: 20,
              pointerEvents: 'none',
              transition: 'all 0.3s ease-in-out',
              transform: 'rotate(-15deg)',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
              animation: 'pointerBounce 0.4s ease-in-out infinite alternate',
            }}
          />
        </>
      )}

      {/* Starting pointer that points to randomly selected starting star */}
      {startPointerVisible && (
        <>
                      <img
              src={pointerImage.src}
              alt="Starting Pointer"
            style={{
              position: 'absolute',
              left: `${startPointerPosition.x}px`,
              top: `${startPointerPosition.y}px`,
              width: '80px',
              height: 'auto',
              zIndex: 20,
              pointerEvents: 'none',
              transition: 'all 0.3s ease-in-out',
              transform: 'rotate(-15deg)',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
              animation: 'pointerFloat 2s ease-in-out infinite, pointerBounce 0.4s ease-in-out infinite alternate',
            }}
          />
        </>
      )}
      
      {/* Demo pointer that automatically moves and clicks stars */}
      {demoPointerVisible && (
        <>
                      <img
              src={pointerImage.src}
              alt="Demo Pointer"
              style={{
                position: 'absolute',
                left: `${demoPointerPosition.x}px`,
                top: `${demoPointerPosition.y}px`,
                width: '80px',
                height: 'auto',
                zIndex: 200,
                pointerEvents: 'none',
                transition: demoPointerClicking ? 'all 0.1s ease-out' : 'all 0.8s ease-in-out',
                transform: demoPointerClicking ? 'rotate(-15deg) scale(0.85) translateY(3px)' : 'rotate(-15deg)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255,215,0,0.6))',
                animation: demoPointerClicking ? 'none' : 'pointerBounce 0.4s ease-in-out infinite alternate',
              }}
            />
          </>
        )}
        
        {/* Render arrows */}
        {arrows.map(arrow => (
          <ArrowSegment
            key={arrow.id}
            segment={arrow}
            isAnimating={animatingArrow === arrow.id}
            container={containerRect}
            countingAnimationActive={countingAnimationActive}
          />
        ))}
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
            starBackground = 'radial-gradient(circle, rgba(180,180,180,0.25) 0%, rgba(180,180,180,0.12) 60%, rgba(180,180,180,0) 100%)';
          }
          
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
                  zIndex: 9,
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
                  transition: 'all 0.3s ease-in-out',
                  animation: countingAnimationActive && glowLevel === 2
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
              <img
                src={starImage.src}
              alt={`Star ${i + 1}`}
              style={{
                position: 'absolute',
                top,
                left,
                width: '7vw',
                minWidth: 48,
                maxWidth: 90,
                height: 'auto',
                zIndex: 10,
                pointerEvents: isClickable ? 'auto' : 'none',
                userSelect: 'none',
                transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                filter: countingAnimationActive
                  ? glowLevel === 2
                    ? `drop-shadow(0 0 30px rgba(255,215,0,1)) drop-shadow(0 0 50px rgba(255,215,0,0.8)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
                      (STAR_SHADOW_SPREAD > 0
                        ? ` drop-shadow(0 0 ${STAR_SHADOW_SPREAD}px rgba(0,0,0,${STAR_SHADOW_OPACITY * 0.5}))`
                        : '')
                    : glowLevel === 1
                      ? `drop-shadow(0 0 15px rgba(255,255,180,0.6)) drop-shadow(0 4px ${STAR_SHADOW_BLUR}px rgba(0,0,0,${STAR_SHADOW_OPACITY}))` +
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
                cursor: isClickable ? 'pointer' : 'default',
                transition: 'all 0.3s ease-in-out',
                opacity: countingAnimationActive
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
              onClick={() => handleStarClick(i)}
            />
            <span
              style={{
                position: 'absolute',
                top,
                left,
                transform: `translate(-50%, -50%) rotate(${STAR_ROTATIONS[i]}deg) ${isCountingZoom ? 'scale(1.3)' : 'scale(1)'}`,
                ['--rotation' as string]: `${STAR_ROTATIONS[i]}deg`,
                zIndex: 11,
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
              {/* Surface image at the bottom, covers lower edge, fully adjustable */}
        <img
          src={surfaceImage.src}
          alt="Moon Surface"
        style={{
          position: 'absolute',
          left: SURFACE_LEFT,
          right: 0,
          bottom: SURFACE_TOP ? undefined : 0,
          top: SURFACE_TOP,
          width: '100%',
          height: SURFACE_HEIGHT,
          objectFit: 'cover',
          zIndex: SURFACE_ZINDEX,
          pointerEvents: 'none',
          display: 'block',
          transform: `scale(${SURFACE_SCALE})`,
          transformOrigin: 'left bottom',
        }}
      />
              {/* Shelby the turtle astronaut, scaled and positioned by variables */}
        <img
          src={shelbyImage.src}
          alt="Shelby the Astronaut Turtle"
        style={{
          position: 'absolute',
          left: SHELBY_LEFT_DIST,
          bottom: SHELBY_BOTTOM_DIST,
          zIndex: 4,
          pointerEvents: 'none',
          display: 'block',
          transform: `scale(${SHELBY_SCALE})`,
          transformOrigin: 'left bottom',
          height: 'auto',
          animation: 'shelbyFloat 4s ease-in-out infinite',
        }}
      />
      <style>{`
        @keyframes shelbyFloat {
          0%, 100% {
            transform: scale(${SHELBY_SCALE}) translateY(0px) rotate(0deg);
          }
          25% {
            transform: scale(${SHELBY_SCALE}) translateY(-30px) rotate(2deg);
          }
          50% {
            transform: scale(${SHELBY_SCALE}) translateY(-15px) rotate(0deg);
          }
          75% {
            transform: scale(${SHELBY_SCALE}) translateY(-3px) rotate(-2deg);
          }
        }
      `}</style>
      
      {/* Mute Button - Top Right Corner */}
      <button
        onClick={handleMuteToggle}
        style={{
          position: 'absolute',
          top: '2vh',
          right: '2vw',
          zIndex: 50,
          width: '60px',
          height: '60px',
          borderRadius: '16px',
          background: isBgmMuted 
            ? 'linear-gradient(135deg, #6B21A8 0%, #8B45C2 50%, #A855F7 100%)'
            : 'linear-gradient(135deg, #8B45C2 0%, #A855F7 50%, #C084FC 100%)',
          border: `3px solid ${isBgmMuted ? '#581C87' : '#B868E5'}`,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isBgmMuted
            ? '4px 4px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.1)'
            : '6px 6px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.2)',
          transition: 'all 0.2s ease',
          transform: 'scale(1)',
          backdropFilter: 'blur(10px)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = isBgmMuted
            ? '6px 6px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.15)'
            : '8px 8px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = isBgmMuted
            ? '4px 4px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.1)'
            : '6px 6px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.2)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.95)';
          e.currentTarget.style.boxShadow = isBgmMuted
            ? '2px 2px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.05)'
            : '3px 3px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.1)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = isBgmMuted
            ? '6px 6px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.15)'
            : '8px 8px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
        }}
        title={isBgmMuted ? 'Unmute BGM' : 'Mute BGM'}
      >
        {/* Music Icon */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
          }}
        >
          {isBgmMuted ? (
            // Muted icon with X
            <>
              <path
                d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm-2.5-8.77c-1.42.64-2.5 2.01-2.5 3.77 0 .72.2 1.39.54 1.96L14.5 6.5c0-.94-.2-1.82-.5-2.27zM20 12c0 .94-.2 1.82-.54 2.64l1.51 1.51C21.58 14.83 22 13.45 22 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71z"
                fill="#FFFFFF"
                opacity="0.3"
              />
              <line x1="23" y1="9" x2="17" y2="15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
              <line x1="17" y1="9" x2="23" y2="15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
            </>
          ) : (
            // Unmuted icon
            <path
              d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
              fill="#FFFFFF"
            />
          )}
        </svg>
      </button>
      
      {/* Move to next screen button - hide when in final decision mode */}
      {!showFinalDecision && (
        <>
          {/* Temporarily hidden buttons */}
          {/*
          <Button
            onClick={handleNextScreen}
            className="text-lg px-8 py-4"
            style={{
              zIndex: 20,
              position: 'absolute',
              right: '4vw',
              bottom: '4vh',
            }}
          >
            MOVE TO NEXT SCREEN
          </Button>
          */}
          
          <Button
            onClick={handleTestFinalScreen}
            className="text-sm px-4 py-2"
            style={{
              zIndex: 20,
              position: 'absolute',
              right: '4vw',
              bottom: '12vh',
              background: 'rgba(255, 0, 0, 0.8)',
              border: '1px solid red',
            }}
          >
            TEST FINAL SCREEN
          </Button>
        </>
      )}
      
      {/* Pattern completion animation overlay */}
      <PatternCompletionAnimation
        arrows={arrows}
        container={containerRect}
        isVisible={isPatternCompleted}
      />
      
      {/* Question panel - only show if not in final decision mode and pattern is actually completed */}
      {!showFinalDecision && selectedStars.length === STAR_POSITIONS.length && isPatternCompleted && (
        <QuestionPanel
          visible={showQuestionPanel}
          onSelect={setSelectedAnswer}
          selected={selectedAnswer}
          onOk={isDemoMode ? () => {} : handleOk}
          disabled={false}
          attemptedWrongAnswers={[]} // Remove wrong answer tracking
          showValidation={showValidation}
          isDemoMode={isDemoMode}
        />
      )}
      
      {/* Saved patterns panel - hide when in final decision mode */}
      {!showFinalDecision && (
        <SavedPatternsPanel
          savedPatterns={savedPatterns}
          starPositions={STAR_POSITIONS}
          containerRect={containerRect}
        />
      )}
      
      {/* Final Decision Mode - Centered patterns and YES/NO buttons */}
      {(showFinalDecision || animatingPatterns) && (
        <>
          {/* Black film overlay for focus */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.8)',
              zIndex: 20,
              pointerEvents: 'none',
            }}
          />
          
          {/* TEMPORARY: Reset button in bottom right */}
          <button
            onClick={handleResetTest}
            style={{
              position: 'absolute',
              bottom: '4vh',
              right: '4vw',
              zIndex: 30,
              padding: '8px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              fontFamily: 'var(--font-work-sans), sans-serif',
              background: 'rgba(255, 0, 0, 0.8)',
              color: '#ffffff',
              border: '2px solid red',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            }}
          >
            RESET TEST
          </button>
          
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 25,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '3rem',
            }}
          >
          {/* Three patterns arranged horizontally - Full width */}
          <div
            style={{
              display: 'flex',
              width: '100vw',
              alignItems: 'center',
              justifyContent: 'space-evenly',
              padding: '0 18vw',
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
                  customWidth={320}
                  customHeight={320}
                  customStrokeWidth={3}
                  customStarSize={24}
                  customStyle={{
                    transform: animatingPatterns 
                      ? 'scale(0.8)' 
                      : 'scale(1)',
                    transition: 'all 0.8s ease-out',
                    border: '4px solid rgba(255, 255, 255, 0.4)',
                    boxShadow: '0 20px 60px rgba(91, 33, 182, 0.8), 0 0 40px rgba(139, 69, 194, 0.6), inset 0 2px 0 rgba(255, 255, 255, 0.2)',
                  }}
                />
              </div>
            ))}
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
              onClick={() => handleFinalDecision('yes')}
              onMouseDown={() => setYesButtonPressed(true)}
              onMouseUp={() => setYesButtonPressed(false)}
              onTouchStart={() => setYesButtonPressed(true)}
              onTouchEnd={() => setYesButtonPressed(false)}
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
                setYesButtonPressed(false); // Reset press state
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)';
                e.currentTarget.style.background = '#8B45C2';
              }}
            >
              YES
            </button>
            
            <button
              onClick={() => handleFinalDecision('no')}
              onMouseDown={() => setNoButtonPressed(true)}
              onMouseUp={() => setNoButtonPressed(false)}
              onTouchStart={() => setNoButtonPressed(true)}
              onTouchEnd={() => setNoButtonPressed(false)}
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
                setNoButtonPressed(false); // Reset press state
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '8px 8px 0px #6B21A8, inset 0 4px 16px rgba(255,255,255,0.2)';
                e.currentTarget.style.background = '#8B45C2';
              }}
            >
              NO
            </button>
          </div>
        </div>
        </>
      )}
      
      <style>{`
        @keyframes patternsSlideIn {
          0% {
            transform: translateX(100vw);
            opacity: 0.3;
          }
          20% {
            transform: translateX(80vw);
            opacity: 0.5;
          }
          60% {
            transform: translateX(20vw);
            opacity: 0.8;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes pointerFloat {
          0%, 100% {
            transform: rotate(-15deg) translateX(0px) translateY(0px);
          }
          25% {
            transform: rotate(-15deg) translateX(-3px) translateY(-10px);
          }
          50% {
            transform: rotate(-15deg) translateX(5px) translateY(-5px);
          }
          75% {
            transform: rotate(-15deg) translateX(-2px) translateY(-15px);
          }
        }
        
        @keyframes slowZoomIn {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(${BACKGROUND_ZOOM_SCALE});
          }
        }

        .slow-zoom-background {
          animation: slowZoomIn ${BACKGROUND_ZOOM_DURATION}s ease-in-out infinite alternate;
        }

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
      
      {/* Black film overlay for final celebration */}
      {showBlackFilm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.9)',
            zIndex: 998,
            pointerEvents: 'none',
          }}
        />
      )}
      
      {/* Correct Image Animation */}
      {correctImagePhase !== 'hidden' && (
        <div
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            zIndex: 1000,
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
              width: '200px',
              height: 'auto',
              filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 40px rgba(255, 215, 0, 0.4))',
            }}
          />
        </div>
      )}
      
      {/* Confetti Animation */}
      <ConfettiAnimation 
        visible={showConfetti} 
        onComplete={handleConfettiComplete}
      />
    </div>
  );
}