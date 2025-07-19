import React, { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  velocity: { x: number; y: number };
  rotation: number;
  rotationSpeed: number;
}

interface ConfettiAnimationProps {
  visible: boolean;
  onComplete?: () => void;
}

export default function ConfettiAnimation({ visible, onComplete }: ConfettiAnimationProps) {
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const colors = [
    '#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE'
  ];

  // Generate random confetti pieces that originate from behind the center image
  const generateConfetti = () => {
    const pieces: ConfettiPiece[] = [];
    const numPieces = 200; // Increased number of confetti pieces for more dramatic effect

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < numPieces; i++) {
      // Start from center area with some spread (behind the image)
      const spreadRadius = 50; // Small initial spread around center
      const angle = Math.random() * Math.PI * 2; // Random direction
      const startDistance = Math.random() * spreadRadius;
      
      const startX = centerX + Math.cos(angle) * startDistance;
      const startY = centerY + Math.sin(angle) * startDistance;
      
      // Velocity spreads outward from center
      const speed = Math.random() * 6 + 3; // 3-9 speed
      const velocityX = Math.cos(angle) * speed;
      const velocityY = Math.sin(angle) * speed + Math.random() * 2; // Add some downward bias
      
      pieces.push({
        id: i,
        x: startX,
        y: startY,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5, // 5-15px (slightly larger)
        velocity: {
          x: velocityX,
          y: velocityY,
        },
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 15, // -7.5 to 7.5 (faster rotation)
      });
    }

    return pieces;
  };

  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;

    const animationId = setInterval(() => {
      setConfettiPieces(prevPieces => {
        const updatedPieces = prevPieces.map(piece => ({
          ...piece,
          x: piece.x + piece.velocity.x,
          y: piece.y + piece.velocity.y,
          rotation: piece.rotation + piece.rotationSpeed,
          velocity: {
            ...piece.velocity,
            y: piece.velocity.y + 0.1, // Gravity
          }
        })).filter(piece => piece.y < window.innerHeight + 50); // Remove pieces that fall off screen

        // Stop animation when all pieces are gone
        if (updatedPieces.length === 0) {
          setIsAnimating(false);
          onComplete?.();
        }

        return updatedPieces;
      });
    }, 16); // ~60fps

    return () => clearInterval(animationId);
  }, [isAnimating, onComplete]);

  // Start animation when visible
  useEffect(() => {
    if (visible && !isAnimating) {
      const pieces = generateConfetti();
      setConfettiPieces(pieces);
      setIsAnimating(true);
    }
  }, [visible, isAnimating]);

  // Reset when not visible
  useEffect(() => {
    if (!visible) {
      setConfettiPieces([]);
      setIsAnimating(false);
    }
  }, [visible]);

  if (!visible || confettiPieces.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 112,
        overflow: 'hidden',
      }}
    >
      {confettiPieces.map(piece => (
        <div
          key={piece.id}
          style={{
            position: 'absolute',
            left: `${piece.x}px`,
            top: `${piece.y}px`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
            borderRadius: Math.random() > 0.5 ? '50%' : '0%', // Mix of circles and squares
            opacity: 0.8,
            boxShadow: `0 0 6px ${piece.color}`,
          }}
        />
      ))}
    </div>
  );
} 