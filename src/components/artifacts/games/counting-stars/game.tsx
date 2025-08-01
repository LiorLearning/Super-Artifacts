import { useEffect, useRef, useState } from 'react';
import IntroScreen from './screen/intro';
import FirstScreen from './screen/first';
import SecondScreen from './screen/second';
import { useGameState } from './state-utils';
import { sounds } from './utils/sound';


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
        
        {/* Captions Toggle Button */}
        <button
          onClick={toggleCaptions}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleCaptions();
            }
          }}
          className={`control-button captions-button rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none border-2 min-w-[40px] min-h-[40px] flex items-center justify-center ${
            captionsEnabled 
              ? 'bg-purple-600 border-purple-600' 
              : 'bg-white border-gray-300'
          }`}
          aria-label={captionsEnabled ? "Turn off captions" : "Turn on captions"}
          tabIndex={isDemoMode && onSkipDemo ? 2 : 1}
        >
          <div 
            className={`font-bold text-[2vh] leading-none ${
              captionsEnabled ? 'text-white' : 'text-black'
            }`}
            style={{ fontFamily: 'monospace' }}
          >
            CC
          </div>
        </button>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleMute();
            }
          }}
          className={`control-button mute-button rounded-lg p-[1vh] shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none border-2 min-w-[40px] min-h-[40px] flex items-center justify-center ${
            isBgmMuted 
              ? 'bg-purple-600 border-purple-600' 
              : 'bg-white border-gray-300'
          }`}
          aria-label={isBgmMuted ? "Unmute BGM" : "Mute BGM"}
          tabIndex={isDemoMode && onSkipDemo ? 3 : 2}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className={isBgmMuted ? 'text-white' : 'text-black'}
          >
            {isBgmMuted ? (
              // Muted icon (now shows normal speaker)
              <path
                d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
                fill="currentColor"
              />
            ) : (
              // Unmuted icon (now shows speaker with X)
              <>
                <path
                  d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm-2.5-8.77c-1.42.64-2.5 2.01-2.5 3.77 0 .72.2 1.39.54 1.96L14.5 6.5c0-.94-.2-1.82-.5-2.27zM20 12c0 .94-.2 1.82-.54 2.64l1.51 1.51C21.58 14.83 22 13.45 22 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71z"
                  fill="currentColor"
                  opacity="0.3"
                />
                <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </>
            )}
          </svg>
        </button>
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
          
          /* Dual-ring focus indicator for control buttons - more specific selectors to override global styles */
          button[tabindex].control-button:focus,
          button.control-button:focus {
            transform: scale(1.02);
            outline: 3px solid #f24574 !important;
            outline-offset: 2px !important;
            border-radius: 0.5rem !important;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
          }
          
          button[tabindex].control-button:focus-visible,
          button.control-button:focus-visible {
            transform: scale(1.02);
            outline: 3px solid #f24574 !important;
            outline-offset: 2px !important;
            border-radius: 0.5rem !important;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            button[tabindex].control-button:focus,
            button.control-button:focus {
              outline: 3px solid #000000 !important;
              outline-offset: 2px !important;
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