import { useEffect, useState, useRef } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { resetGame } from '../utils/helper';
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

// Helper function to get tile colors (same as in DropZone component)
const getTileColor = (tileType: TileType) => {
  switch (tileType) {
    case '+x': return 'bg-yellow-400 border-yellow-600 text-yellow-900';
    case '-x': return 'bg-blue-500 border-blue-700 text-white';
    case '+x²': return 'bg-yellow-300 border-yellow-500 text-yellow-900';
    case '-x²': return 'bg-blue-600 border-blue-800 text-white';
    case '+1': return 'bg-yellow-200 border-yellow-400 text-yellow-900';
    case '-1': return 'bg-blue-400 border-blue-600 text-white';
    default: return 'bg-gray-400 border-gray-600 text-gray-900';
  }
};

export default function Step4({ sendAdminMessage, captionsEnabled  }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Simplified keyboard navigation state - matching Step1
  const [currentFocus, setCurrentFocus] = useState<number>(-1); // -1: no focus, 0-2: options, 3: submit button, 4: show me button
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null); // No default selection
  
  // Scaling state
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(750);
  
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
  const keyboardContainerRef = useRef<HTMLDivElement>(null);
  const scaleContainerRef = useRef<HTMLDivElement>(null);

  // Responsive scaling logic
  useEffect(() => {
    const baseWidth = width;
    const baseHeight = height;

    const scaleContent = () => {
      const container = scaleContainerRef.current;
      if (!container) return;

      const scaleX = window.innerWidth / baseWidth;
      const scaleY = window.innerHeight / baseHeight;
      const scale = Math.min(scaleX, scaleY);

      container.style.transform = `scale(${scale})`;
    };

    scaleContent();
    window.addEventListener("resize", scaleContent);
    return () => window.removeEventListener("resize", scaleContent);
  }, []);

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Now for the final question. Use Tab to navigate and Enter to select your answer.";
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
  const [showSuccessPanel, setShowSuccessPanel] = useState(false);
  
  // Ref for Step 4 auto-scroll
  const step4Ref = useRef<HTMLDivElement>(null);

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

  // Focus management
  useEffect(() => {
    if (keyboardContainerRef.current) {
      keyboardContainerRef.current.focus();
    }
  }, [currentFocus]);

  // Get total focusable elements count
  const getTotalFocusableElements = () => {
    // If success panel is shown, only 1 continue button
    if (showSuccessPanel) return 1;
    
    // 3 options + 1 submit button + 1 show me (if available) = 4 or 5 total
    const showMeAvailable = step4Feedback === 'incorrect' && step4Attempts >= 2;
    const completeAvailable = step4Feedback === 'correct' || step4Feedback === 'showme';
    
    if (completeAvailable) return 4; // 3 options + 1 complete button
    if (showMeAvailable) return 5; // 3 options + 1 submit + 1 show me
    return 4; // 3 options + 1 submit
  };

  // Helper function to get current focus type
  const getFocusType = (focusIndex: number) => {
    if (showSuccessPanel) return 'continue-button';
    if (focusIndex >= 0 && focusIndex <= 2) return 'options';
    if (focusIndex === 3) return 'action-button'; // submit or complete
    if (focusIndex === 4) return 'show-me-button';
    return 'unknown';
  };

  // Keyboard navigation handler - matching Step1 pattern
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const totalElements = getTotalFocusableElements();
    
    if (e.key === 'Tab') {
      // Allow Tab to move to other focusable elements outside this component
      // Only handle Tab navigation within this component if we're already focused on the last element
      if (currentFocus === totalElements - 1 && !e.shiftKey) {
        // If we're on the last element and pressing Tab (not Shift+Tab), let it move to next element
        setCurrentFocus(-1);
        return;
      }
      
      if (currentFocus === -1 && e.shiftKey) {
        // If we're not focused on anything and pressing Shift+Tab, let it move to previous element
        return;
      }
      
      e.preventDefault();
      if (currentFocus === -1) {
        // First tab press - start with first element
        setCurrentFocus(0);
      } else if (e.shiftKey) {
        // Shift+Tab: move backwards
        setCurrentFocus(prev => prev === 0 ? totalElements - 1 : prev - 1);
      } else {
        // Tab: move forwards
        setCurrentFocus(prev => (prev + 1) % totalElements);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const focusType = getFocusType(currentFocus);
      
      if (focusType === 'options') {
        // Enter on option: select it
        const selectedOption = options[currentFocus];
        setSelectedAnswer(selectedOption.id);
        // Move focus to submit button
        setCurrentFocus(3);
      } else if (focusType === 'action-button') {
        // Enter on action button
        if (step4Feedback === 'correct' || step4Feedback === 'showme') {
          handleStep4Complete();
        } else {
          handleStep4Submit();
        }
      } else if (focusType === 'show-me-button') {
        // Enter on show me button
        handleStep4ShowMe();
      } else if (focusType === 'continue-button') {
        // Enter on continue button
        handleFinalContinue();
      }
    } else if (e.key === 'Shift' && step4Feedback === 'incorrect' && step4Attempts >= 2) {
      // Show Me functionality
      e.preventDefault();
      handleStep4ShowMe();
    }
  };

  const handleStep4Submit = () => {
    if (!selectedAnswer) return;
    
    if (selectedAnswer === 'B') {
      sounds.correct();

      const message = "That's Correct! The product is 6x square minus 3x.";
      const captionMessage = "That's Correct! The product is 6x² - 3x.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(captionMessage);

      setStep4Feedback('correct');
      // Move focus to complete button
      setCurrentFocus(3);
    } else {
      sounds.wrong();
      setStep4Feedback('incorrect');
      setStep4Attempts(attempts => attempts + 1);
      // Keep focus on submit button
      setCurrentFocus(3);
    }
  };

  const handleStep4ShowMe = () => {
    setStep4Feedback('showme');
    setSelectedAnswer('B');
    // Move focus to complete button
    setCurrentFocus(3);
  };

  const handleStep4Complete = () => {
    const message = "Great job, you've successfully completed multiplication using the area model!";
    setShowCaption(true);
    sendAdminMessage('agent', message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);
    setShowSuccessPanel(true);
    setCurrentFocus(0); // Focus on continue button in success panel
  };

  const handleFinalContinue = () => {
    // Reset the game to step 0 instead of going to next step
    resetGame(setGameStateRef);
  };

  return (
      <div 
        className="w-full h-full flex items-center justify-center overflow-x-hidden" 
        style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
        role="main"
        aria-label="Step 4: Final question multiple choice"
      >
        <div
          ref={scaleContainerRef}
          style={{ width: width, height: height }}
          className="flex flex-col items-center justify-start origin-top">
          <div 
            ref={keyboardContainerRef}
            className="w-full flex flex-col items-center justify-center p-8 py-12" 
            style={{ outline: 'none' }}
            onKeyDown={handleKeyDown}
            tabIndex={0}>
        
        {/* Header with consistent styling */}
        <div className="w-full flex flex-col items-center mb-6">
          <h1 
            className="text-3xl mb-4 text-center" 
            style={{ color: '#6366F1', fontWeight: 700 }}
            role="heading"
            aria-level={1}
          >
            Multiplication Grid - Complete
          </h1>
          <div 
            className="text-lg font-normal text-center" 
            style={{ color: '#6B7280' }}
            role="note"
            aria-describedby="game-instructions"
          >
            Use Tab to navigate and Enter to select your answer
          </div>
          <div 
            id="game-instructions"
            className="text-sm text-gray-500 text-center mt-2"
            role="note"
            aria-live="polite"
          >
            Tab/Shift+Tab to navigate, Enter to select answer, Shift for Show Me
          </div>
        </div>

        {/* Centered Grid Layout */}
        <div className="relative w-full flex justify-center">
          <div 
            className="bg-white rounded-2xl p-12 px-14 shadow-lg" 
            style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
            role="region"
            aria-labelledby="grid-title"
            aria-describedby="grid-description"
          >
            <div 
              id="grid-title" 
              className="sr-only"
            >
              Completed Multiplication Grid
            </div>
            <div 
              id="grid-description" 
              className="sr-only"
            >
              A 4 by 4 grid showing the complete multiplication of 3x times (2x - 1). All cells are filled with the correct products.
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-start relative">
                {/* Grid Layout - 4x4 for 3x3 factors + product */}
                <div className="relative">
                  {/* Factor 1 Label - above the top row */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: '-2.5rem',
                      width: 'calc(15rem + 3rem)',
                      textAlign: 'center',
                      zIndex: 3,
                      color: '#6366F1',
                      fontWeight: 600,
                    }}
                    className="text-lg font-semibold"
                    role="text"
                    aria-label="Factor 1 label"
                  >
                    Factor 1
                  </div>
                  
                  {/* Factor 2 Label - to the left of the left column */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-6rem',
                      top: '13.5rem',
                      width: '8rem',
                      textAlign: 'center',
                      transform: 'rotate(-90deg)',
                      transformOrigin: 'center',
                      zIndex: 3,
                      color: '#6366F1',
                      fontWeight: 600,
                    }}
                    className="text-lg font-semibold"
                    role="text"
                    aria-label="Factor 2 label"
                  >
                    Factor 2
                  </div>
                  
                  {/* Product Label - below the grid */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: 'calc(22rem + 1.8rem)',
                      width: 'calc(15rem + 3rem)',
                      textAlign: 'center',
                      zIndex: 3,
                      color: '#6366F1',
                      fontWeight: 600,
                    }}
                    className="text-lg font-semibold"
                    role="text"
                    aria-label="Product label"
                  >
                    Product
                  </div>
                  
                  {/* Factor 1 background highlight */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: '-0.5rem',
                      width: 'calc(15rem + 3rem)',
                      height: '6rem',
                      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                      borderRadius: '0.75rem',
                      opacity: 0.3,
                      zIndex: 0,
                    }}
                    aria-hidden="true"
                  />
                  {/* Factor 2 background highlight */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-0.5rem',
                      top: '5.5rem',
                      width: '6rem',
                      height: 'calc(15rem + 2rem)',
                      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                      borderRadius: '0.75rem',
                      opacity: 0.3,
                      zIndex: 0,
                    }}
                    aria-hidden="true"
                  />
                  {/* Product grid background highlight */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: '5.5rem',
                      width: 'calc(17rem + 1rem)',
                      height: 'calc(17rem + 1rem)',
                      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                      borderRadius: '0.75rem',
                      opacity: 0.4,
                      zIndex: 0,
                    }}
                    aria-hidden="true"
                  />
                  {/* Horizontal separator line */}
                  <div
                    style={{
                      position: 'absolute',
                      left: gridLineConfig.horizontal.x,
                      top: gridLineConfig.horizontal.y,
                      width: gridLineConfig.horizontal.width,
                      height: gridLineConfig.horizontal.height,
                      background: '#6366F1',
                      borderRadius: '0.3rem',
                      zIndex: 1,
                    }}
                    aria-hidden="true"
                  />
                  {/* Vertical separator line */}
                  <div
                    style={{
                      position: 'absolute',
                      left: gridLineConfig.vertical.x,
                      top: gridLineConfig.vertical.y,
                      width: gridLineConfig.vertical.width,
                      height: gridLineConfig.vertical.height,
                      background: '#6366F1',
                      borderRadius: '0.3rem',
                      zIndex: 1,
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className="grid bg-transparent"
                    style={{
                      gridTemplateColumns: 'repeat(4, 5rem)',
                      gridTemplateRows: 'repeat(4, 5rem)',
                      gap: '1rem',
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 2,
                    }}
                    role="grid"
                    aria-label="Completed multiplication grid"
                  >
                    {/* Top-left empty cell */}
                    <div 
                      role="gridcell" 
                      aria-label="Empty corner cell"
                      aria-hidden="true"
                    />
                    {/* Top row: Factor 1 - pre-filled and disabled */}
                    {[0,1,2].map(index => (
                      <div
                        key={index}
                        className="border-2 border-gray-300 rounded-lg shadow-sm bg-gray-100 opacity-60 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                        role="gridcell"
                        aria-label={`Factor 1 position ${index + 1} of 3. Contains ${factor1Tiles[index]}`}
                        aria-disabled="true"
                      >
                        {factor1Tiles[index]}
                      </div>
                    ))}
                    {/* Next 3 rows: Factor 2 + 3x3 grid */}
                    {[0,1,2].map(rowIdx => (
                      <>
                        {/* Factor 2 - pre-filled and disabled */}
                        <div
                          key={`factor2-${rowIdx}`}
                          className="border-2 border-gray-300 rounded-lg shadow-sm bg-gray-100 opacity-60 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                          role="gridcell"
                          aria-label={`Factor 2 position ${rowIdx + 1} of 3. Contains ${factor2Tiles[rowIdx]}`}
                          aria-disabled="true"
                        >
                          {factor2Tiles[rowIdx]}
                        </div>
                        {/* Product grid cells - static tiles with correct answers */}
                        {[0,1,2].map(colIdx => (
                          <div
                            key={`grid-${rowIdx}-${colIdx}`}
                            className={`border-2 rounded-lg shadow-sm min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center ${getTileColor(gridTiles[rowIdx][colIdx] || '+1')}`}
                            role="gridcell"
                            aria-label={`Product cell row ${rowIdx + 1}, column ${colIdx + 1}. Contains ${gridTiles[rowIdx][colIdx]}`}
                          >
                            {gridTiles[rowIdx][colIdx]}
                          </div>
                        ))}
                      </>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Step 4: Final Question */}
        <div ref={step4Ref} className="flex flex-col items-center w-full mt-12">
          {/* Step 4 Header */}
          <div className="mb-4 w-full flex flex-col items-center">
            <h2 
              className="text-xl sm:text-2xl md:text-3xl mb-3 text-center" 
              style={{ color: '#6366F1', fontWeight: 700 }}
              role="heading"
              aria-level={2}
            >
              Step 4: Final Question
            </h2>
            <div 
              className="text-lg font-semibold text-center" 
              style={{ color: '#6B7280' }}
              role="note"
            >
              What is the product of 3x × (2x - 1)?
            </div>
          </div>

          {/* Multiple Choice Options */}
          <div 
            className="flex flex-col gap-3 mb-6 w-full max-w-lg"
            role="radiogroup"
            aria-labelledby="question-text"
            aria-describedby="options-help"
          >
            <div id="question-text" className="sr-only">
              What is the product of 3x × (2x - 1)?
            </div>
            <div id="options-help" className="sr-only">
              Use Tab to navigate options, Enter to select
            </div>
            {options.map((option, index) => {
              const isFocused = currentFocus === index;
              const isSelected = selectedAnswer === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => {
                    sounds.click();
                    setSelectedAnswer(option.id);
                    setCurrentFocus(3); // Move to submit button
                  }}
                  className={`p-4 rounded-2xl border-2 cursor-pointer  bg-white shadow-lg ${
                    isFocused
                      ? 'border-pink-400 border-[4px] bg-pink-50' 
                      : isSelected
                      ? 'border-indigo-500 bg-indigo-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                  }`}
                  style={{ boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)' }}
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`Option ${option.label} ${option.value}${isFocused ? '. Currently focused' : ''}${isSelected ? '. Selected' : ''}`}
                  tabIndex={isFocused ? 0 : -1}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-xl font-semibold" style={{ color: '#6366F1', fontWeight: 600 }}>{option.label}</div>
                    <div className="text-xl font-semibold" style={{ color: '#6B7280' }}>{option.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Feedback */}
          {step4Feedback && (
            <div 
              className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
                ${step4Feedback === 'correct' || step4Feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
              role="alert"
              aria-live="assertive"
              aria-label={`Feedback: ${
                step4Feedback === 'correct' ? 'Correct answer' :
                step4Feedback === 'showme' ? 'The correct answer is shown' :
                'Incorrect answer'
              }`}
            >
              {step4Feedback === 'correct' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                  <div className="text-lg font-semibold text-green-700">Correct!</div>
                </>
              )}
              {step4Feedback === 'incorrect' && (
                <>
                  <AlertCircle className="text-red-500 w-8 h-8 mb-1" aria-hidden="true" />
                  <div className="text-lg font-semibold text-red-700">Incorrect</div>
                </>
              )}
              {step4Feedback === 'showme' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                  <div className="text-lg font-semibold text-green-700">The product is 6x² - 3x.</div>
                </>
              )}
            </div>
          )}

          {/* Hidden helper text for screen readers */}
          <div id="current-focus-help" className="sr-only" aria-live="polite">
            {getFocusType(currentFocus) === 'options' && `Currently focused on option ${currentFocus + 1} of ${options.length}. Press Enter to select.`}
            {getFocusType(currentFocus) === 'action-button' && step4Feedback === 'correct' && `Currently on Complete Exercise button. Press Enter to finish.`}
            {getFocusType(currentFocus) === 'action-button' && step4Feedback === 'showme' && `Currently on Complete Exercise button. Press Enter to finish.`}
            {getFocusType(currentFocus) === 'action-button' && !step4Feedback && `Currently on Submit Answer button. Press Enter to submit.`}
            {getFocusType(currentFocus) === 'action-button' && step4Feedback === 'incorrect' && `Currently on Submit Answer button. Press Enter to try again.`}
            {getFocusType(currentFocus) === 'show-me-button' && `Currently on Show Me button. Press Enter to see the correct answer.`}
            {getFocusType(currentFocus) === 'continue-button' && `Currently on Continue button. Press Enter to restart the game.`}
          </div>

          {/* Controls */}
          <div className="flex gap-4" role="group" aria-label="Action buttons">
            {step4Feedback === 'correct' || step4Feedback === 'showme' ? (
              <button 
                onClick={() => {
                  sounds.click();
                  handleStep4Complete();
                }} 
                className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95  focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  currentFocus === 3 ? 'border-4 border-pink-400' : ''
                }`}
                style={{ 
                  background: '#4F46E5', 
                  color: '#fff', 
                  boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                  fontWeight: 600 
                }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                tabIndex={currentFocus === 3 ? 0 : -1}
                aria-label="Complete exercise. Press Enter as shortcut"
              >
                Complete Exercise
              </button>
            ) : (
              <>
                <button 
                  onClick={() => {
                    sounds.click();
                    handleStep4Submit();
                  }}
                  className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95  focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                    currentFocus === 3 ? 'border-4 border-pink-400' : ''
                  }`}
                  style={{ 
                    background: '#4F46E5', 
                    color: '#fff', 
                    boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                    fontWeight: 600 
                  }}
                  onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                  onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                  disabled={!selectedAnswer}
                  tabIndex={currentFocus === 3 ? 0 : -1}
                  aria-label="Submit selected answer. Press Enter as shortcut"
                >
                  Submit Answer
                </button>
                {step4Attempts >= 2 && step4Feedback === 'incorrect' && (
                  <button 
                    onClick={() => {
                      sounds.click();
                      handleStep4ShowMe();
                    }}
                    className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95  focus:outline-none focus:ring-2 focus:ring-yellow-300 ${
                      currentFocus === 4 ? 'border-4 border-pink-400' : ''
                    }`}
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    tabIndex={currentFocus === 4 ? 0 : -1}
                    aria-label="Show me the correct answer. Press Shift key as shortcut"
                  >
                    Show Me
                  </button>
                )}
              </>
            )}
          </div>
        </div>



          </div>
        </div>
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
                  className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95  focus:outline-none focus:ring-2 focus:ring-white ${
                    currentFocus === 0 ? 'border-4 border-pink-400' : ''
                  }`}
                  style={{ background: '#fff', color: '#059669', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseOut={e => (e.currentTarget.style.background = '#fff')}
                  tabIndex={currentFocus === 0 ? 0 : -1}
                  aria-label="Continue to restart the game. Press Enter as shortcut"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

                    {/* Caption Display */}
                    {showCaption && <CaptionDisplay message={captionMessage} />}

      </div>
  );
} 