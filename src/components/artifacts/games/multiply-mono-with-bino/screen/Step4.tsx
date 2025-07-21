import { useEffect, useState, useRef } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep, resetGame } from '../utils/helper';
import { TileType } from '../game-state';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { sounds } from '../utils/sound';
import CaptionDisplay from '../components/CaptionDisplay';

// Helper function to multiply two tiles
function multiplyTiles(factor1: TileType, factor2: TileType): TileType {
  // Extract signs and values
  const getSign = (tile: TileType) => tile.startsWith('+') ? 1 : -1;
  const getValue = (tile: TileType) => {
    if (tile.includes('x²')) return 'x²';
    if (tile.includes('x')) return 'x';
    return '1';
  };
  
  const sign1 = getSign(factor1);
  const sign2 = getSign(factor2);
  const value1 = getValue(factor1);
  const value2 = getValue(factor2);
  
  const resultSign = sign1 * sign2;
  let resultValue = '';
  
  // Multiply values
  if (value1 === 'x²' && value2 === 'x²') resultValue = 'x⁴';
  else if (value1 === 'x²' && value2 === 'x') resultValue = 'x³';
  else if (value1 === 'x' && value2 === 'x²') resultValue = 'x³';
  else if (value1 === 'x' && value2 === 'x') resultValue = 'x²';
  else if (value1 === 'x²' && value2 === '1') resultValue = 'x²';
  else if (value1 === '1' && value2 === 'x²') resultValue = 'x²';
  else if (value1 === 'x' && value2 === '1') resultValue = 'x';
  else if (value1 === '1' && value2 === 'x') resultValue = 'x';
  else if (value1 === '1' && value2 === '1') resultValue = '1';
  
  return (resultSign > 0 ? '+' : '-') + resultValue as TileType;
}

// Helper function to get tile colors - uniform completed state styling
const getTileColor = (tileType: TileType) => {
  // All tiles use the same green styling for completed state
  return 'bg-green-100 border-green-400 text-green-900';
};

export default function Step4({ sendAdminMessage, captionsEnabled  }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  const [isZoomMode, setIsZoomMode] = useState<boolean>(false); // Track zoom status

  // Ensure the whole page (html/body) shares the same grey background so white never shows when zoomed
  useEffect(() => {
    const previousHtmlBg = document.documentElement.style.background;
    const previousBodyBg = document.body.style.background;
    document.documentElement.style.background = '#F9FAFB';
    document.body.style.background = '#F9FAFB';
    return () => {
      document.documentElement.style.background = previousHtmlBg;
      document.body.style.background = previousBodyBg;
    };
  }, []);

  // Enhanced state for keyboard navigation - matching Step 2
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  
  // Grid line positioning variables
  const gridLineConfig = {
    horizontal: {
      x: '0rem',           // Left position
      y: '5rem',           // Top position
      width: 'calc(24rem)', // Width of horizontal line
      height: '0.3rem'     // Thickness of horizontal line
    },
    vertical: {
      x: '5.35rem',        // Left position
      y: '0rem',           // Top position
      width: '0.3rem',     // Thickness of vertical line
      height: 'calc(23rem)' // Height of vertical line - aligned with last factor cell
    }
  };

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
      const baseHeight = 650;
      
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

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Now let's tackle the final question.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
  }, []);
  
  // Pre-filled factors from previous steps
  const factor1Tiles = ['+x', '+x', '+x'] as TileType[];
  const factor2Tiles = ['+x', '+x', '-1'] as TileType[];
  
  // Pre-filled grid with correct answers
  const correctGrid = factor2Tiles.map((factor2, row) => 
    factor1Tiles.map((factor1, col) => multiplyTiles(factor2, factor1))
  );
  
  const [gridTiles, setGridTiles] = useState<(TileType | null)[][]>(correctGrid);

  const [step4Feedback, setStep4Feedback] = useState<null | 'correct' | 'incorrect' | 'showme'>(null);
  const [step4Attempts, setStep4Attempts] = useState(0);
  const [showMeUsed, setShowMeUsed] = useState(false);
  const [showSuccessPanel, setShowSuccessPanel] = useState(false);
  
  // Ref for Step 4 auto-scroll
  const step4Ref = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const options = [
    { id: 'A', label: 'A)', value: 'x² - 3x' },
    { id: 'B', label: 'B)', value: '6x² - 3x' },
    { id: 'C', label: 'C)', value: '-x + 3x' }
  ];

  // Auto-scroll to Step 4 when component loads
  useEffect(() => {
    if (step4Ref.current) {
      // Small delay to ensure the element is rendered
      setTimeout(() => {
        step4Ref.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }, 100);
    }
  }, []);

  // Initialize game state with correct grid
  useEffect(() => {
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        gridPlacements: correctGrid.flat().map((tile, index) => ({
          id: `grid-${Math.floor(index / 3)}-${index % 3}`,
          type: tile,
          position: { row: Math.floor(index / 3), col: index % 3 }
        }))
      }
    }));
  }, []);

  // Handle Escape key to clear selection
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
      e.preventDefault();
        if (selectedAnswer && !step4Feedback) {
          setSelectedAnswer(null);
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedAnswer, step4Feedback]);

  // Auto-focus feedback when it appears
  useEffect(() => {
    if (step4Feedback && feedbackRef.current) {
      feedbackRef.current.focus();
    }
  }, [step4Feedback]);

  const handleStep4Submit = (answerToSubmit?: string) => {
    const answerToCheck = answerToSubmit || selectedAnswer;
    if (!answerToCheck) return;
    
    // If an answer is provided directly, update the selected answer state
    if (answerToSubmit) {
      setSelectedAnswer(answerToSubmit);
    }
    
    if (answerToCheck === 'B') {
      sounds.correct();

      const message = "That's Correct! The product is 6x squared minus 3x.";
      const captionMessage = "That's Correct! The product is 6x² - 3x.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(captionMessage);

      setStep4Feedback('correct');
      setStep4Attempts(0);
    } else {
      sounds.wrong();
      setStep4Feedback('incorrect');
      setStep4Attempts(attempts => attempts + 1);
    }
  };

  const handleStep4ShowMe = () => {
    setShowMeUsed(true);
    setStep4Feedback('showme');
    setSelectedAnswer('B');
  };

  const handleStep4Complete = () => {
    const message = "Great job, you've successfully completed multiplication using the area model!";
    setShowCaption(true);
    sendAdminMessage('agent', message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);
    setShowSuccessPanel(true);
  };

  const handleFinalContinue = () => {
    // Reset the game to step 0 instead of going to next step
    resetGame(setGameStateRef);
  };

  const handleTryAgain = () => {
    setSelectedAnswer(null);
    setStep4Feedback(null);
  };

  return (
      <div 
        className="w-full h-full flex items-center justify-center overflow-hidden" 
        style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
        role="main"
        aria-label="Final Question: Multiplying Monomials and Binomials"
      >
        <div
          ref={containerRef}
          className="w-[1200px] h-[650px] flex flex-col items-center justify-center origin-center">
          <div className="w-full flex flex-col items-center justify-center px-4 py-12">
        
        {/* Header with consistent styling */}
        <div className="w-full flex flex-col items-center mb-6">
          <h1 
            className="text-3xl mb-4 text-center" 
                style={{ color: '#4338CA', fontWeight: 700 }}
                tabIndex={1}
                aria-label="Final Question"
              >
                Final Question
          </h1>
          <div 
            className="text-lg font-normal text-center" 
                style={{ color: '#374151' }}
                tabIndex={2}
                aria-label="What is the product of 3x times (2x minus 1)?"
              >
                What is the product of 3x × (2x - 1)?
          </div>
        </div>

            {/* Reference Grid - smaller, cleaner */}
            <div className="w-full flex justify-center items-center mb-8">
          <div 
                className="bg-white rounded-2xl p-8 shadow-lg" 
            style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
              >
            <div className="flex flex-col items-center">
                  <div className="text-sm font-semibold mb-3" style={{ color: '#4338CA' }}>
                    Completed Product Grid
                  </div>
                  <div 
                    className="grid grid-cols-4 gap-2 text-sm"
                    tabIndex={3}
                    aria-label="Product grid showing 3x times (2x minus 1)"
                  >
                    {/* Header row */}
                    <div></div>
                    <div className="text-center font-semibold text-blue-600">+x</div>
                    <div className="text-center font-semibold text-blue-600">+x</div>
                    <div className="text-center font-semibold text-blue-600">+x</div>
                    
                    {/* First factor row */}
                    <div className="text-center font-semibold text-blue-600">+x</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    
                    {/* Second factor row */}
                    <div className="text-center font-semibold text-blue-600">+x</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">+x²</div>
                    
                    {/* Third factor row */}
                    <div className="text-center font-semibold text-blue-600">-1</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">-x</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">-x</div>
                    <div className="border rounded px-2 py-1 bg-green-50 text-center">-x</div>
                  </div>
                </div>
            </div>
          </div>

          {/* Multiple Choice Options */}
          <div 
            className="flex flex-col gap-3 mb-6 w-full max-w-lg"
            >
            {options.map((option, index) => {
              const isSelected = selectedAnswer === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => {
                    sounds.click();
                      handleStep4Submit(option.id);
                    }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer bg-white shadow-lg transition-all duration-200 ${
                      isSelected
                      ? 'border-indigo-500 bg-indigo-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                  }`}
                  style={{ boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)' }}
                  role="radio"
                  aria-checked={isSelected}
                    aria-label={`Option ${option.id}: ${
                      option.id === 'A' ? 'x squared minus 3x' :
                      option.id === 'B' ? '6x squared minus 3x' :
                      'minus x plus 3x'
                    }`}
                    tabIndex={4 + index}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        sounds.click();
                        handleStep4Submit(option.id);
                      }
                    }}
                >
                  <div className="flex items-center gap-4">
                      <div className="text-xl font-semibold" style={{ color: '#4338CA', fontWeight: 600 }}>{option.label}</div>
                    <div className="text-xl font-semibold" style={{ color: '#6B7280' }}>{option.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
            
            {/* Live region for keyboard actions */}
            <div 
              className="sr-only" 
              aria-live="assertive" 
              aria-label="Action announcements"
            >
            </div>
          
          {/* Feedback */}
          {step4Feedback && (
            <div 
                ref={feedbackRef}
              className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
                ${step4Feedback === 'correct' || step4Feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
              role="alert"
              aria-live="assertive"
                tabIndex={0}
                aria-label={
                step4Feedback === 'correct' ? 'Correct answer' :
                  step4Feedback === 'showme' ? 'Correct answer shown' :
                  'Incorrect. Let\'s try again'
                }
            >
              {step4Feedback === 'correct' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                    <div className="text-lg font-semibold text-green-700" aria-hidden="true">Correct!</div>
                    <button 
                      onClick={() => {
                        sounds.click();
                        resetGame(setGameStateRef);
                      }}
                      className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 mt-3"
                      style={{ 
                        background: '#4F46E5', 
                        color: '#fff', 
                        boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                        fontWeight: 600 
                      }}
                      onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                      onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                      aria-label="Restart the game"
                    >
                      Restart
                    </button>
                </>
              )}
              {step4Feedback === 'showme' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                    <div className="text-lg font-semibold text-green-700" aria-hidden="true">The answer is B</div>
              <button 
                onClick={() => {
                  sounds.click();
                        resetGame(setGameStateRef);
                }} 
                      className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 mt-3"
                style={{ 
                  background: '#4F46E5', 
                  color: '#fff', 
                  boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                  fontWeight: 600 
                }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                      aria-label="Restart the game"
              >
                      Restart
              </button>
                  </>
                )}
                {step4Feedback === 'incorrect' && (
              <>
                    <AlertCircle className="text-red-500 w-8 h-8 mb-1" aria-hidden="true" />
                    <div className="text-lg font-semibold text-red-700" aria-hidden="true">Try Again</div>
                    <div className="flex gap-3 mt-3">
                <button 
                  onClick={() => {
                    sounds.click();
                          handleTryAgain();
                  }}
                        className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                  style={{ 
                    background: '#4F46E5', 
                    color: '#fff', 
                    boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                    fontWeight: 600 
                  }}
                  onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                  onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                        aria-label="Try again"
                >
                        Try Again
                </button>
                      {(step4Attempts >= 2 && !showMeUsed) && (
                  <button 
                    onClick={() => {
                      sounds.click();
                      handleStep4ShowMe();
                    }}
                          className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                          aria-label="Show me the answer"
                  >
                    Show Me
                  </button>
                )}
                    </div>
              </>
                )}
              </div>
            )}

            {/* Caption Display - zoom-aware positioning */}
            {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} isZoomMode={isZoomMode} />}
          </div>
        </div>

        {/* Focus styles - matching other steps exactly */}
        <style jsx>{`
          /* Base focus styles - thicker ring that follows element shape */
          h1[tabindex="1"]:focus-visible,
          div[tabindex="2"]:focus-visible,
          div[tabindex="3"]:focus-visible,
          div[tabindex="4"]:focus-visible,
          div[tabindex="5"]:focus-visible,
          div[tabindex="6"]:focus-visible,
          button[tabindex="7"]:focus-visible,
          button[tabindex="8"]:focus-visible {
            outline: none !important;
            box-shadow: 0 0 0 3px #fff, 0 0 0 6px #003366 !important;
            border: none !important;
          }
          
          /* Heading focus - matches heading border radius */
          h1[tabindex="1"]:focus-visible {
            border-radius: 8px !important;
          }
          
          /* Instructions text focus - matches text element shape */
          div[tabindex="2"]:focus-visible {
            border-radius: 8px !important;
          }

          /* Grid focus - matches grid border radius */
          div[tabindex="3"]:focus-visible {
            border-radius: 8px !important;
          }
          
          /* Option focus - matches option border radius */
          div[tabindex="4"]:focus-visible,
          div[tabindex="5"]:focus-visible,
          div[tabindex="6"]:focus-visible {
            border-radius: 16px !important;
          }
          
          /* Button focus - matches button border radius */
          button[tabindex="7"]:focus-visible,
          button[tabindex="8"]:focus-visible {
            border-radius: 16px !important;
          }
        `}</style>
        {/* Success Panel */}
        {showSuccessPanel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-green-600 rounded-2xl p-8 mx-4 max-w-md w-full shadow-2xl">
              <div className="flex flex-col items-center text-center">
                {/* Confetti Icon */}
                <div className="text-6xl mb-4" aria-hidden="true">🎉</div>
                
                {/* Congratulations Text */}
                <h2 className="text-2xl font-bold text-white mb-2">Congratulations!</h2>
                <p className="text-lg text-green-100 mb-6">
                  You've successfully completed the multiplication using the area model!
                </p>
                
                {/* Continue Button */}
                <button 
                  onClick={() => {
                    sounds.click();
                    handleFinalContinue();
                  }}
                  className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                  style={{ background: '#fff', color: '#059669', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseOut={e => (e.currentTarget.style.background = '#fff')}
                  tabIndex={8}
                  aria-label="Continue to restart the game"
                  autoFocus
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
  );
} 