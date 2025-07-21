import React from 'react';
import { BACKGROUND_ZOOM_SCALE } from '../../constants';
import backgroundImage from '../../counting-stars-assets/image/background.png';
import GlowStarsBackground from './GlowStarsBackground';
import FloatingNebula from './FloatingNebula';
import ShiningStarsOverlay from './ShiningStarsOverlay';
import ShootingStarsOverlay from './ShootingStarsOverlay';

// BackgroundEffects: combines all visual background effects
export default function BackgroundEffects() {
  return (
    <>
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
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      
      {/* All visual effects */}
      <GlowStarsBackground />
      <FloatingNebula />
      <ShiningStarsOverlay />
      <ShootingStarsOverlay />
      
      {/* Global styles for background zoom animation */}
      <style>{`
        @keyframes slowZoomIn {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(${BACKGROUND_ZOOM_SCALE});
          }
        }

        .slow-zoom-background {
          animation: slowZoomIn 30s ease-in-out infinite alternate;
        }
      `}</style>
    </>
  );
} 