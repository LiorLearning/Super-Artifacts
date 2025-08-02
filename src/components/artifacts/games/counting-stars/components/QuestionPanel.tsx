import React from 'react';

// Asset imports
import buttonStyleImage from '../counting-stars-assets/image/button-style-2.png';
import panelSurfaceImage from '../counting-stars-assets/image/panel-surface.png';
import shadowImage from '../counting-stars-assets/image/shadow.png';
import okActiveImage from '../counting-stars-assets/image/ok-active.png';

interface QuestionPanelProps {
  visible: boolean;
  onSelect: (n: number | null) => void; // Allow null for deselection
  selected: number | null;
  onOk: () => void;
  disabled?: boolean;
  attemptedWrongAnswers?: number[]; // New prop to track wrong answers
  showValidation?: boolean; // New prop to show validation colors
  isDemoMode?: boolean; // New prop to disable interactions during demo
}

const numbers = Array.from({ length: 10 }, (_, i) => i);

// Scale variable for the panel image
const PANEL_SCALE = 1.8; // scaled from 2

// Panel image positioning and layering variables
const PANEL_Z_INDEX = -5; // Z-index of the panel background image (negative = behind content, positive = in front)
const PANEL_POSITION_X = '50%'; // Horizontal position of panel image (50% = center, 0% = left, 100% = right)
const PANEL_POSITION_Y = '40%'; // Vertical position of panel image (50% = center, 0% = top, 100% = bottom)
const PANEL_ROTATION = 0; // Rotation of panel image in degrees (0 = no rotation)

// Panel shadow positioning variables
const PANEL_SHADOW_Z_INDEX = -10; // Z-index of the panel shadow (behind the panel)
const PANEL_SHADOW_OFFSET_X = '7.2px'; // scaled from 8px
const PANEL_SHADOW_OFFSET_Y = '207px'; // scaled from 230px
const PANEL_SHADOW_SCALE = 0.585; // scaled from 0.65

// Button styling variables
const BUTTON_SIZE = 58.5; // scaled from 65
const BUTTON_GAP = '22.5px'; // scaled from 25px
const ROW_GAP = '12px'; // scaled from 20px
const BUTTON_IMAGE_SCALE = 2.0; // increased from 1.62 to ensure button background coverage

// Shadow variables for depth effect
const SHADOW_OPACITY = 1; // Opacity of button shadows (0-1)
const SHADOW_SPREAD = 3.6; // scaled from 4
const SHADOW_OFFSET_Y = 2.7; // scaled from 3
const SHADOW_COLOR = '0, 0, 0'; // Shadow color (RGB values, no alpha)

// OK button styling variables
const OK_BUTTON_WIDTH = 126; // scaled from 140
const OK_BUTTON_HEIGHT = 63; // scaled from 70
const OK_BUTTON_BORDER_RADIUS = 31.5; // scaled from 35
const OK_BUTTON_SCALE = 0.9; // scaled from 1
const OK_BUTTON_IMAGE_SCALE = 3.0;

export default function QuestionPanel({ 
  visible, 
  onSelect, 
  selected, 
  onOk, 
  disabled,
  attemptedWrongAnswers = [],
  showValidation = false,
  isDemoMode = false
}: QuestionPanelProps) {
  
  // Calculate dynamic tabIndex offset based on what comes before Question Panel
  const getQuestionPanelTabOffset = () => {
    // Base: Skip(1) + CC(1/2) + Audio(2/3) + Stars(8) = 11 normally, 12 in demo mode
    const baseOffset = isDemoMode ? 12 : 11;
    
    if (typeof window === 'undefined') return baseOffset;
    const controls = (window as any).globalDropdownControls;
    if (!controls) return baseOffset;
    
    if (controls.isOpen('caption')) return baseOffset + 6; // Caption dropdown has 6 elements
    if (controls.isOpen('audio')) return baseOffset + 3; // Audio dropdown has 3 elements
    return baseOffset;
  };
  
  // Add state to track which button is being pushed
  const [pushedButton, setPushedButton] = React.useState<number | null>(null);
  const [pushedOkButton, setPushedOkButton] = React.useState(false);
  const [okButtonClicked, setOkButtonClicked] = React.useState(false);
  
  // Add error handling for image loading
  React.useEffect(() => {
    const img = new Image();
    img.onerror = () => console.error('Button image failed to load');
          img.src = buttonStyleImage.src;
  }, []);

  // Reset push states when panel becomes invisible to prevent stuck states
  React.useEffect(() => {
    if (!visible) {
      setPushedButton(null);
      setPushedOkButton(false);
      setOkButtonClicked(false); // Reset OK button click state when panel is hidden
    }
  }, [visible]);

  // Reset OK button click state when selection changes
  React.useEffect(() => {
    setOkButtonClicked(false);
  }, [selected]);

  // Protected OK button click handler to prevent multiple clicks
  const handleOkClick = React.useCallback(() => {
    if (okButtonClicked || disabled || selected === null) {
      return; // Prevent multiple clicks or clicks when disabled
    }
    
    setOkButtonClicked(true);
    onOk();
  }, [okButtonClicked, disabled, selected, onOk]);

  // Handle keyboard navigation for number buttons
  const handleNumberKeyDown = (e: React.KeyboardEvent, currentNumber: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const isDisabled = attemptedWrongAnswers.includes(currentNumber) || isDemoMode;
      if (!isDisabled) {
        onSelect(selected === currentNumber ? null : currentNumber);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      
      // Define navigation grid: 2 rows of 5 buttons each
      const currentIndex = numbers.indexOf(currentNumber);
      const currentRow = Math.floor(currentIndex / 5);
      const currentCol = currentIndex % 5;
      
      let nextIndex = currentIndex;
      
      switch (e.key) {
        case 'ArrowUp':
          if (currentRow > 0) {
            nextIndex = currentIndex - 5; // Move to same column in row above
          }
          break;
        case 'ArrowDown':
          if (currentRow < 1) {
            nextIndex = currentIndex + 5; // Move to same column in row below
          }
          break;
        case 'ArrowLeft':
          if (currentCol > 0) {
            nextIndex = currentIndex - 1; // Move to previous column in same row
          }
          break;
        case 'ArrowRight':
          if (currentCol < 4) {
            nextIndex = currentIndex + 1; // Move to next column in same row
          }
          break;
      }
      
      if (nextIndex !== currentIndex) {
        const nextButton = document.querySelector(`[data-number-button="${nextIndex}"]`) as HTMLElement;
        if (nextButton) {
          nextButton.focus();
        }
      }
    }
  };

  // Handle keyboard navigation for OK button
  const handleOkKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!(disabled || selected === null || okButtonClicked)) {
        handleOkClick();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      // Focus the last number button (9)
      const lastButton = document.querySelector('[data-number-button="9"]') as HTMLElement;
      if (lastButton) {
        lastButton.focus();
      }
    }
  };

  // Add CSS animation for OK button floating and glow when selected
  React.useEffect(() => {
    if (!document.getElementById('okButtonFloatGlowStyle')) {
      const style = document.createElement('style');
      style.id = 'okButtonFloatGlowStyle';
      style.textContent = `
        @keyframes okButtonFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        
        @keyframes okButtonGlow {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8)) drop-shadow(0 0 20px rgba(97, 0, 187, 0.6));
          }
          50% {
            filter: drop-shadow(0 0 15px rgba(117, 0, 185, 1.0)) drop-shadow(0 0 30px rgba(197, 60, 231, 0.8));
          }
        }
        
        /* Focus styles for keyboard navigation - option buttons */
        button[tabindex]:focus {
          outline: 3px solid #ffffff !important;
          outline-offset: 8px !important;
          border-radius: 16px !important;
        }
        
        button[tabindex]:focus-visible {
          outline: 3px solid #ffffff !important;
          outline-offset: 8px !important;
          border-radius: 16px !important;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);
  
  const getButtonStyle = (n: number) => {
    const isSelected = selected === n;
    const isWrongAnswer = attemptedWrongAnswers.includes(n);
    const isCorrectAnswer = n === 8 && isSelected && showValidation;
    const isIncorrectAnswer = isSelected && showValidation && n !== 8;
    const isDisabled = isWrongAnswer;
    const isPushed = pushedButton === n;

    // Base styles - use only the image background
    let filter = 'none';
    let transform = 'scale(1)';
    let opacity = 1;
    let cursor = 'pointer';
    let boxShadow = `0 ${SHADOW_OFFSET_Y}px ${SHADOW_SPREAD * 2}px rgba(${SHADOW_COLOR}, ${SHADOW_OPACITY})`;
    let border = '2px solid transparent';
    let backgroundColorBehind = 'transparent'; // Color that goes behind the image

    if (isDisabled) {
      // Disabled (wrong answer) - desaturate and darken the image
      filter = 'grayscale(1) brightness(0.5)';
      cursor = 'not-allowed';
      opacity = 0.5;
      border = '2px solid #666';
      boxShadow = `0 ${SHADOW_OFFSET_Y}px ${SHADOW_SPREAD}px rgba(${SHADOW_COLOR}, ${SHADOW_OPACITY * 0.5})`;
    } else if (isCorrectAnswer) {
      // Correct answer - green glow behind and around
      backgroundColorBehind = '#22c55e';
      boxShadow = `0 0 20px 6px rgba(34, 197, 94, 0.8), 0 ${SHADOW_OFFSET_Y}px ${SHADOW_SPREAD * 2}px rgba(${SHADOW_COLOR}, ${SHADOW_OPACITY})`;
      transform = 'scale(1.1)';
      border = '3px solid #fff';
      filter = 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))';
    } else if (isIncorrectAnswer) {
      // Incorrect answer - red glow behind and around
      backgroundColorBehind = '#ef4444';
      boxShadow = `0 0 20px 6px rgba(239, 68, 68, 0.8), 0 ${SHADOW_OFFSET_Y}px ${SHADOW_SPREAD * 2}px rgba(${SHADOW_COLOR}, ${SHADOW_OPACITY})`;
      transform = 'scale(1.1)';
      border = '3px solid #fff';
      filter = 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))';
    } else if (isSelected) {
      // Selected - purple/pink glow behind and around to match theme
      backgroundColorBehind = '#c084fc';
      boxShadow = `0 0 16px 4px rgba(117, 0, 185, 0.8), 0 ${SHADOW_OFFSET_Y}px ${SHADOW_SPREAD * 2}px rgba(${SHADOW_COLOR}, ${SHADOW_OPACITY})`;
      transform = 'scale(1.05)';
      border = '3px solid #fff';
      filter = 'drop-shadow(0 0 6px rgba(97, 0, 187, 0.7))';
    }

    // Apply push effect - scale down and reduce shadow when pushed
    if (isPushed) {
      const currentScale = transform.includes('scale(') ? parseFloat(transform.match(/scale\(([\d.]+)\)/)?.[1] || '1') : 1;
      const pushScale = currentScale * 0.95; // Scale down by 5% when pushed
      transform = transform.includes('scale(') 
        ? transform.replace(/scale\([\d.]+\)/, `scale(${pushScale})`)
        : `scale(${pushScale})`;
      
      // Reduce shadow when pushed to simulate depth
      boxShadow = boxShadow.replace(new RegExp(`${SHADOW_OFFSET_Y}px`, 'g'), `${Math.max(1, SHADOW_OFFSET_Y - 2)}px`);
    }

    return {
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,
      borderRadius: '50%',
      // Clean image-only background with color behind when needed, scaled to fill the circle
      background: backgroundColorBehind !== 'transparent' 
        ? `url(${buttonStyleImage.src}) center/${BUTTON_SIZE * BUTTON_IMAGE_SCALE}px ${BUTTON_SIZE * BUTTON_IMAGE_SCALE}px no-repeat, radial-gradient(circle, ${backgroundColorBehind} 0%, ${backgroundColorBehind} 70%, transparent 100%)`
        : `url(${buttonStyleImage.src}) center/${BUTTON_SIZE * BUTTON_IMAGE_SCALE}px ${BUTTON_SIZE * BUTTON_IMAGE_SCALE}px no-repeat`,
      border,
      color: 'white',
      fontSize: '1.8rem',
      fontWeight: 900,
      fontFamily: '"Comic Sans MS", "Fredoka One", "Nunito", "Quicksand", "Comfortaa", cursive, sans-serif',
      outline: 'none',
      cursor,
      transition: isPushed ? 'all 0.1s ease-out' : 'all 0.18s cubic-bezier(0.77,0,0.175,1)',
      userSelect: 'none' as const,
      textShadow: '0 2px 8px rgba(0,0,0,1), 0 0 4px rgba(0,0,0,0)',
      zIndex: 2, // Ensure number text stays in front of background image
      opacity,
      filter,
      transform,
      boxShadow,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative' as const,
    };
  };

  // Split numbers into two rows of 5 each
  const firstRow = numbers.slice(0, 5); // [0, 1, 2, 3, 4]
  const secondRow = numbers.slice(5, 10);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: '1%', // Move entire panel higher on screen
        zIndex: 16,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'transform 0.7s cubic-bezier(0.77,0,0.175,1)',
        transform: visible ? 'translateY(0)' : 'translateY(120%)',
        background: 'none',
      }}
    >
      <div
        style={{
          minWidth: 810, // scaled from 900
          maxWidth: 1080, // scaled from 1200
          width: '81vw', // scaled from 90vw
          height: 'auto',
          minHeight: 270, // scaled from 300
          padding: '2.7rem', // scaled from 3rem
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative' as const,
          overflow: 'visible',
        }}
      >
        {/* Background image that scales independently */}
        <div
          style={{
            position: 'absolute',
            top: '8%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${PANEL_SCALE}) rotate(${PANEL_ROTATION}deg)`,
            transformOrigin: 'center',
            width: '120%',
            height: '120%',
            backgroundImage: `url(${panelSurfaceImage.src})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: PANEL_Z_INDEX,
            pointerEvents: 'none',
          }}
        />
        
                 {/* Shadow image positioned behind the panel */}
         <div
           style={{
             position: 'absolute',
             top: `calc(8% + ${PANEL_SHADOW_OFFSET_Y})`,
             left: `calc(50% + ${PANEL_SHADOW_OFFSET_X})`,
             transform: `translate(-50%, -50%) scale(${PANEL_SHADOW_SCALE}) rotate(${PANEL_ROTATION}deg)`,
             transformOrigin: 'center',
             width: '120%',
             height: '120%',
             backgroundImage: `url(${shadowImage.src})`,
             backgroundSize: 'contain',
             backgroundPosition: 'center',
             backgroundRepeat: 'no-repeat',
             zIndex: PANEL_SHADOW_Z_INDEX,
             pointerEvents: 'none',
             opacity: 1, // Adjust as needed for shadow effect
           }}
         />
        
        {/* Main content container with number buttons and OK button */}
        <div 
          style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '30px', // scaled from 40px
            zIndex: 1,
          }}
        >
          {/* Number buttons container - two rows of 5 */}
          <div 
            style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: ROW_GAP,
              marginTop: '-10px', // Move the entire button group up
            }}
          >
            {/* First row: 0, 1, 2, 3, 4 */}
            <div 
              style={{ 
                display: 'flex',
                gap: BUTTON_GAP,
              }}
            >
              {firstRow.map((n) => {
                const isDisabled = attemptedWrongAnswers.includes(n) || isDemoMode;
                const isSelected = selected === n;
                
                // Create concise accessible aria-label
                let ariaLabel = `Answer ${n}`;
                if (isSelected) {
                  ariaLabel += '. Selected. Press Enter to deselect';
                } else if (isDisabled) {
                  ariaLabel += '. Incorrect answer';
                } else {
                  ariaLabel += '. Press Enter to select';
                }
                
                return (
                  <button
                    key={n}
                    data-number-button={n}
                    onClick={() => {
                      if (!isDisabled) {
                        // Toggle selection: if already selected, deselect; otherwise select
                        onSelect(selected === n ? null : n);
                      }
                    }}
                    onMouseDown={() => !isDisabled && setPushedButton(n)}
                    onMouseUp={() => setPushedButton(null)}
                    onMouseLeave={() => setPushedButton(null)}
                    onTouchStart={() => !isDisabled && setPushedButton(n)}
                    onTouchEnd={() => setPushedButton(null)}
                    onKeyDown={(e) => handleNumberKeyDown(e, n)}
                    style={getButtonStyle(n)}
                    tabIndex={visible && !isDemoMode ? n + getQuestionPanelTabOffset() : -1}
                    aria-label={ariaLabel}
                    disabled={isDisabled}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
            
            {/* Second row: 5, 6, 7, 8, 9 */}
            <div 
              style={{ 
                display: 'flex',
                gap: BUTTON_GAP,
              }}
            >
              {secondRow.map((n) => {
                const isDisabled = attemptedWrongAnswers.includes(n) || isDemoMode;
                const isSelected = selected === n;
                
                // Create concise accessible aria-label
                let ariaLabel = `Answer ${n}`;
                if (isSelected) {
                  ariaLabel += '. Selected. Press Enter to deselect';
                } else if (isDisabled) {
                  ariaLabel += '. Incorrect answer';
                } else {
                  ariaLabel += '. Press Enter to select';
                }
                
                return (
                  <button
                    key={n}
                    data-number-button={n}
                    onClick={() => {
                      if (!isDisabled) {
                        // Toggle selection: if already selected, deselect; otherwise select
                        onSelect(selected === n ? null : n);
                      }
                    }}
                    onMouseDown={() => !isDisabled && setPushedButton(n)}
                    onMouseUp={() => setPushedButton(null)}
                    onMouseLeave={() => setPushedButton(null)}
                    onTouchStart={() => !isDisabled && setPushedButton(n)}
                    onTouchEnd={() => setPushedButton(null)}
                    onKeyDown={(e) => handleNumberKeyDown(e, n)}
                    style={getButtonStyle(n)}
                    tabIndex={visible && !isDemoMode ? n + getQuestionPanelTabOffset() : -1}
                    aria-label={ariaLabel}
                    disabled={isDisabled}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* OK button positioned to the right and vertically centered */}
          <button
            onClick={isDemoMode ? () => {} : handleOkClick} // Ignore clicks during demo mode
            onMouseDown={() => !(disabled || selected === null || okButtonClicked) && setPushedOkButton(true)}
            onMouseUp={() => setPushedOkButton(false)}
            onMouseLeave={() => setPushedOkButton(false)}
            onTouchStart={() => !(disabled || selected === null || okButtonClicked) && setPushedOkButton(true)}
            onTouchEnd={() => setPushedOkButton(false)}
            onKeyDown={handleOkKeyDown}
            disabled={disabled || selected === null || okButtonClicked} // Don't disable during demo mode
            style={{
              width: OK_BUTTON_WIDTH * OK_BUTTON_SCALE,
              height: OK_BUTTON_HEIGHT * OK_BUTTON_SCALE,
              border: 'none',
              background: 'none',
              padding: 0,
              cursor: disabled || selected === null || okButtonClicked ? 'not-allowed' : isDemoMode ? 'default' : 'pointer', // Show default cursor during demo
              outline: 'none',
              transition: pushedOkButton ? 'all 0.1s ease-out' : 'all 0.18s cubic-bezier(0.77,0,0.175,1)',
              userSelect: 'none',
              zIndex: 1,
              transform: pushedOkButton ? 'scale(0.95)' : 'scale(1)',
              transformOrigin: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: disabled || selected === null || okButtonClicked ? 0.5 : 1, // Full opacity during demo if answer selected
              // Handle filter states - allow normal coloring during demo
              filter: disabled || selected === null || okButtonClicked ? 'grayscale(1)' : undefined, // Don't grayscale during demo
              // Add floating animation and glow when option is selected (including during demo)
              animation: selected !== null && !(disabled || selected === null || okButtonClicked) && !pushedOkButton
                ? 'okButtonFloat 2s ease-in-out infinite, okButtonGlow 2s ease-in-out infinite' 
                : 'none'
            }}
            tabIndex={visible && !isDemoMode ? getQuestionPanelTabOffset() + 10 : -1}
            aria-label={disabled || selected === null || okButtonClicked 
              ? 'Submit disabled. Select answer first' 
              : `Submit answer ${selected}. Press Enter to confirm`
            }
          >
            <img
              src={okActiveImage.src}
              alt="OK"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                transform: `scale(${OK_BUTTON_IMAGE_SCALE})`,
                transformOrigin: 'center',
                pointerEvents: 'none',
              }}
            />
          </button>
        </div>
      </div>
    </div>
  );
} 