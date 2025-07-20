import { useEffect, useRef, useState } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep, nextStep } from '../utils/helper';
import { sounds } from '../utils/sound';
import CaptionDisplay from '../components/CaptionDisplay';

export default function Step0({ sendAdminMessage, captionsEnabled }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  const [isZoomMode, setIsZoomMode] = useState<boolean>(false); // Track zoom status

  const hasGameStartedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Enhanced zoom detection with proper top-left anchoring
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const detectZoom = () => {
      // Multiple zoom detection methods with detailed logging
      let zoomLevel = 1;
      let detectionMethod = 'none';
      
      // Method 1: Visual Viewport API (most reliable)
      const visualViewport = (window as any).visualViewport;
      if (visualViewport) {
        zoomLevel = window.innerWidth / visualViewport.width;
        detectionMethod = 'visualViewport';
        console.log('Visual Viewport - innerWidth:', window.innerWidth, 'visualViewport.width:', visualViewport.width);
      }
      
      // Method 2: Device Pixel Ratio fallback
      if (zoomLevel === 1) {
        zoomLevel = window.devicePixelRatio || 1;
        detectionMethod = 'devicePixelRatio';
      }
      
      // Method 3: Force detection for testing - window size comparison
      const screenWidth = window.screen.width;
      const windowWidth = window.outerWidth;
      if (screenWidth && windowWidth && screenWidth > windowWidth * 2) {
        zoomLevel = screenWidth / windowWidth;
        detectionMethod = 'screenComparison';
      }
      
      console.log(`Zoom Detection - Level: ${zoomLevel}, Method: ${detectionMethod}, DPR: ${window.devicePixelRatio}`);
      console.log(`Window: ${window.innerWidth}x${window.innerHeight}, Screen: ${window.screen.width}x${window.screen.height}`);
      
      // Increased threshold to 1.5 to be less aggressive
      return zoomLevel > 1.5;
    };

    const updateLayout = () => {
      const isZoomed = detectZoom();
      // Increased threshold to 1.7 to be less aggressive
      const forceZoomMode = window.devicePixelRatio > 1.7;
      
      if (isZoomed || forceZoomMode) {
        // ZOOM MODE: Override for top-left anchoring
        container.style.position = 'absolute';
        container.style.top = '20px';
        container.style.left = '20px';
        container.style.width = '1200px';
        container.style.height = '600px';
        container.style.transformOrigin = 'top left';
        container.style.removeProperty('transform');
        
        const parent = container.parentElement;
        if (parent) {
          parent.style.overflow = 'auto';
          parent.style.width = '100vw';
          parent.style.height = '100vh';
          parent.classList.remove('flex', 'items-center', 'justify-center');
          parent.classList.add('block');
        }
        
        setIsZoomMode(true);
      } else {
        // NORMAL MODE: Use responsive scaling to fit viewport
        const baseWidth = 1200;
        const baseHeight = 600;
        const scaleX = (window.innerWidth - 40) / baseWidth; // 40px margin
        const scaleY = (window.innerHeight - 40) / baseHeight; // 40px margin
        const scale = Math.min(scaleX, scaleY, 1);
        
        container.style.removeProperty('position');
        container.style.removeProperty('top');
        container.style.removeProperty('left');
        container.style.width = `${baseWidth}px`;
        container.style.height = `${baseHeight}px`;
        container.style.transformOrigin = 'center center';
        container.style.transform = `scale(${scale})`;
        
        const parent = container.parentElement;
        if (parent) {
          parent.style.removeProperty('overflow');
          parent.style.removeProperty('width');
          parent.style.removeProperty('height');
          parent.classList.remove('block');
          parent.classList.add('flex', 'items-center', 'justify-center');
        }
        
        setIsZoomMode(false);
      }
    };

    // Initial layout
    updateLayout();
    
    // Listen for various zoom triggers
    window.addEventListener('resize', updateLayout);
    
    // Visual Viewport changes (zoom)
    const visualViewport = (window as any).visualViewport;
    if (visualViewport) {
      visualViewport.addEventListener('resize', updateLayout);
    }
    
    // Ctrl/Cmd + Wheel zoom detection
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        setTimeout(updateLayout, 100);
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    
    // Keyboard zoom detection
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '0')) {
        setTimeout(updateLayout, 100);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      if (visualViewport) {
        visualViewport.removeEventListener('resize', updateLayout);
      }
    };
  }, []);

  const handleContinue = () => {
    sounds.click();
    goToStep('first', setGameStateRef, 1);
  };

  // Removed custom handleKeyDown - let browser handle Enter/Space naturally

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      const message = "Welcome to Multiply Master! Today we'll learn how to multiply a monomial by a binomial using the area model. We'll multiply 3x by 2x minus 1. Let's start by setting up our factors!";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
  }, []);

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden" 
      style={{ 
        background: '#F9FAFB', 
        fontFamily: 'Work Sans, Arial, Helvetica, sans-serif'
      }}
      role="main"
      aria-label="Lesson introduction section"
    >
      <div
        ref={containerRef}
        className="w-[1200px] h-[600px] flex flex-col items-center justify-center origin-center"
      >
        <div className="w-full flex flex-col items-center space-y-6">
          <h1 
            className="text-3xl font-bold text-center whitespace-nowrap focus:outline-none rounded-lg p-2" 
            style={{ color: '#4338CA', fontWeight: 700 }}
            role="heading"
            aria-level={1}
            tabIndex={0}
          >
            Multiplying Monomials and Binomials
          </h1>
          
          <div
            className="bg-white rounded-2xl p-8 w-full max-w-xl flex flex-col items-center focus:outline-none transition-all duration-200"
            style={{
              boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)`
            }}
            role="region"
            aria-label="Lesson content: Today we'll learn to multiply 3x times, open parenthesis, 2x subtract 1, close parenthesis, using the area model approach"
            tabIndex={0}
          >
            <div 
              className="text-md mb-4 font-normal text-center" 
              style={{ color: '#6B7280' }}
              aria-hidden="true"
            >
              Today we'll learn to multiply:
            </div>
            <div 
              className="text-2xl sm:text-3xl md:text-3xl font-medium mb-2 text-center" 
              style={{ color: '#4338CA', fontWeight: 600 }}
              role="math"
              aria-label="three x times, open parenthesis, two x subtract one, close parenthesis"
              aria-hidden="true"
            >
              3x(2x - 1)
            </div>
            <div className="w-12 border-t border-gray-200 my-2" aria-hidden="true" />
            <div 
              className="text-md font-normal text-center" 
              style={{ color: '#6B7280' }}
              aria-hidden="true"
            >
              Using the area model approach
            </div>
          </div>
          
          <button
            onClick={handleContinue}
            className="px-8 py-3 rounded-2xl font-medium text-base shadow-lg active:scale-95 transition-all duration-200"
            style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
            onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
            onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
            aria-label="Start the multiplication lesson"
            type="button"
          >
            Let&apos;s Start!
          </button>
        </div>
      </div>
      
      <style jsx>{`
        /* Accessible focus styles - do NOT remove default outlines */
        
        /* Single custom focus ring with element-specific border radius */
        h1[tabindex]:focus {
          outline: none !important;
          box-shadow: 
            0 0 0 2px #FFFFFF,
            0 0 0 4px #003366,
            0 0 20px rgba(0, 51, 102, 0.3) !important;
          border-radius: 8px !important;
          transform: scale(1.02);
        }
        
        div[role="region"][tabindex]:focus {
          outline: none !important;
          box-shadow: 
            0 0 0 2px #FFFFFF,
            0 0 0 4px #003366,
            0 0 20px rgba(0, 51, 102, 0.3) !important;
          border-radius: 16px !important;
          transform: scale(1.02);
        }
        
        button:focus-visible {
          outline: 2px solid #4338CA !important;
          outline-offset: 2px !important;
          border-radius: 16px !important;
        }
        
        /* High contrast mode support */
        @media (prefers-contrast: high) {
          h1[tabindex]:focus,
          div[role="region"][tabindex]:focus,
          button[tabindex]:focus {
            outline: 3px solid #000000 !important;
            outline-offset: 2px !important;
            box-shadow: none !important;
            transform: scale(1.02);
          }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          h1[tabindex]:focus,
          div[role="region"][tabindex]:focus,
          button[tabindex]:focus {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Caption Display */}
      {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
    </div>
  );
} 