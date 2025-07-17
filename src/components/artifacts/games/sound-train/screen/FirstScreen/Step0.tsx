import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import SoundTrainBackground from '../../components/SoundTrainBackground';
import AnimatedImage from '../../components/AnimatedImage';
import AnimatedContainer from '../../components/AnimatedContainer';
import TrainWithTracks from '../../components/TrainWithTracks';
import Train from '../../components/Train';

interface Screen1Step0Props extends BaseProps {
  
}

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.word;
  const [showEngine, setShowEngine] = useState(false);
  const [trainArrived, setTrainArrived] = useState(false);

  useEffect(() => {
    setShowEngine(true);
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen1Step0Message1.send) {
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content);
      }
    }
    
    // Start train arrival animation after a short delay
    setTimeout(() => {
      setTrainArrived(true);
    }, 500);
  }, []);

  // Train positioning - starts from right side (120%) and moves to final position (20%)
  const trainScale = 3;
  const trainLeft = trainArrived ? 20 : 120; // percentage - moves from 120% to 20%
  const trainBottom = 180; // pixels - stays the same

  return (
    <SoundTrainBackground>
      <div className="mx-auto h-full select-none relative overflow-hidden">
        {/* Enhanced tracks with better positioning and effects */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 0,
            transform: 'translateX(-50%)',
            zIndex: 0,
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
          }}
        >
          <img
            src="/tracks.png"
            alt="Track"
            style={{
              width: 340,
              height: 'auto',
              transform: 'scale(2)',
              filter: 'brightness(0.9) contrast(1.1)',
            }}
          />
          
          {/* Track shadow */}
          <div
            style={{
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 320,
              height: 20,
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              zIndex: -1,
            }}
          />
        </div>
        
        {/* Enhanced train with better positioning and effects */}
        <div
          style={{
            position: 'absolute',
            left: `${trainLeft}%`,
            bottom: trainBottom,
            transform: `translateX(-50%) scale(${trainScale})`,
            transition: trainArrived ? 'left 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
            zIndex: 1,
            filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.4))',
          }}
        >
          <Train />
          
          {/* Train arrival dust effect */}
          {trainArrived && (
            <div
              style={{
                position: 'absolute',
                bottom: -40,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 200,
                height: 60,
                background: 'radial-gradient(ellipse, rgba(139,69,19,0.3) 0%, transparent 70%)',
                borderRadius: '50%',
                animation: 'dust-settle 2s ease-out forwards',
                zIndex: -1,
              }}
            />
          )}
        </div>
        
        {/* Ambient lighting effects */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.05) 0%, transparent 50%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        
        {/* Enhanced Next Step button */}
        <button 
          className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
          onClick={() => goToStep('first', setGameStateRef, 1)}
          style={{
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
          }}
        >
          Next Step
        </button>
        
        {/* CSS for dust animation */}
        <style jsx>{`
          @keyframes dust-settle {
            0% {
              opacity: 0.8;
              transform: translateX(-50%) scale(1.2);
            }
            100% {
              opacity: 0;
              transform: translateX(-50%) scale(0.8);
            }
          }
        `}</style>
      </div>
    </SoundTrainBackground>
  );
}