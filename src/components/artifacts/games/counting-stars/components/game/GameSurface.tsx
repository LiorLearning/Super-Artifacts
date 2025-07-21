import React from 'react';
import {
  SURFACE_TOP,
  SURFACE_LEFT,
  SURFACE_ZINDEX,
  SURFACE_SCALE,
  SURFACE_HEIGHT,
  SHELBY_SCALE,
  SHELBY_LEFT_DIST,
  SHELBY_BOTTOM_DIST
} from '../../constants';
import surfaceImage from '../../counting-stars-assets/image/surface.png';
import shelbyImage from '../../counting-stars-assets/image/shelby.png';

export default function GameSurface() {
  return (
    <>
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
          transformOrigin: 'center bottom',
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
          zIndex: 5,
          pointerEvents: 'none',
          display: 'block',
          transform: `scale(${SHELBY_SCALE})`,
          transformOrigin: 'left bottom',
          height: 'auto',
          animation: 'shelbyFloat 4s ease-in-out infinite',
        }}
      />
      
      {/* Shelby floating animation */}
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
    </>
  );
} 