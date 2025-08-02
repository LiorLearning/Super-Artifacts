import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { useState, useEffect, useRef } from 'react';
import CaptionDisplay from '../components/CaptionDisplay';

// Asset imports
import backgroundImage from '../counting-stars-assets/image/background.png';

export default function SecondScreen({ sendAdminMessage, captionsEnabled }: BaseProps) {
  const { setGameState } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  const hasGameStartedRef = useRef(false);

  // Add completion narration with captions
  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      const message = "Congratulations! You've completed the Counting Stars game. Great job exploring the patterns!";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
  }, [sendAdminMessage]);

  return (
    <main 
      className="mx-auto flex justify-center items-center h-screen"
      role="main"
      aria-label="Game Completion Screen"
      style={{
        backgroundImage: `url(${backgroundImage.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden'
      }}
    >
      <div className="text-white text-2xl font-bold">
        Final Screen - Game Complete!
      </div>

      {/* Caption Display */}
      {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
    </main>
  );
}
  
  