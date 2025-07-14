import { useEffect, useRef, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep, nextStep } from '../utils/helper';
import DraggableTile from '../components/DraggableTile';
import DropZone from '../components/DropZone';
import { TileType } from '../game-state';
import { isValidFactor1 } from '../utils/tileUtils';
import { useDrop } from 'react-dnd';
import { Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { sounds } from '../utils/sound';
import CaptionDisplay from '../components/CaptionDisplay';

// TrashCan component for discarding tiles
function TrashCan({ onDrop }: { onDrop: (tileType: TileType, tileId: string) => void }) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'tile',
    drop: (item: any) => {
      onDrop(item.tileType, item.id);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
      canDrop: !!monitor.canDrop(),
    }),
  }));
  return (
    <div
      ref={drop as any}
      className={`w-[97%] h-16 mt-6 flex items-center justify-center rounded-2xl shadow-lg transition-all duration-200 ease-in-out ${
        isOver ? 'bg-red-500' : 'bg-gray-200'
      }`}
      style={{ cursor: 'pointer', boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgb(229, 231, 235, 0.4)` }}
    >
      <Trash2 className={`w-8 h-8 ${isOver ? 'text-white' : 'text-gray-700'}`} />
    </div>
  );
}

export default function Step1({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [factor1Tiles, setFactor1Tiles] = useState<{type: TileType, position: number}[]>([]);
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Keyboard navigation state
  const [currentFocus, setCurrentFocus] = useState<'top-row' | 'tile-bank' | 'feedback'>('top-row');
  const [topRowIndex, setTopRowIndex] = useState<number>(0);
  const [tileBankIndex, setTileBankIndex] = useState<number>(0);
  const [selectedTopRowSlot, setSelectedTopRowSlot] = useState<number>(0);
  
  // Grid line positioning variables
  const gridLineConfig = {
    horizontal: {
      x: '0rem',           // Left position
      y: '5rem',           // Top position
      width: 'calc(24rem)', // Width of horizontal line
      height: '0.3rem'     // Thickness of horizontal line
    },
    vertical: {
      x: '5.35rem',         // Left position
      y: '0rem',           // Top position
      width: '0.3rem',     // Thickness of vertical line
      height: 'calc(23rem)' // Height of vertical line - aligned with last factor cell
    }
  };
  
  // For this step, we only care about factor1Tiles (top row) - now 3 tiles
  const availableTiles = [
    { id: 'pos-x', type: '+x' as TileType },
    { id: 'neg-x', type: '-x' as TileType },
    { id: 'pos-x2', type: '+x²' as TileType },
    { id: 'neg-x2', type: '-x²' as TileType },
    { id: 'pos-1', type: '+1' as TileType },
    { id: 'neg-1', type: '-1' as TileType }
  ];

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect' | 'sign-error' | 'showme'>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [showMeUsed, setShowMeUsed] = useState(false);

  // Correct answer for this step (customize as needed)
  const correctTiles: TileType[] = ['+x', '+x', '+x'];

  const hasGameStartedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTryAgain = () => {
    // Clear all tiles and return focus to top row
    setFactor1Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor1Tiles: []
      }
    }));
    setFeedback(null);
    setCurrentFocus('top-row');
    setTopRowIndex(0);
  };

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Global Shift key for Show Me (works in any focus state)
    if (e.key === 'Shift' && (feedback === 'incorrect' || feedback === 'sign-error') && incorrectAttempts >= 2 && !showMeUsed) {
      e.preventDefault();
      handleShowMe();
      return;
    }

    if (currentFocus === 'top-row') {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTopRowIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTopRowIndex(prev => Math.min(2, prev + 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        // Check if current slot has a tile
        const currentTile = factor1Tiles.find(t => t.position === topRowIndex);
        if (currentTile) {
          // Remove the tile
          handleRemoveTile(topRowIndex);
        }
        // Switch to tile bank
        setSelectedTopRowSlot(topRowIndex);
        setCurrentFocus('tile-bank');
        setTileBankIndex(0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (feedback === 'correct' || feedback === 'showme') {
          handleProceed();
        } else if (factor1Tiles.length === 3) {
          handleCheck();
        }
      }
    } else if (currentFocus === 'tile-bank') {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTileBankIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTileBankIndex(prev => Math.min(availableTiles.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setTileBankIndex(prev => Math.max(0, prev - 2));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setTileBankIndex(prev => Math.min(availableTiles.length - 1, prev + 2));
      } else if (e.key === ' ') {
        e.preventDefault();
        // Select tile and place it
        const selectedTile = availableTiles[tileBankIndex];
        handleKeyboardTilePlacement(selectedTile.type, selectedTopRowSlot);
        setCurrentFocus('top-row');
        setTopRowIndex(selectedTopRowSlot);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Return to top row without selecting
        setCurrentFocus('top-row');
        setTopRowIndex(selectedTopRowSlot);
      }
    } else if (currentFocus === 'feedback') {
      if (e.key === 'Enter') {
        e.preventDefault();
        // Handle Try Again
        handleTryAgain();
      }
    }
  };

  const handleKeyboardTilePlacement = (tileType: TileType, position: number) => {
    sounds.drop();
    
    setFactor1Tiles(prevTiles => {
      // Remove any existing tile at this position
      const filteredTiles = prevTiles.filter(t => t.position !== position);
      // Add new tile
      const newTiles = [...filteredTiles, { type: tileType, position }];
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor1Tiles: newTiles.sort((a, b) => a.position - b.position).map(t => t.type)
        }
      }));
      
      return newTiles;
    });
  };

  const handleRemoveTile = (position: number) => {
    sounds.drop();
    
    setFactor1Tiles(prevTiles => {
      const newTiles = prevTiles.filter(t => t.position !== position);
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor1Tiles: newTiles.sort((a, b) => a.position - b.position).map(t => t.type)
        }
      }));
      
      return newTiles;
    });
  };

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Let's start by creating Factor 1. Drag tiles to make 3x in the top row.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
  }, []);

  // Focus management
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, [currentFocus, topRowIndex, tileBankIndex]);

  const handleDrop = (tileType: TileType, tileId: string) => {
    // Play drop sound
    sounds.drop();
    
    setFactor1Tiles(prevTiles => {
      if (prevTiles.length < 3) {
        const newTile = {type: tileType, position: prevTiles.length};
        const newFactor1Tiles = [...prevTiles, newTile];
        setGameStateRef(prevState => ({
          ...prevState,
          state1: {
            ...prevState.state1,
            factor1Tiles: newFactor1Tiles.map(t => t.type)
          }
        }));
        return newFactor1Tiles;
      }
      return prevTiles;
    });
  };

  const handleReset = () => {
    setFactor1Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor1Tiles: []
      }
    }));
  };

  const handleCheck = () => {
    if (factor1Tiles.length === 3) {
      // Show sign error only if all three tiles are '-x' (i.e., -3x)
      const isThreeNegX = factor1Tiles.every(t => t.type === '-x') && factor1Tiles.length === 3;
      if (isThreeNegX) {
        sounds.wrong();
        setFeedback('sign-error');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch to feedback focus to handle Try Again / Show Me
        setCurrentFocus('feedback');
        return;
      }
      // Accept any order of three '+x' tiles as correct
      const isThreeX = factor1Tiles.every(t => t.type === '+x') && factor1Tiles.length === 3;
      if (isThreeX) {
        sounds.correct();
        setFeedback('correct');
        setIncorrectAttempts(0);
        return;
      } else {
        sounds.wrong();
        setFeedback('incorrect');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch to feedback focus to handle Try Again / Show Me
        setCurrentFocus('feedback');
        return;
      }
    } else {
      sounds.wrong();
      setFeedback('incorrect');
      setIncorrectAttempts(attempts => attempts + 1);
      // Switch to feedback focus to handle Try Again / Show Me
      setCurrentFocus('feedback');
    }
  };

  const handleProceed = () => {
    setFeedback(null);
    setIncorrectAttempts(0);
    setShowMeUsed(false);
    goToStep('first', setGameStateRef, 2);
  };

  const handleShowMe = () => {
    setShowMeUsed(true);
    setFeedback('showme');
    setFactor1Tiles(correctTiles.map((type, i) => ({type, position: i})));
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor1Tiles: correctTiles
      }
    }));
    // Set focus to top-row so Enter key can proceed
    setCurrentFocus('top-row');
    setTopRowIndex(0);
  };

  // Add a handler to remove a tile from factor1Tiles when dropped on trash
  const handleTrashDrop = (tileType: TileType, tileId: string) => {
    // Play drop sound for trash drop
    sounds.drop();
    
    // Extract position from tileId if it's from a placed tile
    const positionMatch = tileId.match(/placed_(.+)_pos_(\d+)/);
    if (positionMatch) {
      const position = parseInt(positionMatch[2]);
      setFactor1Tiles(prev => {
        const filtered = prev.filter(t => t.position !== position);
        // Reassign positions to maintain 0, 1, 2 order
        return filtered.map((tile, index) => ({...tile, position: index}));
      });
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor1Tiles: prevState.state1.factor1Tiles.filter((t: TileType, i: number) => i !== position)
        }
      }));
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div 
        ref={containerRef}
        className="min-h-full w-full flex flex-col items-center justify-center px-4 py-12" 
        style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif', outline: 'none' }}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        {/* Header with Step 0 styling */}
        <div className="w-full flex flex-col items-center mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl mb-4 text-center" style={{ color: '#6366F1', fontWeight: 700 }}>
            Create Factor 1: 3x
          </h1>
          <div className="text-base sm:text-lg font-normal text-center" style={{ color: '#6B7280' }}>
            Drag the correct tiles to fill in Factor 1 (the top row).
          </div>
          <div className="text-sm text-gray-500 text-center mt-2">
            Use arrow keys to navigate, spacebar to select/replace tiles, Enter to submit/try again, Shift for Show Me
          </div>
        </div>

        {/* Centered Grid Layout */}
        <div className="relative w-full flex justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg" style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}>
            <div className="flex flex-col items-center">
              <div className="flex items-start relative">
                {/* Grid Layout - 4x4 for 3x3 factors + product */}
                <div className="relative">
                  {/* Factor 1 background highlight - for 3 cells (now active) */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: '-0.5rem',
                      width: 'calc(15rem + 3rem)',
                      height: '6rem',
                      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // yellow highlight for active
                      borderRadius: '0.75rem',
                      opacity: 0.4,
                      zIndex: 0,
                    }}
                  />
                  {/* Factor 2 background highlight - for 3 cells */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-0.5rem',
                      top: '5.5rem',
                      width: '6rem',
                      height: 'calc(15rem + 2rem)',
                      background: 'linear-gradient(135deg, #ede9fe 0%, #c7d2fe 100%)', // light purple
                      borderRadius: '0.75rem',
                      opacity: 0.2,
                      zIndex: 0,
                    }}
                  />
                  {/* Horizontal separator line - properly sized for 3x3 grid */}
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
                  {/* Vertical separator line - properly sized for 3x3 grid, better spaced from Factor 2 */}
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
                    {/* Top row: Factor 1 drop zones - now 3 instead of 4 */}
                    {[0,1,2].map(index => {
                      const tileAtPosition = factor1Tiles.find(t => t.position === index);
                      return (
                        <DropZone
                          key={index}
                          onDrop={handleDrop}
                          acceptedTypes={['+x','-x','+x²','-x²','+1','-1']}
                          isOccupied={!!tileAtPosition}
                          occupiedTile={tileAtPosition?.type}
                          position={index}
                          className={`border-2 rounded-lg shadow-sm bg-white ${
                            currentFocus === 'top-row' && topRowIndex === index 
                              ? 'border-gray-500 ring-2 ring-gray-300' 
                              : 'border-yellow-400'
                          }`}
                          label={undefined}
                        />
                      );
                    })}
                    {/* Next 3 rows: Factor 2 drop zone + 3x3 grid */}
                    {[0,1,2].map(rowIdx => (
                      <>
                        {/* Factor 2 drop zones - now 3 instead of 4 */}
                        <DropZone
                          key={`factor2-${rowIdx}`}
                          onDrop={() => {}}
                          acceptedTypes={[]}
                          isOccupied={false}
                          occupiedTile={undefined}
                          className="border-2 border-blue-400 opacity-50 rounded-lg shadow-sm bg-white"
                          label={undefined}
                        />
                        {/* Product grid cells - now 3x3 instead of 4x4 */}
                        {[0,1,2].map(colIdx => (
                          <div
                            key={`grid-${rowIdx}-${colIdx}`}
                            className="border-2 border-gray-300 bg-gray-50 opacity-40 rounded-lg shadow-sm min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                          />
                        ))}
                      </>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Tile Bank - absolutely positioned to the right */}
          <div className="absolute top-0 right-0 flex flex-col items-center">
            <div className={`bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg ${
              currentFocus === 'tile-bank' ? 'ring-2 ring-gray-400' : ''
            }`} style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}>
              <h2 className="text-lg font-semibold mb-4" style={{ color: '#6366F1', fontWeight: 600 }}>Tile Bank</h2>
              <div className="flex flex-col gap-2">
                <div className="flex gap-3">
                  {availableTiles.slice(0,2).map((tile, index) => (
                    <div
                      key={tile.id}
                      className={`${
                        currentFocus === 'tile-bank' && tileBankIndex === index
                          ? 'ring-2 ring-gray-400 rounded-lg'
                          : ''
                      }`}
                    >
                      <DraggableTile tileType={tile.type} id={tile.id} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  {availableTiles.slice(2,4).map((tile, index) => (
                    <div
                      key={tile.id}
                      className={`${
                        currentFocus === 'tile-bank' && tileBankIndex === index + 2
                          ? 'ring-2 ring-gray-400 rounded-lg'
                          : ''
                      }`}
                    >
                      <DraggableTile tileType={tile.type} id={tile.id} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  {availableTiles.slice(4,6).map((tile, index) => (
                    <div
                      key={tile.id}
                      className={`${
                        currentFocus === 'tile-bank' && tileBankIndex === index + 4
                          ? 'ring-2 ring-gray-400 rounded-lg'
                          : ''
                      }`}
                    >
                      <DraggableTile tileType={tile.type} id={tile.id} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <TrashCan onDrop={handleTrashDrop} />
          </div>
        </div>

        {/* Feedback and Controls */}
        <div className="flex flex-col items-center w-full mt-6">
          {feedback && (
            <div className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
              ${feedback === 'correct' || feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
            >
              {feedback === 'correct' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-green-700">Correct!</div>
                </>
              )}
              {feedback === 'incorrect' && (
                <>
                  <AlertCircle className="text-red-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-red-700">Incorrect</div>
                </>
              )}
              {feedback === 'sign-error' && (
                <>
                  <AlertCircle className="text-red-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-red-700">Remember, -1 times X = -X</div>
                </>
              )}
              {feedback === 'showme' && (
                <>
                  <CheckCircle className="text-green-500 w-8 h-8 mb-1" />
                  <div className="text-lg font-semibold text-green-700">The correct tiles are now in place</div>
                </>
              )}
            </div>
          )}
          <div className="flex gap-4">
            {/* Main action button */}
            {feedback === 'correct' || feedback === 'showme' ? (
              <button 
                onClick={() => {
                  sounds.click();
                  handleProceed();
                }} 
                className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
              >
                Proceed
              </button>
            ) : feedback === 'incorrect' || feedback === 'sign-error' ? (
              <>
                <button 
                  onClick={() => {
                    sounds.click();
                    handleTryAgain();
                  }} 
                  className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  style={{ background: '#6B7280', color: '#fff', boxShadow: '0 4px 24px 0 rgba(107,114,128,0.10)', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#374151')}
                  onMouseOut={e => (e.currentTarget.style.background = '#6B7280')}
                >
                  Try Again
                </button>
                {(incorrectAttempts >= 2 && !showMeUsed) && (
                  <button 
                    onClick={() => {
                      sounds.click();
                      handleShowMe();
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
            ) : (
              <button 
                onClick={() => {
                  sounds.click();
                  handleCheck();
                }}
                className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                disabled={factor1Tiles.length !== 3}
              >
                Check Answer
              </button>
            )}
          </div>
        </div>
        {/* Trash Can Icon (fixed position) */}

        {/* Caption Display */}
        {showCaption && <CaptionDisplay message={captionMessage} />}

      </div>
    </DndProvider>
  );
} 