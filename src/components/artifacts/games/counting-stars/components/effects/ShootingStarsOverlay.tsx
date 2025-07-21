import React, { useEffect, useRef, useState } from 'react';
import { 
  SHOOTING_STAR_MIN_INTERVAL, 
  SHOOTING_STAR_MAX_INTERVAL, 
  SHOOTING_STAR_FIRST_DELAY_MIN, 
  SHOOTING_STAR_FIRST_DELAY_MAX 
} from '../../constants';

// ShootingStarsOverlay: occasionally animates a shooting star across the screen
export default function ShootingStarsOverlay() {
  const [shootingStar, setShootingStar] = useState(null as null | { key: number, top: string, left: string, angle: number });
  const starKey = useRef(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    function launchStar() {
      // Randomize position and angle
      const top = `${10 + Math.random() * 70}%`;
      const left = `${5 + Math.random() * 70}%`;
      const angle = -20 + Math.random() * 40; // -20 to +20 degrees
      starKey.current += 1;
      setShootingStar({ key: starKey.current, top, left, angle });
      // Next star in 10-20 seconds
      timeout = setTimeout(launchStar, SHOOTING_STAR_MIN_INTERVAL + Math.random() * SHOOTING_STAR_MAX_INTERVAL);
    }
    timeout = setTimeout(launchStar, SHOOTING_STAR_FIRST_DELAY_MIN + Math.random() * SHOOTING_STAR_FIRST_DELAY_MAX); // first star
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      {shootingStar && (
        <div
          key={shootingStar.key}
          style={{
            position: 'absolute',
            top: shootingStar.top,
            left: shootingStar.left,
            width: 2,
            height: 60,
            background: 'linear-gradient(180deg, #fffbe9 0%, #fff0 80%)',
            borderRadius: 2,
            opacity: 0.7,
            transform: `rotate(${shootingStar.angle}deg)`,
            pointerEvents: 'none',
            zIndex: 3,
            animation: 'shooting-star 1.1s linear',
          }}
          onAnimationEnd={() => setShootingStar(null)}
        />
      )}
      <style>{`
        @keyframes shooting-star {
          0% { opacity: 0; transform: translateY(0) scaleY(0.5) rotate(var(--angle, 0deg)); }
          10% { opacity: 0.7; }
          80% { opacity: 0.7; }
          100% { opacity: 0; transform: translateY(120px) scaleY(1.2) rotate(var(--angle, 0deg)); }
        }
      `}</style>
    </>
  );
} 