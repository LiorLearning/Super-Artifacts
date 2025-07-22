import { useEffect, useState } from 'react';
import { useRef, KeyboardEvent, useCallback } from 'react';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import FourthScreen from './screen/FourthScreen/fourth';
import { sounds } from './utils/sound';
import { Volume2, VolumeX } from 'lucide-react';
import CaptionToggle from './components/CaptionToggle';
import CaptionDisplay from './components/CaptionDisplay';
import TimingControls from './components/TimingControls';
import { useTimingManager } from './utils/timing';


interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({sendAdminMessage}: GameProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;
  const { step: step3 } = gameStateRef.current.state3;
  const { step: step4 } = gameStateRef.current.state4;
  const { captionsEnabled, timingSettings } = gameStateRef.current;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentCaption, setCurrentCaption] = useState('');
  const [canGoNext, setCanGoNext] = useState(false);

  // Initialize timing manager
  const timingManager = useTimingManager(timingSettings);




  useEffect(() => {
    // Start preloading assets
    function onComplete() {
      setIsLoading(false);
    }

    preloadAssets({ onComplete });
  }, []);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step1, step2, step3, step4, screen]);

  useEffect(() => {
    // Update canGoNext based on timing manager state
    setCanGoNext(timingManager.hasActiveCallbacks());
  }, [timingManager, timingSettings]);

  const toggleMute = () => {
    if (isMuted) {
      sounds.bgm();
      setIsMuted(false);
    } else {
      sounds.stopBgm();
      setIsMuted(true);
    }
  };

  const handleMuteKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMute();
    }
  };

  const toggleCaptions = () => {
    setGameStateRef(prev => {
      const newCaptionsEnabled = !prev.captionsEnabled;
      // Clear current caption when disabling captions
      if (!newCaptionsEnabled) {
        setCurrentCaption('');
      }
      return {
        ...prev,
        captionsEnabled: newCaptionsEnabled
      };
    });
  };

  // Wrapper function that handles both audio and captions
  const sendAdminMessageWithCaptions = useCallback((role: string, content: string, onComplete?: () => void) => {
    if (gameStateRef.current.captionsEnabled) {
      setCurrentCaption(content);
    }
    return sendAdminMessage(role, content, onComplete);
  }, [sendAdminMessage, setCurrentCaption]);

  // Timing control handlers
  const handlePause = () => {
    setGameStateRef(prev => ({
      ...prev,
      timingSettings: { ...prev.timingSettings, isPaused: true }
    }));
  };

  const handlePlay = () => {
    setGameStateRef(prev => ({
      ...prev,
      timingSettings: { ...prev.timingSettings, isPaused: false }
    }));
  };

  const handleNext = () => {
    const executedId = timingManager.executeNext();
    if (executedId) {
      console.log('Executed next callback:', executedId);
    } else {
      console.log('No callbacks to execute');
    }
  };

  return (
    <div className="game-root" role="main" aria-label="Sound Train Educational Game">
      {/* Game Title - Screen Reader Only */}
      <h1 className="sr-only">
        Sound Train Game - {screen === 'first' ? 'Learning Phase' : 
                           screen === 'second' ? 'Practice Phase' : 
                           screen === 'third' ? 'Review Phase' : 
                           'Final Phase'}
      </h1>

      <div ref={bottomRef} style={{ height: 0 }} />

      {/* Zoom-Aware Game Container */}
      <div className="game-viewport-container">
        <div className="game-viewport">
          
          {/* Accessibility and Game Controls Region */}
          <div role="complementary" aria-label="Game controls and accessibility options" className="game-controls-region">
            <div role="group" aria-label="Audio and Display Controls" className="control-buttons-group">
          
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleMute}
            onKeyDown={handleMuteKeyDown}
            className="control-button mute-button bg-white/80 hover:bg-white/90 border border-gray-200/60 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-105"
            aria-label={isMuted ? "Unmute game audio" : "Mute game audio"}
            aria-describedby="audio-status"
            tabIndex={2}
          >
            {isMuted ? (
              <VolumeX size={24} className="text-gray-700" />
            ) : (
              <Volume2 size={24} className="text-gray-700" />
            )}
          </button>
          <div id="audio-status" className="sr-only">
            Audio is currently {isMuted ? 'muted' : 'playing'}
          </div>

          {/* Caption Toggle Button */}
          <CaptionToggle 
            enabled={captionsEnabled}
            onToggle={toggleCaptions}
          />

          {/* Caption Display */}
          <CaptionDisplay 
            isVisible={captionsEnabled}
            currentText={currentCaption}
          />

          {/* Timing Controls */}
          <TimingControls 
            isPaused={timingSettings.isPaused}
            onPause={handlePause}
            onPlay={handlePlay}
            onNext={handleNext}
            canGoNext={canGoNext}
          />
            </div>
          </div>

          {/* Game Content Container with Scroll Support */}
          <div className="game-content-wrapper">
            
            {/* Game Status Information - Screen Reader Only */}
            <div className="sr-only" aria-live="polite">
              {screen === 'first' && 'Introduction and learning phase'}
              {screen === 'second' && 'Practice phase - identify words with target sound'}
              {screen === 'third' && 'Review phase - reinforcing learned words'}
              {screen === 'fourth' && 'Completion phase'}
            </div>

            {/* Game screens */}
            {isLoading && <LoadingAssets/>}
            {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessageWithCaptions}/>}
            {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessageWithCaptions}/>}
            {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessageWithCaptions}/>}
            {screen === 'fourth' && !isLoading && <FourthScreen sendAdminMessage={sendAdminMessageWithCaptions}/>}
          </div>
        </div>
      </div>

      <DevHelper />
      
      {/* Add padding to game content when dev helper is visible */}
      <style jsx>{`
        .game-viewport-container {
          padding-top: 0px;
          transition: padding-top 0.3s ease-in-out;
        }
      `}</style>

      {/* Select font */}
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Balsamiq+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap');
          .font-balsamiq {
            font-family: "Balsamiq Sans", sans-serif;
            font-weight: 600;
            font-style: normal;
          }

          /* Accessibility: Screen reader only content */
          .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
          }

          /* Contents class for semantic elements that shouldn't affect layout */
          .contents {
            display: contents;
          }

          /* Game Root Container */
          .game-root {
            width: 100%;
            height: 100vh;
            min-height: 600px;
            position: relative;
            overflow: hidden;
          }

          /* Zoom-Aware Viewport Container */
          .game-viewport-container {
            width: 100%;
            height: 100%;
            position: relative;
            overflow: auto;
            -webkit-overflow-scrolling: touch;
          }

          /* Main Game Viewport */
          .game-viewport {
            min-width: 1024px;
            min-height: 600px;
            width: 100%;
            height: 100%;
            position: relative;
            background: transparent;
          }

          /* Game Controls Region */
          .game-controls-region {
            position: absolute;
            top: 16px;
            right: 16px;
            z-index: 100;
          }

          .control-buttons-group {
            display: flex;
            flex-direction: row;
            gap: 12px;
            align-items: flex-start;
          }

          /* Individual Control Buttons */
          .control-button {
            position: relative;
            z-index: 101;
          }

          /* Game Content Wrapper */
          .game-content-wrapper {
            width: 100%;
            height: 100%;
            position: relative;
            overflow: visible;
          }

          /* Responsive improvements for high zoom / narrow viewports */
          @media screen and (max-width: 640px) {
            .game-root {
              min-height: 480px;
            }
            
            .game-viewport {
              min-width: 640px;
              min-height: 480px;
            }
            
            .control-buttons-group {
              flex-direction: column;
              gap: 8px;
            }
            
            .game-controls-region {
              padding: 8px;
            }
          }

          /* Very High Zoom (equivalent to 400%+ zoom) */
          @media screen and (max-width: 480px) {
            .game-viewport-container {
              overflow: auto;
              -webkit-overflow-scrolling: touch;
              scroll-behavior: smooth;
            }
            
            .game-viewport {
              width: 800px;
              height: 600px;
              min-width: 800px;
              min-height: 600px;
              transform-origin: top left;
              position: relative;
            }
            
            .control-buttons-group {
              flex-direction: column;
              align-items: flex-end;
            }
            
            /* Ensure content is accessible via scroll */
            .game-content-wrapper {
              overflow: visible;
            }
          }

          /* Ultra High Zoom (equivalent to 500%+ zoom) */
          @media screen and (max-width: 320px) {
            .game-viewport {
              width: 1000px;
              height: 750px;
              min-width: 1000px;
              min-height: 750px;
            }
            
            .game-controls-region {
              padding: 4px;
            }
            
            .control-button {
              min-width: 48px;
              min-height: 48px;
            }
          }

          /* Original responsive breakpoint - now modified */
          @media screen and (max-width: 480px), screen and (max-height: 480px) {
            /* At high zoom or very narrow viewports, adjust control button spacing */
            .game .absolute.top-4.right-4 {
              top: 8px;
              right: 8px;
              padding: 8px;
            }
            .game .absolute.top-4.right-20 {
              top: 8px;
              right: 60px;
            }
            .game .absolute.top-4.right-36 {
              top: 8px;
              right: 100px;
              flex-direction: column;
              gap: 4px;
            }
            
            /* Ensure caption display is readable at high zoom */
            .caption-display {
              max-width: 95vw;
              font-size: clamp(14px, 4vw, 18px);
              padding: 8px 16px;
              bottom: 8px;
            }
            
            /* Adjust game buttons for better touch targets at high zoom */
            .game button {
              min-width: 44px;
              min-height: 44px;
            }
          }

          /* Very high zoom / accessibility mode */
          @media screen and (max-width: 320px) {
            /* Stack controls vertically when extremely narrow */
            .game .absolute.top-4 {
              position: fixed;
              top: 4px;
              right: 4px;
              z-index: 60;
            }
            
            .game .absolute.top-4.right-20 {
              top: 60px;
              right: 4px;
            }
            
            .game .absolute.top-4.right-36 {
              top: 116px;
              right: 4px;
              flex-direction: column;
            }
            
            /* Ensure text remains readable */
            .font-balsamiq {
              font-size: clamp(16px, 5vw, 24px);
              line-height: 1.4;
            }
            
            /* Maintain minimum touch target size */
            button, .clickable {
              min-width: 44px;
              min-height: 44px;
              touch-action: manipulation;
            }
          }

          /* Enhanced focus indicators for game elements */
          *:focus {
            outline: none;
            box-shadow: 0 0 0 4px #ec4899; /* pink-400 */
            border-radius: 4px;
          }

          /* Special enhanced focus for train coach and hand icon elements */
          .game button:focus-visible {
            outline: none;
            animation: focus-pulse 1.5s ease-in-out infinite;
          }

          /* Focus pulse animation for prominent visibility */
          @keyframes focus-pulse {
            0%, 100% {
              box-shadow: 
                0 0 0 2px white,
                0 0 0 6px currentColor,
                0 0 20px currentColor;
              transform: scale(1);
            }
            50% {
              box-shadow: 
                0 0 0 2px white,
                0 0 0 8px currentColor,
                0 0 30px currentColor;
              transform: scale(1.02);
            }
          }

          /* Specific color classes for different game elements - all pink for consistency */
          .focus-coach:focus-visible {
            color: #ec4899; /* pink-400 */
          }

          .focus-hand:focus-visible {
            color: #ec4899; /* pink-400 */
          }

          .focus-skip:focus-visible {
            color: #ec4899; /* pink-400 */
          }

          /* High visibility focus for accessibility */
          @media (prefers-reduced-motion: no-preference) {
            .game button:focus-visible {
              animation: focus-pulse 1.5s ease-in-out infinite;
            }
          }

          /* Static high contrast focus for users who prefer reduced motion */
          @media (prefers-reduced-motion: reduce) {
            .game button:focus-visible {
              animation: none;
              box-shadow: 
                0 0 0 2px white,
                0 0 0 8px #ec4899,
                0 0 20px #ec4899;
              transform: scale(1.05);
            }
          }
          
          /* Zoom Quality Preservation */
          .game-viewport * {
            backface-visibility: hidden;
            transform-style: preserve-3d;
          }

          /* Smooth scrolling for zoom navigation */
          .game-viewport-container {
            scroll-behavior: smooth;
          }

          /* Ensure text remains readable at all zoom levels */
          .font-balsamiq {
            font-size: clamp(16px, 4vh, 32px);
            line-height: 1.4;
          }

          /* Touch-friendly minimum sizes for high zoom */
          button, .clickable {
            min-width: 44px;
            min-height: 44px;
            touch-action: manipulation;
          }

          /* Enhanced image quality at zoom */
          img {
            image-rendering: -webkit-optimize-contrast;
            image-rendering: crisp-edges;
            image-rendering: optimize-contrast;
          }

          /* Prevent blurry transforms */
          .game-viewport-container,
          .game-viewport,
          .game-content-wrapper {
            will-change: transform;
            transform-style: preserve-3d;
            backface-visibility: hidden;
          }

          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .bg-white\/80 {
              background-color: white;
              border: 2px solid #000;
            }
            
            .text-gray-700 {
              color: #000;
            }
            
            .bg-black\/80 {
              background-color: black;
              border: 2px solid #fff;
            }
          }
        `}</style>

    </div>
  )
}