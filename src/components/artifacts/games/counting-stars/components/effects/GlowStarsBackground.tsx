import React from 'react';
import {
  GLOW_STAR_POSITIONS,
  GLOW_STAR_SIZE,
  GLOW_STAR_MIN,
  GLOW_STAR_MAX,
  GLOW_STAR_BLUR,
  GLOW_STAR_OPACITY
} from '../../constants';

export default function GlowStarsBackground() {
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