import { useEffect, useRef, useState } from 'react';
import IntroScreen from './screen/intro';
import FirstScreen from './screen/first';
import SecondScreen from './screen/second';
import { useGameState } from './state-utils';
import { sounds } from './utils/sound';
import CaptionControls from './components/CaptionControls';
import AudioControls from './components/AudioControls';


interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({sendAdminMessage}: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [isBgmMuted, setIsBgmMuted] = useState(() => sounds.isMuted());
  
  // Add state to track demo mode from child screen
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [onSkipDemo, setOnSkipDemo] = useState<(() => void) | null>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step1, step2]);

  // Start BGM when component mounts
  useEffect(() => {
    sounds.bgm();
    
    // Stop BGM when component unmounts
    return () => {
      sounds.stopBgm();
    };
  }, []);

  const toggleCaptions = () => {
    setCaptionsEnabled(!captionsEnabled);
  };

  const toggleMute = () => {
    const newMuteState = sounds.toggleMute();
    setIsBgmMuted(newMuteState);
  };

  return (
    <div className="mx-auto game">
      {/* Control Buttons Container */}
      <nav 
        className="absolute z-50 flex gap-2"
        role="navigation"
        aria-label="Game Controls"
        style={{
          top: 'var(--control-buttons-top, 5vh)',
          right: 'var(--control-buttons-right, 3vw)',
          left: 'var(--control-buttons-left, auto)',
          bottom: 'var(--control-buttons-bottom, auto)'
        }}
      >
        {/* Skip Demo Button - only show during demo mode */}
        {isDemoMode && onSkipDemo && (
          <button
            onClick={() => {
              onSkipDemo();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSkipDemo();
              }
            }}
            className="control-button skip-demo-button rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none border-2 min-w-[40px] min-h-[40px] flex items-center justify-center bg-orange-600 border-orange-600 text-white"
            aria-label="Skip demo"
            tabIndex={1}
          >
            <div 
              className="font-bold text-[1.5vh] leading-none text-center"
              style={{ fontFamily: 'monospace' }}
            >
              SKIP
            </div>
          </button>
        )}
        
        {/* Advanced Caption Controls */}
        <CaptionControls 
          enabled={captionsEnabled}
          onToggle={toggleCaptions}
          tabIndex={isDemoMode && onSkipDemo ? 2 : 1}
        />

        {/* Advanced Audio Controls */}
        <AudioControls 
          onToggleMute={toggleMute}
          isMuted={isBgmMuted}
          tabIndex={isDemoMode && onSkipDemo ? 3 : 2}
        />
      </nav>

      {/* Game screens */}
      <section aria-label="Game Content">
        {screen === 'first' && <IntroScreen sendAdminMessage={sendAdminMessage} captionsEnabled={captionsEnabled} />}
        {screen === 'second' && <FirstScreen sendAdminMessage={sendAdminMessage} captionsEnabled={captionsEnabled} setIsDemoMode={setIsDemoMode} setOnSkipDemo={setOnSkipDemo} />}
        {screen === 'third' && <SecondScreen sendAdminMessage={sendAdminMessage} captionsEnabled={captionsEnabled} />}
      </section>

      
      {/* Apply Work Sans font family to the entire game */}
      <style jsx global>{`
          .game {
            font-family: var(--font-work-sans), sans-serif;
          }
          
          /* Control buttons styling */
          .control-button {
            backdrop-filter: blur(10px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }
          
          .control-button:hover {
            opacity: 0.8;
            transform: scale(1.05);
          }
          
          /* Pink rounded rectangle focus indicator for control buttons (skip, volume, caption) */
          button[tabindex].control-button:focus,
          button.control-button:focus {
            transform: scale(1.02);
            outline: 3px solid #f24574 !important;
            outline-offset: 4px !important;
            border-radius: 8px !important;
            box-shadow: none !important;
            -webkit-focus-ring-color: transparent !important;
            -webkit-tap-highlight-color: transparent !important;
          }
          
          button[tabindex].control-button:focus-visible,
          button.control-button:focus-visible {
            transform: scale(1.02);
            outline: 3px solid #f24574 !important;
            outline-offset: 4px !important;
            border-radius: 8px !important;
            box-shadow: none !important;
            -webkit-focus-ring-color: transparent !important;
            -webkit-tap-highlight-color: transparent !important;
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            button[tabindex].control-button:focus,
            button.control-button:focus {
              outline: 3px solid #000000 !important;
              outline-offset: 4px !important;
              box-shadow: none !important;
            }
          }
          
          /* Reduced motion support */
          @media (prefers-reduced-motion: reduce) {
            button[tabindex].control-button:focus,
            button.control-button:focus {
              transition: none !important;
              transform: none !important;
            }
          }
        `}</style>

      <div ref={bottomRef} style={{ height: 0 }} />
    </div>
  )
}