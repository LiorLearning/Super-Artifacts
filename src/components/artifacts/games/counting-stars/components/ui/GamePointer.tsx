import React from 'react';
import pointerImage from '../../counting-stars-assets/image/pointer.png';
import { GamePointerProps } from '../../types';

export default function GamePointer({
  pointerVisible,
  pointerPosition,
  startPointerVisible,
  startPointerPosition,
  demoPointerVisible,
  demoPointerPosition,
  demoPointerClicking
}: GamePointerProps) {
  return (
    <>
      {/* Pointer image that follows the current star during counting animation */}
      {pointerVisible && (
        <img
          src={pointerImage.src}
          alt="Pointer"
          style={{
            position: 'absolute',
            left: `${pointerPosition.x}px`,
            top: `${pointerPosition.y}px`,
            width: '72px', // scaled from 80px
            height: 'auto',
            zIndex: 50,
            pointerEvents: 'none',
            transition: 'all 0.3s ease-in-out',
            transform: 'rotate(-15deg)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
            animation: 'pointerBounce 0.4s ease-in-out infinite alternate',
          }}
        />
      )}

      {/* Starting pointer that points to randomly selected starting star */}
      {startPointerVisible && (
        <img
          src={pointerImage.src}
          alt="Starting Pointer"
          style={{
            position: 'absolute',
            left: `${startPointerPosition.x}px`,
            top: `${startPointerPosition.y}px`,
            width: '72px', // scaled from 80px
            height: 'auto',
            zIndex: 50,
            pointerEvents: 'none',
            transition: 'all 0.3s ease-in-out',
            transform: 'rotate(-15deg)',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
            animation: 'pointerFloat 2s ease-in-out infinite, pointerBounce 0.4s ease-in-out infinite alternate',
          }}
        />
      )}
      
      {/* Demo pointer that automatically moves and clicks stars */}
      {demoPointerVisible && (
        <img
          src={pointerImage.src}
          alt="Demo Pointer"
          style={{
            position: 'absolute',
            left: `${demoPointerPosition.x}px`,
            top: `${demoPointerPosition.y}px`,
            width: '72px', // scaled from 80px
            height: 'auto',
            zIndex: 100,
            pointerEvents: 'none',
            transition: demoPointerClicking 
              ? 'all 0.1s ease-out' 
              : 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)', // Smooth and fast movement optimized for demo mode
            transform: demoPointerClicking ? 'rotate(-15deg) scale(0.85) translateY(2.7px)' : 'rotate(-15deg)', // scaled 3px to 2.7px
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255,215,0,0.6))',
            animation: demoPointerClicking ? 'none' : 'pointerBounce 0.4s ease-in-out infinite alternate',
          }}
        />
      )}
      
      {/* Pointer animations */}
      <style>{`
        @keyframes pointerBounce {
          0% {
            transform: rotate(-15deg) translateY(0px);
          }
          100% {
            transform: rotate(-15deg) translateY(-7.2px); // scaled from -8px
          }
        }
        
        @keyframes pointerFloat {
          0%, 100% {
            transform: rotate(-15deg) translateX(0px) translateY(0px);
          }
          25% {
            transform: rotate(-15deg) translateX(-2.7px) translateY(-9px); // scaled from -3px, -10px
          }
          50% {
            transform: rotate(-15deg) translateX(4.5px) translateY(-4.5px); // scaled from 5px, -5px
          }
          75% {
            transform: rotate(-15deg) translateX(-1.8px) translateY(-13.5px); // scaled from -2px, -15px
          }
        }
      `}</style>
    </>
  );
} 