import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen } from '../../utils/helper';
import SoundTrainBackground from '../../components/SoundTrainBackground';
import AnimatedImage from '../../components/AnimatedImage';
import AnimatedContainer from '../../components/AnimatedContainer';
import TrainWithTracks from '../../components/TrainWithTracks';
import Train from '../../components/Train';

interface Screen1Step1Props extends BaseProps {
  
}

export default function Screen1Step1({ sendAdminMessage }: Screen1Step1Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.word;
  const [showEngine, setShowEngine] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [appleDropped, setAppleDropped] = useState(false);
  const [applePosition, setApplePosition] = useState({ x: 0, y: 0 });
  const [isOverCarriage, setIsOverCarriage] = useState(false);
  const [trainMoving, setTrainMoving] = useState(false);

  useEffect(() => {
    setShowEngine(true);
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen1Step1Message1.send) {
        sendAdminMessage(narration.Screen1Step1Message1.role, narration.Screen1Step1Message1.content);
      }
    }
  }, []);

  const handleDragStart = (e: React.DragEvent) => {
    if (appleDropped) return;
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', 'apple');
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!appleDropped) {
      setIsOverCarriage(true);
    }
  };

  const handleDragLeave = () => {
    setIsOverCarriage(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!appleDropped) {
      setAppleDropped(true);
      setIsOverCarriage(false);
      // Start train movement after a short delay
      setTimeout(() => {
        setTrainMoving(true);
      }, 1000);
    }
  };

  // Calculate carriage position based on train positioning
  // Train is at left: 20%, bottom: 180, scale: 3
  // Carriage is at left: 120, bottom: 0 within the train
  const trainScale = 3;
  const trainLeft = trainMoving ? -50 : 20; // percentage - moves from 20% to -50%
  const trainBottom = 180; // pixels - stays the same
  const carriageLeft = 120; // pixels within train
  const carriageBottom = 0; // pixels within train
  
  // Calculate actual carriage position
  const carriageActualLeft = `${trainLeft + (carriageLeft * trainScale / 10)}%`;
  const carriageActualBottom = trainBottom + (carriageBottom * trainScale);
  const carriageWidth = 140 * trainScale;
  const carriageHeight = 80 * trainScale;

  return (
    <SoundTrainBackground>
      <div className="mx-auto h-full select-none relative">
        <div
          style={{
            position: 'absolute',
            left: `${trainLeft}%`,
            bottom: trainBottom,
            transform: `translateX(-50%) scale(${trainScale})`,
            transition: trainMoving ? 'left 3s ease-in-out' : 'none',
            zIndex: 1,
          }}
        >
          <Train />
        </div>
        
        {/* Tracks - positioned to match train movement */}
        <img
          src="/tracks.png"
          alt="Track"
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 0,
            width: 340,
            zIndex: 0,
            pointerEvents: 'none',
            transform: `translateX(-50%) scale(2)`,
          }}
        />
        
        {/* Apple with pulsating highlight */}
        {!appleDropped && (
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2">
            {/* Pulsating highlight */}
            <div 
              className={`absolute inset-0 rounded-full animate-pulse ${
                isDragging ? 'bg-yellow-400' : 'bg-yellow-300'
              } opacity-50`}
              style={{
                width: '280px',
                height: '280px',
                top: '-10px',
                left: '-10px',
                zIndex: 1
              }}
            />
            
            {/* Apple image */}
            <img
              src="/apple.svg"
              alt="Apple"
              className={`w-64 h-64 cursor-grab active:cursor-grabbing z-10 relative ${
                isDragging ? 'opacity-75' : 'opacity-100'
              }`}
              draggable={!appleDropped}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          </div>
        )}

        {/* Drop zone for carriage - positioned to match actual carriage location */}
        <div
          className={`absolute z-20 ${
            isOverCarriage && !appleDropped ? 'bg-green-200 bg-opacity-50 rounded-lg border-2 border-green-400' : ''
          }`}
          style={{
            left: carriageActualLeft,
            bottom: carriageActualBottom,
            width: carriageWidth,
            height: carriageHeight,
            transform: 'translateX(-50%)',
            transition: trainMoving ? 'left 3s ease-in-out' : 'none',
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        />

        {/* Dropped apple in carriage */}
        {appleDropped && (
          <img
            src="/apple.svg"
            alt="Apple in carriage"
            className="absolute z-30"
            style={{
              left: carriageActualLeft,
              bottom: carriageActualBottom + 20,
              width: '64px',
              height: '64px',
              transform: 'translateX(-50%)',
              transition: trainMoving ? 'left 3s ease-in-out' : 'none',
            }}
          />
        )}

        {/* Train Signal Buttons */}
        <div className="absolute top-10 left-10 flex flex-col gap-4 z-50 border-4 border-blue-500" style={{pointerEvents: 'auto'}}>
          {/* Green Signal */}
          <button
            className="w-16 h-16 rounded-full bg-green-500 border-4 border-green-700 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            onClick={() => {
              if (!appleDropped) {
                setAppleDropped(true);
                setIsOverCarriage(false);
                // Start train movement after a short delay
                setTimeout(() => {
                  setTrainMoving(true);
                }, 1000);
              }
            }}
            aria-label="Green Signal"
          >
            <span className="w-8 h-8 bg-green-300 rounded-full block border-2 border-white"></span>
          </button>
          {/* Red Signal */}
          <button
            className="w-16 h-16 rounded-full bg-red-500 border-4 border-red-700 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            onClick={() => {}}
            aria-label="Red Signal"
          >
            <span className="w-8 h-8 bg-red-300 rounded-full block border-2 border-white"></span>
          </button>
        </div>
      </div>
    </SoundTrainBackground>
  );
}