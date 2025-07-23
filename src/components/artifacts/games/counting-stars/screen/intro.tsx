import { useGameState } from '../state-utils';
import { useState, useEffect, useRef } from 'react';
import CaptionDisplay from '../components/CaptionDisplay';

// Asset imports
import introImage from '../counting-stars-assets/image/intro.png';
import startImage from '../counting-stars-assets/image/start.png';
import backgroundImage from '../counting-stars-assets/image/background.png';

// Intro Image Controls
const INTRO_IMAGE_SCALE = 2.0;           // Scale multiplier (1.0 = original size)
const INTRO_IMAGE_X_OFFSET = -200;          // X position offset in pixels (positive = right, negative = left)
const INTRO_IMAGE_Y_OFFSET = 50;        // Y position offset in pixels (positive = down, negative = up)
const INTRO_IMAGE_MAX_WIDTH = 400;       // Maximum width in pixels
const INTRO_IMAGE_MAX_HEIGHT = 300;      // Maximum height in pixels

// Start Button Controls  
const START_BUTTON_SCALE = 5.0;          // Scale multiplier (1.0 = original size)
const START_BUTTON_X_OFFSET = 250;         // X position offset in pixels (positive = right, negative = left)
const START_BUTTON_Y_OFFSET = -120;        // Y position offset in pixels (positive = down, negative = up)
const START_BUTTON_MAX_WIDTH = 200;      // Maximum width in pixels
const START_BUTTON_MAX_HEIGHT = 80;      // Maximum height in pixels

// Background Zoom Controls
const BACKGROUND_ZOOM_DURATION = 30;     // Duration in seconds for zoom in/out cycle
const BACKGROUND_ZOOM_SCALE = 1.2;       // Maximum zoom scale (1.0 = no zoom, 1.2 = 20% zoom)

// Moving stars configuration
const movingStars = [
  { size: 3, top: '15%', duration: 25, delay: 0 },
  { size: 2, top: '25%', duration: 30, delay: 5 },
  { size: 4, top: '35%', duration: 22, delay: 10 },
  { size: 2, top: '45%', duration: 28, delay: 15 },
  { size: 3, top: '55%', duration: 26, delay: 8 },
  { size: 2, top: '65%', duration: 32, delay: 20 },
  { size: 3, top: '75%', duration: 24, delay: 3 },
  { size: 2, top: '85%', duration: 29, delay: 12 },
];

// Moving Stars Component
function MovingStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {movingStars.map((star, index) => (
        <div
          key={index}
          className="absolute w-1 h-1 bg-white rounded-full opacity-60"
          style={{
            top: star.top,
            left: '-10px',
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `moveRight ${star.duration}s linear infinite`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes moveRight {
          from {
            transform: translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          to {
            transform: translateX(calc(100vw + 20px));
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

interface IntroScreenProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
  captionsEnabled?: boolean;
}

export default function IntroScreen({ sendAdminMessage, captionsEnabled }: IntroScreenProps) {
  const { setGameState } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  const hasGameStartedRef = useRef(false);

  const handleStartGame = () => {
    setGameState({ screen: 'second' });
  };

  // Handle keyboard navigation for start button
  const handleStartKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleStartGame();
    }
  };

  // Add intro narration with captions
  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      // Play intro welcome narration with captions
      const welcomeMessage = "Welcome to Counting Stars! Astronaut Shelby is ready to explore the skies with you.";
      setShowCaption(true);
      sendAdminMessage('agent', welcomeMessage, () => {
        setShowCaption(false);
        // Play start prompt narration with captions
        const startMessage = "Click the big Start button to begin your star adventure!";
        setShowCaption(true);
        sendAdminMessage('agent', startMessage, () => {
          setShowCaption(false);
        });
        setCaptionMessage(startMessage);
      });
      setCaptionMessage(welcomeMessage);
    }
  }, [sendAdminMessage]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Global styles for background zoom */}
      <style jsx global>{`
        @keyframes slowZoomIn {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(${BACKGROUND_ZOOM_SCALE});
          }
        }

        .slow-zoom-background {
          animation: slowZoomIn ${BACKGROUND_ZOOM_DURATION}s ease-in-out infinite alternate;
        }

        @keyframes subtleFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes subtleGlow {
          0%, 100% {
            filter: drop-shadow(0 0 15px rgba(139, 92, 246, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 25px rgba(139, 92, 246, 0.6));
          }
        }

        .floating-wrapper {
          animation: subtleFloat 3s ease-in-out infinite;
        }

        .glowing-button {
          animation: subtleGlow 2s ease-in-out infinite;
        }
        
        /* Focus styles for keyboard navigation */
        button[tabindex]:focus {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
        }
        
        button[tabindex]:focus-visible {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 4px !important;
          border-radius: 8px !important;
        }
      `}</style>

      {/* Background with slow zoom effect */}
      <div 
        className="absolute inset-0 slow-zoom-background"
        style={{
          backgroundImage: `url(${backgroundImage.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Moving stars layer */}
      <MovingStars />
      
      {/* Black film overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      
      {/* Content container */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        {/* Intro image */}
        <div 
          className="mb-8"
          style={{
            transform: `translate(${INTRO_IMAGE_X_OFFSET}px, ${INTRO_IMAGE_Y_OFFSET}px) scale(${INTRO_IMAGE_SCALE})`,
          }}
        >
          <img 
            src={introImage.src}
            alt="Counting Stars Game Intro"
            style={{
              maxWidth: `${INTRO_IMAGE_MAX_WIDTH}px`,
              maxHeight: `${INTRO_IMAGE_MAX_HEIGHT}px`,
              objectFit: 'contain',
            }}
          />
        </div>
        
        {/* Start button with floating wrapper */}
        <div className="floating-wrapper">
          <button 
            onClick={handleStartGame}
            onKeyDown={handleStartKeyDown}
            tabIndex={1}
            aria-label="Start game. Press Enter or Space to begin your star adventure."
            className="cursor-pointer transition-all duration-300 ease-in-out glowing-button"
            style={{
              transform: `translate(${START_BUTTON_X_OFFSET}px, ${START_BUTTON_Y_OFFSET}px) scale(${START_BUTTON_SCALE})`,
              filter: 'drop-shadow(0 0 0 transparent)',
              transition: 'all 0.3s ease-in-out',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = `translate(${START_BUTTON_X_OFFSET}px, ${START_BUTTON_Y_OFFSET}px) scale(${START_BUTTON_SCALE * 1.1})`;
              e.currentTarget.style.filter = 'drop-shadow(4px 4px 0px #8B5CF6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `translate(${START_BUTTON_X_OFFSET}px, ${START_BUTTON_Y_OFFSET}px) scale(${START_BUTTON_SCALE})`;
              e.currentTarget.style.filter = 'drop-shadow(0 0 0 transparent)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = `translate(${START_BUTTON_X_OFFSET + 2}px, ${START_BUTTON_Y_OFFSET + 2}px) scale(${START_BUTTON_SCALE * 1.05})`;
              e.currentTarget.style.filter = 'drop-shadow(2px 2px 0px #8B5CF6)';
              e.currentTarget.style.transition = 'all 0.1s ease-in-out';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = `translate(${START_BUTTON_X_OFFSET}px, ${START_BUTTON_Y_OFFSET}px) scale(${START_BUTTON_SCALE * 1.1})`;
              e.currentTarget.style.filter = 'drop-shadow(4px 4px 0px #8B5CF6)';
              e.currentTarget.style.transition = 'all 0.3s ease-in-out';
            }}
          >
            <img 
              src={startImage.src}
              alt="Start Game"
              style={{
                maxWidth: `${START_BUTTON_MAX_WIDTH}px`,
                maxHeight: `${START_BUTTON_MAX_HEIGHT}px`,
                objectFit: 'contain',
              }}
            />
          </button>
        </div>
      </div>

      {/* Caption Display */}
      {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
    </div>
  );
} 