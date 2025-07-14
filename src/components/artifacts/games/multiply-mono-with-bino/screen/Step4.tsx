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



export default function Step4({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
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

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Great, now for the final step, what is the product of 3x and (2x minus 1)? Feel free to use the grid to answer!";
      const captionMessage = "Great, now for the final step, what is the product of 3x and (2x - 1)? Feel free to use the grid to answer!";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(captionMessage);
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

  const [step4Answer, setStep4Answer] = useState('');
  const [step4Feedback, setStep4Feedback] = useState<null | 'correct' | 'incorrect' | 'showme'>(null);
  const [step4Attempts, setStep4Attempts] = useState(0);
  const [showSuccessPanel, setShowSuccessPanel] = useState(false);
  
  // Ref for Step 4 auto-scroll
  const step4Ref = useRef<HTMLDivElement>(null);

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



  const handleStep4Submit = () => {
    if (step4Answer === 'B') {
      sounds.correct();

      const message = "That's Correct! The product is 6x square minus 3x.";
      const captionMessage = "That's Correct! The product is 6x² - 3x.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(captionMessage);

      setStep4Feedback('correct');
    } else {
      sounds.wrong();
      setStep4Feedback('incorrect');
      setStep4Attempts(attempts => attempts + 1);
    }
  };

  const handleStep4ShowMe = () => {
    setStep4Feedback('showme');
    setStep4Answer('B');
  };

  const handleStep4Complete = () => {
    setShowSuccessPanel(true);
  };

  const handleFinalContinue = () => {
    // Reset the game to step 0 instead of going to next step
    resetGame(setGameStateRef);
  };

  return (
      <div className="min-h-full w-full flex flex-col items-center justify-center p-8" style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
        {/* Header with consistent styling */}
        <div className="w-full flex flex-col items-center mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl mb-4 text-center" style={{ color: '#6366F1', fontWeight: 700 }}>
            Multiplication Grid - Complete
          </h1>
          <div className="text-base sm:text-lg font-normal text-center" style={{ color: '#6B7280' }}>
            The grid shows the complete multiplication. Use it to answer the final question.
          </div>
        </div>

        {/* Centered Grid Layout */}
        <div className="relative w-full flex justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg" style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}>
            <div className="flex flex-col items-center">
              <div className="flex items-start relative">
                {/* Grid Layout - 4x4 for 3x3 factors + product */}
                <div className="relative">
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
                  >
                    {/* Top-left empty cell */}
                    <div />
                    {/* Top row: Factor 1 - pre-filled and disabled */}
                    {[0,1,2].map(index => (
                      <div
                        key={index}
                        className="border-2 border-gray-300 rounded-lg shadow-sm bg-gray-100 opacity-60 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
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
                        >
                          {factor2Tiles[rowIdx]}
                        </div>
                        {/* Product grid cells - static tiles with correct answers */}
                        {[0,1,2].map(colIdx => (
                          <div
                            key={`grid-${rowIdx}-${colIdx}`}
                            className={`border-2 rounded-lg shadow-sm min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center ${getTileColor(gridTiles[rowIdx][colIdx] || '+1')}`}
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
            <h2 className="text-xl sm:text-2xl md:text-3xl mb-3 text-center" style={{ color: '#6366F1', fontWeight: 700 }}>Step 4: Final Question</h2>
            <div className="text-lg font-semibold text-center" style={{ color: '#6B7280' }}>
              What is the product of 3x × (2x - 1)?
            </div>
          </div>

          {/* Multiple Choice Options */}
          <div className="flex flex-col gap-3 mb-6 w-full max-w-lg">
            {[
              { id: 'A', label: 'A)', value: 'x² - 3x' },
              { id: 'B', label: 'B)', value: '6x² - 3x' },
              { id: 'C', label: 'C)', value: '-x + 3x' }
            ].map((option) => (
              <div
                key={option.id}
                onClick={() => {
                  sounds.click();
                  setStep4Answer(option.id);
                }}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 bg-white shadow-lg ${
                  step4Answer === option.id 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                }`}
                style={{ boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)' }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-xl font-semibold" style={{ color: '#6366F1', fontWeight: 600 }}>{option.label}</div>
                  <div className="text-xl font-semibold" style={{ color: '#6B7280' }}>{option.value}</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Feedback */}
          {step4Feedback && (
            <div className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
              ${step4Feedback === 'correct' || step4Feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
            >
              {step4Feedback === 'correct' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-green-700">Correct!</div>
                </>
              )}
              {step4Feedback === 'incorrect' && (
                <>
                  <AlertCircle className="text-red-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-red-700">Incorrect</div>
                </>
              )}
              {step4Feedback === 'showme' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-green-700">The product is 6x² - 3x.</div>
                </>
              )}
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-4">

            {step4Feedback === 'correct' || step4Feedback === 'showme' ? (
              <button 
                onClick={() => {
                  sounds.click();
                  const message = "Great job, you've successfully completed multiplication using the area model!";
                  setShowCaption(true);
                  sendAdminMessage('agent', message, () => {
                    setShowCaption(false);
                  });
                  setCaptionMessage(message);
                  handleStep4Complete();
                }} 
                className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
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
                  className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                  onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                  disabled={!step4Answer}
                >
                  Submit Answer
                </button>
                {step4Attempts >= 2 && step4Feedback === 'incorrect' && (
                  <button 
                    onClick={() => {
                      sounds.click();
                      handleStep4ShowMe();
                    }}
                    className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    style={{ background: '#F59E0B', color: '#fff', boxShadow: '0 4px 24px 0 rgba(245,158,11,0.10)', fontWeight: 600 }}
                    onMouseOver={e => (e.currentTarget.style.background = '#D97706')}
                    onMouseOut={e => (e.currentTarget.style.background = '#F59E0B')}
                  >
                    Show Me
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Success Panel */}
        {showSuccessPanel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-green-600 rounded-2xl p-8 mx-4 max-w-md w-full shadow-2xl">
              <div className="flex flex-col items-center text-center">
                {/* Confetti Icon */}
                <div className="text-6xl mb-4">🎉</div>
                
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
                  className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                  style={{ background: '#fff', color: '#059669', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseOut={e => (e.currentTarget.style.background = '#fff')}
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