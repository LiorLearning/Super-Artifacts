import { use, useEffect, useState } from 'react';
import { useRef, KeyboardEvent, useCallback } from 'react';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import { sounds } from './utils/sound';
import CaptionControls from './components/CaptionControls';
import TimingControls from './components/TimingControls';
import AudioControls from './components/AudioControls';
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
  const gameContentRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentCaption, setCurrentCaption] = useState('');
  const [canGoNext, setCanGoNext] = useState(false);
  const [zoomParams, setZoomParams] = useState({ translateX: 5, translateY: -18 });

  // Initialize timing manager
  const timingManager = useTimingManager(timingSettings);

  // Function to update zoom parameters from child components
  const updateZoomParams = useCallback((translateX: number, translateY: number) => {
    setZoomParams({ translateX, translateY });
    console.log(`🎯 Zoom parameters updated: translateX: ${translateX}%, translateY: ${translateY}%`);
  }, []);

  // Zoom detection function (moved outside useEffect to be reusable)
  const detectZoom = useCallback(() => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      // Calculate actual zoom level
      let zoomLevel = 1.0;
      
      // Method 1: Visual viewport API (most reliable for pinch zoom)
      if (window.visualViewport) {
        zoomLevel = Math.max(zoomLevel, window.innerWidth / window.visualViewport.width);
      }
      
      // Method 2: Viewport size detection (for browser zoom)
      // Assume base viewport is around 1024x768
      const baseWidth = 1024;
      const baseHeight = 768;
      const widthZoom = baseWidth / viewportWidth;
      const heightZoom = baseHeight / viewportHeight;
      zoomLevel = Math.max(zoomLevel, Math.max(widthZoom, heightZoom));
      
      // Method 3: Device pixel ratio consideration
      if (window.devicePixelRatio > 1 && viewportWidth < 800) {
        const dprZoom = window.devicePixelRatio * (800 / viewportWidth);
        zoomLevel = Math.max(zoomLevel, dprZoom);
      }

      // Clamp zoom level between 1.0 and 4.0 for reasonable bounds
      zoomLevel = Math.max(1.0, Math.min(4.0, zoomLevel));
      
      console.log(`🔍 Game Zoom Level: ${zoomLevel.toFixed(2)}x (viewport: ${viewportWidth}x${viewportHeight})`);

      // Apply gradual zoom transformation to game content
      if (gameContentRef.current && (screen === 'first' || screen === 'second' || screen === 'third')) {
        const container = gameContentRef.current;
        
        if (zoomLevel > 1.1) { // Start applying zoom effects at 110%
          // Calculate progressive scale and translation based on zoom level
          // Scale: 1.0 at 110% zoom -> 2.0 at 400% zoom
          const normalizedZoom = (zoomLevel - 1.1) / (4.0 - 1.1); // 0 to 1
          const scale = 1.0 + (normalizedZoom * 0.75); // 1.0 to 2.0
          
          // Check if Next button overlay is currently visible (check for both bg-black/80 and bg-black/90)
          const nextButtonOverlay = container.querySelector('[class*="fixed"][class*="inset-0"][class*="bg-black/80"], [class*="fixed"][class*="inset-0"][class*="bg-black/90"]');
          const isNextButtonVisible = nextButtonOverlay && window.getComputedStyle(nextButtonOverlay).display !== 'none';
          
          // Translation: Use no translation for Next button overlay, custom translation for game content
          const translateX = isNextButtonVisible ? 0 : normalizedZoom * zoomParams.translateX;
          const translateY = isNextButtonVisible ? 0 : normalizedZoom * zoomParams.translateY;
          
          console.log(`🎯 Applying gradual zoom - Scale: ${scale.toFixed(2)}, Translate: ${translateX.toFixed(1)}%, ${translateY.toFixed(1)}%, NextButton: ${isNextButtonVisible}`);
          console.log(`🔍 Overlay found: ${!!nextButtonOverlay}, Display: ${nextButtonOverlay ? window.getComputedStyle(nextButtonOverlay).display : 'none'}, ZoomParams: ${zoomParams.translateX}, ${zoomParams.translateY}`);
          
          // Apply smooth transformation
          container.style.setProperty('transform', `scale(${scale}) translate(${translateX}%, ${translateY}%)`, 'important');
          container.style.setProperty('transform-origin', 'center center', 'important');
          container.style.setProperty('transition', 'transform 0.3s ease-out', 'important');
          container.style.setProperty('width', '100vw', 'important');
          container.style.setProperty('height', '100vh', 'important');
          container.style.setProperty('overflow', 'hidden', 'important');
          
        } else {
          // NORMAL MODE: Reset to original view with smooth transition
          container.style.setProperty('transform', 'scale(1) translate(0%, 0%)', 'important');
          container.style.setProperty('transform-origin', 'center center', 'important');
          container.style.setProperty('transition', 'transform 0.3s ease-out', 'important');
          
          // Remove constraints after transition
          setTimeout(() => {
            if (container) {
              container.style.removeProperty('transform');
              container.style.removeProperty('transform-origin');
              container.style.removeProperty('transition');
              container.style.removeProperty('width');
              container.style.removeProperty('height');
              container.style.removeProperty('overflow');
            }
          }, 300);
          
        }
      }
  }, [zoomParams, screen]);

  // Zoom detection and viewport management
  useEffect(() => {
    // Only apply zoom for first, second, and third screens
    if (screen === 'first' || screen === 'second' || screen === 'third') {
      // Initial detection
      detectZoom();

      // Event listeners for zoom detection
      const handleResize = () => {
        console.log('📐 Game Resize event detected');
        detectZoom();
      };

      const handleVisualViewportResize = () => {
        console.log('📐 Game Visual viewport resize detected');
        detectZoom();
      };

      const handleWheel = (e: WheelEvent) => {
        if (e.ctrlKey || e.metaKey) {
          console.log('🖱️ Game Zoom wheel detected');
          setTimeout(detectZoom, 50); // Faster response for wheel zoom
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '0')) {
          console.log('⌨️ Game Zoom keyboard shortcut detected');
          setTimeout(detectZoom, 50); // Faster response for keyboard zoom
        }
      };

      // Add event listeners
      window.addEventListener('resize', handleResize);
      window.addEventListener('wheel', handleWheel, { passive: true });
      window.addEventListener('keydown', handleKeyDown as any);
      
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleVisualViewportResize);
      }

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('wheel', handleWheel);
        window.removeEventListener('keydown', handleKeyDown as any);
        
        if (window.visualViewport) {
          window.visualViewport.removeEventListener('resize', handleVisualViewportResize);
        }
      };
    }
  }, [screen, zoomParams]);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sounds.bgm();
    }
  }, []);

  // Separate useEffect to watch for DOM changes (like Next button appearing)
  useEffect(() => {
    if (gameContentRef.current && (screen === 'first' || screen === 'second' || screen === 'third')) {
      console.log('🔍 Setting up DOM observer for Next button detection');
      
      const observer = new MutationObserver((mutations) => {
        let shouldRedetect = false;
        
        mutations.forEach((mutation) => {
          // Check if any added or removed nodes might be the Next button overlay
          if (mutation.type === 'childList') {
            const addedNodes = Array.from(mutation.addedNodes);
            const removedNodes = Array.from(mutation.removedNodes);
            
            const hasOverlayChange = [...addedNodes, ...removedNodes].some(node => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                const element = node as Element;
                return element.classList.contains('fixed') && 
                       element.classList.contains('inset-0') &&
                       (element.className.includes('bg-black/80') || element.className.includes('bg-black/90'));
              }
              return false;
            });
            
            if (hasOverlayChange) {
              console.log('🎯 Next button overlay change detected');
              shouldRedetect = true;
            }
          }
        });
        
        if (shouldRedetect) {
          // Small delay to ensure DOM is fully updated
          setTimeout(() => {
            console.log('🔄 Re-detecting zoom due to Next button change');
            detectZoom();
          }, 100);
        }
      });
      
      // Observe the entire game content for changes
      observer.observe(gameContentRef.current, {
        childList: true,
        subtree: true
      });
      
      return () => {
        console.log('🔍 Cleaning up DOM observer');
        observer.disconnect();
      };
    }
  }, [screen]);

  useEffect(() => {
    // Start preloading assets
    function onComplete() {
      setIsLoading(false);
    }

    preloadAssets({ onComplete });
  }, []);

  useEffect(() => {

    
    // Also trigger zoom detection when steps change (with delay to ensure DOM is updated)
    if (screen === 'first' || screen === 'second' || screen === 'third') {
      setTimeout(() => {
        console.log('🔄 Step/Screen changed - re-detecting zoom for new content');
        detectZoom();
      }, 300);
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

      {/* Game Container */}
      <div className="game-viewport-container">
        <div className="game-viewport">
          
          {/* Accessibility and Game Controls Region */}
          <div role="complementary" aria-label="Game controls and accessibility options" className="game-controls-region">
            <div role="group" aria-label="Audio and Display Controls" className="control-buttons-group">
          
          {/* Unified Audio Controls */}
          <AudioControls 
            tabIndex={2}
            onToggleMute={toggleMute}
            isMuted={isMuted}
          />

          {/* Caption Controls */}
          <CaptionControls 
            enabled={captionsEnabled}
            onToggle={toggleCaptions}
            tabIndex={6}
          />

          {/* Timing Controls */}
          <TimingControls 
            isPaused={timingSettings.isPaused}
            onPause={handlePause}
            onPlay={handlePlay}
            onNext={handleNext}
            canGoNext={canGoNext}
            tabIndex={7}
          />
            </div>

          </div>

          {/* Game Content Container */}
          <div className="game-content-wrapper" ref={gameContentRef}>
            
            {/* Game Status Information - Screen Reader Only */}
            <div className="sr-only" aria-live="polite">
              {screen === 'first' && 'Introduction and learning phase'}
              {screen === 'second' && 'Practice phase - identify words with target sound'}
              {screen === 'third' && 'Review phase - reinforcing learned words'}
              {screen === 'fourth' && 'Completion phase'}
            </div>

            {/* Game screens */}
            {isLoading && <LoadingAssets/>}
            {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessageWithCaptions} updateZoomParams={updateZoomParams}/>}
            {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessageWithCaptions} updateZoomParams={updateZoomParams}/>}
            {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessageWithCaptions} updateZoomParams={updateZoomParams}/>}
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

          /* Game Root Container - Fixed viewport dimensions */
          .game-root {
            width: 100vw;
            height: 100vh;
            position: fixed;
            top: 0;
            left: 0;
            overflow: hidden;
            background: transparent;
          }

          /* Viewport Container - Fixed dimensions */
          .game-viewport-container {
            width: 100vw;
            height: 100vh;
            position: fixed;
            top: 0;
            left: 0;
            overflow: hidden;
          }

          /* Main Game Viewport - Fixed dimensions */
          .game-viewport {
            width: 100vw;
            height: 100vh;
            position: fixed;
            top: 0;
            left: 0;
            background: transparent;
            overflow: hidden;
          }

          /* Game Controls Region - Fixed viewport positioning */
          .game-controls-region {
            position: fixed;
            top: 1.6vh;
            right: 1.6vw;
            z-index: 100;
          }

          .control-buttons-group {
            display: flex;
            flex-direction: row;
            gap: 1.2vw;
            align-items: flex-start;
          }

          /* Individual Control Buttons */
          .control-button {
            position: relative;
            z-index: 101;
          }

          /* Game Content Wrapper - Fixed dimensions */
          .game-content-wrapper {
            width: 100vw;
            height: 100vh;
            position: fixed;
            top: 0;
            left: 0;
            overflow: hidden;
          }

          /* Completely suppress browser default focus outlines */
          *:focus {
            outline: none !important;
          }

          /* Enhanced focus indicators for game elements - only during keyboard navigation */
          *:focus-visible {
            outline: none;
            box-shadow: 0 0 0 0.4vw #ec4899; /* pink-400 */
            border-radius: 0.4vw;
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
                0 0 0 0.2vw yellow,
                0 0 0 0.6vw currentColor,
                0 0 2vw currentColor;
              transform: scale(1);
            }
            50% {
              box-shadow: 
                0 0 0 0.2vw yellow,
                0 0 0 0.8vw currentColor,
                0 0 3vw currentColor;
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
                0 0 0 0.2vw white,
                0 0 0 0.8vw #ec4899,
                0 0 2vw #ec4899;
              transform: scale(1.05);
            }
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