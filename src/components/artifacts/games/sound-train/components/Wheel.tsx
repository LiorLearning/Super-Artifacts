import React, { useEffect, useRef } from 'react';

interface WheelProps {
  size?: number; // diameter in px
  color?: string;
  style?: React.CSSProperties;
  className?: string;
  rotate?: boolean;
  duration?: number; // in seconds
}

export default function Wheel({ size = 40, color = '#222', style = {}, className = '', rotate = false, duration = 1.5 }: WheelProps) {
  const idRef = useRef(`wheel-rotate-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    if (!rotate) return;
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      @keyframes ${idRef.current} {
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, [rotate]);

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 30% 30%, 
          ${color} 0%, 
          #111 40%, 
          ${color} 70%, 
          #333 100%)`,
        border: `6px solid #333`,
        boxShadow: `
          0 2px 8px rgba(0,0,0,0.4),
          inset 0 1px 3px rgba(255,255,255,0.1),
          inset 0 -1px 3px rgba(0,0,0,0.3)
        `,
        position: 'absolute',
        ...style,
        animation: rotate ? `${idRef.current} ${duration}s linear infinite` : undefined,
      }}
    >
      {/* Wheel rim details */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: size * 0.6,
          height: size * 0.6,
          borderRadius: '50%',
          background: `radial-gradient(circle at 30% 30%, 
            #444 0%, 
            #222 50%, 
            #111 100%)`,
          border: '3px solid #555',
          transform: 'translate(-50%, -50%)',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1)',
        }}
      />
      
      {/* Wheel spokes */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: size * 0.4,
          height: size * 0.4,
          borderRadius: '50%',
          background: `radial-gradient(circle at 30% 30%, 
            #666 0%, 
            #444 50%, 
            #222 100%)`,
          transform: 'translate(-50%, -50%)',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1)',
        }}
      />
      
      {/* Wheel center hub */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: size * 0.15,
          height: size * 0.15,
          borderRadius: '50%',
          background: `radial-gradient(circle at 30% 30%, 
            #888 0%, 
            #666 50%, 
            #444 100%)`,
          transform: 'translate(-50%, -50%)',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)',
        }}
      />
      
      {/* Wheel metallic highlights */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '15%',
          width: size * 0.3,
          height: size * 0.3,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
} 