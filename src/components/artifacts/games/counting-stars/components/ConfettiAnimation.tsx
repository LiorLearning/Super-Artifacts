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
    const numPieces = 180; // scaled from 200

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < numPieces; i++) {
      // Start from center area with some spread (behind the image)
      const spreadRadius = 45; // scaled from 50
      const angle = Math.random() * Math.PI * 2; // Random direction
      const startDistance = Math.random() * spreadRadius;
      
      const startX = centerX + Math.cos(angle) * startDistance;
      const startY = centerY + Math.sin(angle) * startDistance;
      
              // Velocity spreads outward from center
        const speed = Math.random() * 5.4 + 2.7; // scaled from 6 + 3 (2.7-8.1 speed)
      const velocityX = Math.cos(angle) * speed;
              const velocityY = Math.sin(angle) * speed + Math.random() * 1.8; // scaled from 2
      
      pieces.push({
        id: i,
        x: startX,
        y: startY,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 9 + 4.5, // scaled from 10 + 5 (4.5-13.5px)
        velocity: {
          x: velocityX,
          y: velocityY,
        },
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 13.5, // scaled from 15 (-6.75 to 6.75)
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
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 18,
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
            boxShadow: `0 0 5.4px ${piece.color}`, // scaled from 6px
          }}
        />
      ))}
    </div>
  );
} 