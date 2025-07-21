import React from 'react';
import { SHINING_STARS } from '../../constants';

// ShiningStarsOverlay: overlays a few softly glowing, animated circles
export default function ShiningStarsOverlay() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
      {SHINING_STARS.map((star, i) => (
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