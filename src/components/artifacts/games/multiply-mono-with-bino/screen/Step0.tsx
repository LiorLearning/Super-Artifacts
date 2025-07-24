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
    console.log('Layout detection useEffect running...');
    const container = containerRef.current;
    if (!container) return;

    const detectLayout = () => {
      // Base dimensions for accessibility zoom mode
      const baseWidth = 1200;
      const baseHeight = 600;
      
      // Get current viewport dimensions
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      console.log(`Layout Detection - Viewport: ${viewportWidth}x${viewportHeight}, DPR: ${window.devicePixelRatio}, Screen: ${window.screen.width}x${window.screen.height}`);
      
      // 1. ACCESSIBILITY ZOOM DETECTION (400% zoom scenario)
      // More precise detection for genuine accessibility zoom
      const isGenuineAccessibilityZoom = () => {
        // Primary check: visual viewport shows significant zoom difference
        const visualViewport = (window as any).visualViewport;
        if (visualViewport) {
          const zoomLevel = window.innerWidth / visualViewport.width;
          console.log(`Visual Viewport Zoom Level: ${zoomLevel}`);
          // Only trigger for significant zoom (200%+) to avoid false positives from high-DPI displays
          if (zoomLevel >= 2.0) return true;
        }
        
        // Secondary check: Detect extreme zoom scenarios
        // Only trigger if viewport is VERY small (genuine 400% zoom) AND high DPR
        // This avoids false positives from normal high-DPI laptops
        const isExtremeZoom = viewportWidth < 600 && viewportHeight < 400;
        const hasHighDPR = window.devicePixelRatio >= 2.0;
        
        if (isExtremeZoom && hasHighDPR) {
          console.log('Extreme zoom detected - likely 400%+ accessibility zoom');
          return true;
        }
        
        return false;
      };
      

      
      // Apply appropriate layout strategy
      if (isGenuineAccessibilityZoom()) {
        console.log('🔍 ACCESSIBILITY ZOOM MODE: Using fixed positioning');
        // ZOOM MODE: Override for top-left anchoring (for 400% zoom users)
        container.style.position = 'absolute';
        container.style.top = '20px';
        container.style.left = '20px';
        container.style.width = `${baseWidth}px`;
        container.style.height = `${baseHeight}px`;
        container.style.transformOrigin = 'top left';
        container.style.removeProperty('transform');
        
        // Set grey background on ALL elements to prevent white showing through
        document.body.style.backgroundColor = '#F9FAFB';
        document.documentElement.style.backgroundColor = '#F9FAFB';
        
        const parent = container.parentElement;
        if (parent) {
          parent.style.overflow = 'auto';
          parent.style.width = '100vw';
          parent.style.height = '100vh';
          parent.classList.remove('flex', 'items-center', 'justify-center');
          parent.classList.add('block');
          parent.style.backgroundColor = '#F9FAFB';
          
          // Set background on all ancestor elements
          let ancestor = parent.parentElement;
          while (ancestor && ancestor !== document.body) {
            ancestor.style.backgroundColor = '#F9FAFB';
            ancestor = ancestor.parentElement;
          }
        }
        
        setIsZoomMode(true);
        
             } else {
         console.log('📱 RESPONSIVE MODE: Using proportional scaling with absolute positioning');
         // RESPONSIVE MODE: Scale everything proportionally to maintain relative positions
         
         // Reset body background to default for normal modes
         document.body.style.removeProperty('backgroundColor');
         document.documentElement.style.removeProperty('backgroundColor');
         
         // Use transform scale with proper container setup
         container.style.removeProperty('position');
         container.style.removeProperty('top');
         container.style.removeProperty('left');
         container.style.width = `${baseWidth}px`;
         container.style.height = `${baseHeight}px`;
         container.style.transformOrigin = 'center center';
         
         // More conservative scaling with better padding calculation
         const padding = Math.max(20, Math.min(40, viewportWidth * 0.02)); // Adaptive padding (2% of width, min 20px, max 40px)
         const availableWidth = viewportWidth - (padding * 2);
         const availableHeight = viewportHeight - (padding * 2);
         
         const scaleX = availableWidth / baseWidth;
         const scaleY = availableHeight / baseHeight;
         let scale = Math.min(scaleX, scaleY, 1); // Don't scale up beyond 100%
         
         // Ensure minimum scale for readability (don't go below 60%)
         scale = Math.max(scale, 0.6);
         
         container.style.transform = `scale(${scale})`;
         
         console.log(`Proportional Scale: ${scale} (viewport: ${viewportWidth}x${viewportHeight}, padding: ${padding})`);
         
         const parent = container.parentElement;
         if (parent) {
           // CRITICAL: Override ALL parent styles that could interfere
           parent.style.removeProperty('minWidth');
           parent.style.removeProperty('minHeight');
           parent.style.minWidth = 'unset !important';
           parent.style.minHeight = 'unset !important';
           
           // Remove ALL flexbox classes and properties with !important
           parent.classList.remove('flex', 'items-center', 'justify-center', 'block');
           parent.style.setProperty('display', 'block', 'important');
           parent.style.setProperty('align-items', 'unset', 'important');
           parent.style.setProperty('justify-content', 'unset', 'important');
           
           // Set parent as positioning context with !important
           parent.style.setProperty('width', '100vw', 'important');
           parent.style.setProperty('height', '100vh', 'important');
           parent.style.setProperty('overflow', 'hidden', 'important');
           parent.style.setProperty('position', 'relative', 'important');
           parent.style.setProperty('background-color', '#F9FAFB', 'important');
           
           // Position container absolutely for precise centering with !important
           container.style.setProperty('position', 'absolute', 'important');
           container.style.setProperty('top', '50%', 'important');
           container.style.setProperty('left', '50%', 'important');
           container.style.setProperty('transform', `translate(-50%, -50%) scale(${scale})`, 'important');
           container.style.setProperty('transform-origin', 'center center', 'important');
           container.style.setProperty('margin', '0', 'important');
           
           console.log(`✅ Applied styles: parent.display=block, container.position=absolute, transform=translate(-50%, -50%) scale(${scale})`);
         }
         
         setIsZoomMode(false);
       }
    };

    // Initial layout
    detectLayout();
    
    // Force re-detection after a short delay to ensure styles are applied
    setTimeout(() => {
      console.log('🔄 Running delayed layout detection...');
      detectLayout();
    }, 100);
    
    // Listen for various layout triggers
    window.addEventListener('resize', detectLayout);
    
    // Visual Viewport changes (for zoom detection)
    const visualViewport = (window as any).visualViewport;
    if (visualViewport) {
      visualViewport.addEventListener('resize', detectLayout);
    }
    
    // Zoom detection for Ctrl/Cmd + Wheel
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        setTimeout(detectLayout, 100);
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    
    // Keyboard zoom detection + manual trigger
    const handleKeyDown = (e: KeyboardEvent) => {
      // Zoom detection
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '0')) {
        setTimeout(detectLayout, 100);
      }
      
      // Manual trigger for testing (press 'L' key)
      if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !e.metaKey) {
        console.log('🎯 Manual layout detection triggered by "L" key');
        detectLayout();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('resize', detectLayout);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      if (visualViewport) {
        visualViewport.removeEventListener('resize', detectLayout);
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
      className="w-full h-full flex items-center justify-center" 
      style={{ 
        background: '#F9FAFB', 
        fontFamily: 'Work Sans, Arial, Helvetica, sans-serif',
        minWidth: '1200px',
        minHeight: '600px',
        overflow: 'hidden'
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
            className="text-3xl font-bold text-center focus:outline-none rounded-lg p-2" 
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