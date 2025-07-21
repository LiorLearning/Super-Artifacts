import React, { useEffect, useState } from 'react';
import {
  MOON_TOP,
  MOON_LEFT,
  MOON_SIZE,
  MOON_MIN_SIZE,
  MOON_MAX_SIZE,
  MOON_ZINDEX
} from '../../constants';
import { MoonCounterProps } from '../../types';

// MoonCounter: displays current star count in a moon/asteroid shape
export default function MoonCounter({ count }: MoonCounterProps) {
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
            zIndex: 1,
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
            zIndex: 1,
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
            zIndex: 1,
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
            zIndex: 3,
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