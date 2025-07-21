import React from 'react';

// FloatingNebula: softly colored, blurred blobs that drift slowly
export default function FloatingNebula() {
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
        zIndex: 1,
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
        zIndex: 1,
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