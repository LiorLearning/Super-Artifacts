import React, { useEffect, useRef } from 'react';

interface AnimatedImageProps {
  src: string;
  alt?: string;
  fromX: string; // e.g., '100%', '500px'
  toX: string;   // e.g., '50%', '0px'
  y: string;     // e.g., '0px', '20%'
  scale?: number; // e.g., 1, 0.8
  duration?: number; // in seconds
  style?: React.CSSProperties;
  className?: string;
}

export default function AnimatedImage({
  src,
  alt = '',
  fromX,
  toX,
  y,
  scale = 1,
  duration = 1.5,
  style = {},
  className = '',
}: AnimatedImageProps) {
  const idRef = useRef(`animated-img-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      @keyframes ${idRef.current} {
        0% {
          right: ${fromX};
          bottom: ${y};
          transform: translateX(0) scale(${scale});
          opacity: 1;
        }
        80% {
          opacity: 1;
        }
        100% {
          right: ${toX};
          bottom: ${y};
          transform: translateX(50%) scale(${scale});
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, [fromX, toX, y, scale]);

  return (
    <img
      src={src}
      alt={alt}
      style={{
        position: 'absolute',
        width: '200px',
        height: 'auto',
        bottom: y,
        right: fromX,
        zIndex: 2,
        pointerEvents: 'none',
        animation: `${idRef.current} ${duration}s cubic-bezier(0.77, 0, 0.175, 1) forwards`,
        ...style,
      }}
      className={className}
    />
  );
} 