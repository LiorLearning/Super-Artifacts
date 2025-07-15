import { useEffect, useRef, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep } from '../utils/helper';
import DraggableTile from '../components/DraggableTile';
import DropZone from '../components/DropZone';
import { TileType } from '../game-state';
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
      className={`w-[97%] h-16 mt-6 ml-1 flex items-center justify-center rounded-2xl shadow-lg transition-all duration-200 ease-in-out ${
        isOver ? 'bg-red-500' : 'bg-gray-200'
      }`}
      style={{ cursor: 'pointer', boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgb(229, 231, 235, 0.4)` }}
      role="button"
      aria-label="Trash can. Drop tiles here to remove them"
      tabIndex={-1}
    >
      <Trash2 className={`w-8 h-8 ${isOver ? 'text-white' : 'text-gray-700'}`} aria-hidden="true" />
    </div>
  );
}

export default function Step2({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [factor2Tiles, setFactor2Tiles] = useState<{type: TileType, position: number}[]>([]);
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Keyboard navigation state
  const [currentFocus, setCurrentFocus] = useState<'left-column' | 'tile-bank' | 'feedback'>('left-column');
  const [leftColumnIndex, setLeftColumnIndex] = useState<number>(0);
  const [tileBankIndex, setTileBankIndex] = useState<number>(0);
  const [selectedLeftColumnSlot, setSelectedLeftColumnSlot] = useState<number>(0);
  
  // Scaling state
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(850);
  
  // Pre-filled factor1 tiles from Step 1
  const factor1Tiles = ['+x', '+x', '+x'] as TileType[];
  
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
  
  const availableTiles = [
    { id: 'pos-x', type: '+x' as TileType },
    { id: 'neg-x', type: '-x' as TileType },
    { id: 'pos-x2', type: '+x²' as TileType },
    { id: 'neg-x2', type: '-x²' as TileType },
    { id: 'pos-1', type: '+1' as TileType },
    { id: 'neg-1', type: '-1' as TileType }
  ];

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

  const handleTryAgain = () => {
    // Clear all tiles and return focus to left column
    setFactor2Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor2Tiles: []
      }
    }));
    setFeedback(null);
    setCurrentFocus('left-column');
    setLeftColumnIndex(0);
  };

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Global Shift key for Show Me (works in any focus state)
    if (e.key === 'Shift' && (feedback === 'incorrect' || feedback === 'sign-error') && incorrectAttempts >= 2 && !showMeUsed) {
      e.preventDefault();
      handleShowMe();
      return;
    }

    if (currentFocus === 'left-column') {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setLeftColumnIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setLeftColumnIndex(prev => Math.min(2, prev + 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        // Check if current slot has a tile
        const currentTile = factor2Tiles.find(t => t.position === leftColumnIndex);
        if (currentTile) {
          // Remove the tile
          handleRemoveTile(leftColumnIndex);
        }
        // Switch to tile bank
        setSelectedLeftColumnSlot(leftColumnIndex);
        setCurrentFocus('tile-bank');
        setTileBankIndex(0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (feedback === 'correct' || feedback === 'showme') {
          handleProceed();
        } else if (factor2Tiles.length === 3) {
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
        handleKeyboardTilePlacement(selectedTile.type, selectedLeftColumnSlot);
        setCurrentFocus('left-column');
        setLeftColumnIndex(selectedLeftColumnSlot);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Return to left column without selecting
        setCurrentFocus('left-column');
        setLeftColumnIndex(selectedLeftColumnSlot);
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
    
    setFactor2Tiles(prevTiles => {
      // Remove any existing tile at this position
      const filteredTiles = prevTiles.filter(t => t.position !== position);
      // Add new tile
      const newTiles = [...filteredTiles, { type: tileType, position }];
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor2Tiles: newTiles.sort((a, b) => a.position - b.position).map(t => t.type)
        }
      }));
      
      return newTiles;
    });
  };

  const handleRemoveTile = (position: number) => {
    sounds.drop();
    
    setFactor2Tiles(prevTiles => {
      const newTiles = prevTiles.filter(t => t.position !== position);
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor2Tiles: newTiles.sort((a, b) => a.position - b.position).map(t => t.type)
        }
      }));
      
      return newTiles;
    });
  };

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Great, now for step 2, drag tiles to create 2x minus 1 in the left column.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      const captionMessage = "Great, now for step 2, drag tiles to create 2x - 1 in the left column.";
      setCaptionMessage(captionMessage);
    }
  }, []);

  // Focus management
  useEffect(() => {
    if (keyboardContainerRef.current) {
      keyboardContainerRef.current.focus();
    }
  }, [currentFocus, leftColumnIndex, tileBankIndex]);

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect' | 'sign-error' | 'showme'>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [showMeUsed, setShowMeUsed] = useState(false);

  // Correct answer for this step: 2x-1 (any order)
  const correctTiles: TileType[] = ['+x', '+x', '-1'];

  useEffect(() => {
    // Component mounted
  }, []);

  const handleDrop = (tileType: TileType, tileId: string, position: number) => {
    // Play drop sound
    sounds.drop();
    
    setFactor2Tiles(prevTiles => {
      // Remove any existing tile at this position
      const filteredTiles = prevTiles.filter(t => t.position !== position);
      // Add new tile at the specified position
      const newTiles = [...filteredTiles, { type: tileType, position }];
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor2Tiles: newTiles.sort((a, b) => a.position - b.position).map(t => t.type)
        }
      }));
      
      return newTiles;
    });
  };

  const handleCheck = () => {
    if (factor2Tiles.length === 3) {
      // Check if we have exactly 2 '+x' tiles and 1 '-1' tile (any order)
      const xCount = factor2Tiles.filter(t => t.type === '+x').length;
      const negXCount = factor2Tiles.filter(t => t.type === '-x').length;
      const negOneCount = factor2Tiles.filter(t => t.type === '-1').length;
      
      if (xCount === 2 && negOneCount === 1) {
        sounds.correct();
        setFeedback('correct');
        setIncorrectAttempts(0);
        return;
      } else if (negXCount === 2 && negOneCount === 1) {
        // Student placed -2x - 1 instead of 2x - 1
        sounds.wrong();
        setFeedback('sign-error');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch to feedback focus to handle Try Again / Show Me
        setCurrentFocus('feedback');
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
    goToStep('first', setGameStateRef, 3);
  };

  const handleShowMe = () => {
    setShowMeUsed(true);
    setFeedback('showme');
    setFactor2Tiles(correctTiles.map((type, i) => ({type, position: i})));
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor2Tiles: correctTiles
      }
    }));
    // Set focus to left-column so Enter key can proceed
    setCurrentFocus('left-column');
    setLeftColumnIndex(0);
  };

  // Add a handler to remove a tile from factor2Tiles when dropped on trash
  const handleTrashDrop = (tileType: TileType, tileId: string) => {
    // Play drop sound for trash drop
    sounds.drop();
    
    // Extract position from tileId if it's from a placed tile
    const positionMatch = tileId.match(/placed_(.+)_pos_(\d+)/);
    if (positionMatch) {
      const position = parseInt(positionMatch[2]);
      setFactor2Tiles(prev => {
        const filtered = prev.filter(t => t.position !== position);
        // Reassign positions to maintain 0, 1, 2 order
        return filtered.map((tile, index) => ({...tile, position: index}));
      });
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          factor2Tiles: prevState.state1.factor2Tiles.filter((t: TileType, i: number) => i !== position)
        }
      }));
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div 
        className="w-full h-full flex items-center justify-center overflow-x-hidden" 
        style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
        role="main"
        aria-label="Step 2: Create Factor 2 multiplication game"
      >
        <div
          ref={scaleContainerRef}
          style={{ width: width, height: height }}
          className="flex flex-col items-center justify-center origin-center">
          <div 
            ref={keyboardContainerRef}
            className="w-full flex flex-col items-center justify-center px-4 py-12" 
            style={{ outline: 'none' }}
            onKeyDown={handleKeyDown}
            tabIndex={0}>

            {/* Header with Step 1 styling */}
            <div className="w-full flex flex-col items-center mb-6">
              <h1 
                className="text-3xl mb-4 text-center" 
                style={{ color: '#6366F1', fontWeight: 700 }}
                role="heading"
                aria-level={1}
              >
                Create Factor 2: 2x-1
              </h1>
              <div 
                className="text-lg font-normal text-center" 
                style={{ color: '#6B7280' }}
                role="note"
                aria-describedby="game-instructions"
              >
                Drag the correct tiles to fill in Factor 2 (the left column).
              </div>
              <div 
                id="game-instructions"
                className="text-sm text-gray-500 text-center mt-2"
                role="note"
                aria-live="polite"
              >
                Use arrow keys to navigate, spacebar to select/replace tiles, Enter to submit/try again, Shift for Show Me
              </div>
            </div>

            {/* Centered Grid Layout */}
            <div className="w-full flex justify-center items-center">
              <div 
                className="bg-white rounded-2xl p-8 shadow-lg mx-[350px] translate-x-[90px]" 
                style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                role="region"
                aria-labelledby="grid-title"
                aria-describedby="grid-description"
              >
                <div 
                  id="grid-title" 
                  className="sr-only"
                >
                  Multiplication Grid
                </div>
                <div 
                  id="grid-description" 
                  className="sr-only"
                >
                  A 4 by 4 grid for multiplying factors. Factor 1 is already filled in the top row, the left column is for Factor 2, and the remaining cells show the product.
                </div>
                <div className="flex flex-col items-center relative">
                  <div className="flex items-start relative">
                    {/* Grid Layout - 4x4 for 3x3 factors + product */}
                    <div className="relative">
                      {/* Factor 1 background highlight - for 3 cells (now disabled/grayed) */}
                      <div
                        style={{
                          position: 'absolute',
                          left: '5.5rem',
                          top: '-0.5rem',
                          width: 'calc(15rem + 3rem)',
                          height: '6rem',
                          background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)', // gray instead of purple
                          borderRadius: '0.75rem',
                          opacity: 0.3,
                          zIndex: 0,
                        }}
                        aria-hidden="true"
                      />
                      {/* Factor 2 background highlight - for 3 cells (now active) */}
                      <div
                        style={{
                          position: 'absolute',
                          left: '-0.5rem',
                          top: '5.5rem',
                          width: '6rem',
                          height: 'calc(15rem + 2rem)',
                          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // yellow highlight for active
                          borderRadius: '0.75rem',
                          opacity: 0.4,
                          zIndex: 0,
                        }}
                        aria-hidden="true"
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
                        aria-hidden="true"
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
                        aria-label="Multiplication factor grid"
                      >
                        {/* Top-left empty cell */}
                        <div 
                          role="gridcell" 
                          aria-label="Empty corner cell"
                          aria-hidden="true"
                        />
                        {/* Top row: Factor 1 - now pre-filled and disabled */}
                        {[0,1,2].map(index => (
                          <div
                            key={index}
                            className="border-2 border-gray-300 rounded-lg shadow-sm bg-gray-100 opacity-60 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                            role="gridcell"
                            aria-label={`Factor 1 position ${index + 1} of 3. Contains ${factor1Tiles[index]}. Already completed`}
                            aria-disabled="true"
                          >
                            {factor1Tiles[index]}
                          </div>
                        ))}
                        {/* Next 3 rows: Factor 2 drop zone + 3x3 grid */}
                        {[0,1,2].map(rowIdx => (
                          <>
                            {/* Factor 2 drop zones - now active */}
                            <div
                              role="gridcell"
                              aria-label={`Factor 2 position ${rowIdx + 1} of 3. ${
                                factor2Tiles.find(t => t.position === rowIdx)
                                  ? `Contains ${factor2Tiles.find(t => t.position === rowIdx)?.type}` 
                                  : 'Empty, press spacebar to select a tile'
                              }${currentFocus === 'left-column' && leftColumnIndex === rowIdx ? '. Currently focused' : ''}`}
                              aria-describedby={currentFocus === 'left-column' && leftColumnIndex === rowIdx ? "current-focus-help" : undefined}
                              tabIndex={currentFocus === 'left-column' && leftColumnIndex === rowIdx ? 0 : -1}
                            >
                              <DropZone
                                key={`factor2-${rowIdx}`}
                                onDrop={(tileType, tileId) => handleDrop(tileType, tileId, rowIdx)}
                                acceptedTypes={['+x','-x','+x²','-x²','+1','-1']}
                                isOccupied={!!factor2Tiles.find(t => t.position === rowIdx)}
                                occupiedTile={factor2Tiles.find(t => t.position === rowIdx)?.type}
                                position={rowIdx}
                                className={`border-2 rounded-lg shadow-sm bg-white ${
                                  currentFocus === 'left-column' && leftColumnIndex === rowIdx
                                    ? 'border-gray-500 ring-2 ring-gray-300' 
                                    : 'border-yellow-400'
                                }`}
                                label={undefined}
                              />
                            </div>
                            {/* Product grid cells - now 3x3 instead of 4x4 */}
                            {[0,1,2].map(colIdx => (
                              <div
                                key={`grid-${rowIdx}-${colIdx}`}
                                className="border-2 border-gray-300 bg-gray-50 opacity-40 rounded-lg shadow-sm min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                                role="gridcell"
                                aria-label={`Product cell row ${rowIdx + 1}, column ${colIdx + 1}. Not active in this step`}
                                aria-disabled="true"
                              />
                            ))}
                          </>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Tile Bank - positioned to the right */}
              <div className="flex flex-col items-center">
                <div 
                  className={`bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg ${
                    currentFocus === 'tile-bank' ? 'ring-2 ring-gray-400' : ''
                  }`} 
                  style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                  role="region"
                  aria-labelledby="tile-bank-title"
                  aria-describedby="tile-bank-description"
                >
                  <h2 
                    id="tile-bank-title"
                    className="text-lg font-semibold mb-4" 
                    style={{ color: '#6366F1', fontWeight: 600 }}
                  >
                    Tile Bank
                  </h2>
                  <div 
                    id="tile-bank-description" 
                    className="sr-only"
                  >
                    Available tiles to drag or select. Use arrow keys to navigate when focused, spacebar to select.
                  </div>
                  <div 
                    className="flex flex-col gap-2"
                    role="grid"
                    aria-label="Available tiles"
                  >
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(0,2).map((tile, index) => (
                        <div
                          key={tile.id}
                          className={`${
                            currentFocus === 'tile-bank' && tileBankIndex === index
                              ? 'ring-2 ring-gray-400 rounded-lg'
                              : ''
                          }`}
                          role="gridcell"
                          aria-label={`Tile ${tile.type}${
                            currentFocus === 'tile-bank' && tileBankIndex === index 
                              ? '. Currently selected, press spacebar to place' 
                              : ''
                          }`}
                          tabIndex={currentFocus === 'tile-bank' && tileBankIndex === index ? 0 : -1}
                        >
                          <DraggableTile 
                            tileType={tile.type} 
                            id={tile.id}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(2,4).map((tile, index) => (
                        <div
                          key={tile.id}
                          className={`${
                            currentFocus === 'tile-bank' && tileBankIndex === index + 2
                              ? 'ring-2 ring-gray-400 rounded-lg'
                              : ''
                          }`}
                          role="gridcell"
                          aria-label={`Tile ${tile.type}${
                            currentFocus === 'tile-bank' && tileBankIndex === index + 2 
                              ? '. Currently selected, press spacebar to place' 
                              : ''
                          }`}
                          tabIndex={currentFocus === 'tile-bank' && tileBankIndex === index + 2 ? 0 : -1}
                        >
                          <DraggableTile 
                            tileType={tile.type} 
                            id={tile.id}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(4,6).map((tile, index) => (
                        <div
                          key={tile.id}
                          className={`${
                            currentFocus === 'tile-bank' && tileBankIndex === index + 4
                              ? 'ring-2 ring-gray-400 rounded-lg'
                              : ''
                          }`}
                          role="gridcell"
                          aria-label={`Tile ${tile.type}${
                            currentFocus === 'tile-bank' && tileBankIndex === index + 4 
                              ? '. Currently selected, press spacebar to place' 
                              : ''
                          }`}
                          tabIndex={currentFocus === 'tile-bank' && tileBankIndex === index + 4 ? 0 : -1}
                        >
                          <DraggableTile 
                            tileType={tile.type} 
                            id={tile.id}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <TrashCan onDrop={handleTrashDrop} />
              </div>
            </div>

            {/* Hidden helper text for screen readers */}
            <div id="current-focus-help" className="sr-only" aria-live="polite">
              {currentFocus === 'left-column' && `Currently focused on Factor 2 position ${leftColumnIndex + 1}. Use arrow keys to navigate, spacebar to select tiles.`}
              {currentFocus === 'tile-bank' && `Currently in tile bank. Use arrow keys to navigate tiles, spacebar to select.`}
              {currentFocus === 'feedback' && `Feedback mode. Press Enter to try again${incorrectAttempts >= 2 && !showMeUsed ? ', or Shift for Show Me' : ''}.`}
            </div>

            {/* Feedback and Controls */}
            <div className="flex flex-col items-center w-full mt-6">
              {feedback && (
                <div 
                  className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
                    ${feedback === 'correct' || feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
                  role="alert"
                  aria-live="assertive"
                  aria-label={`Feedback: ${
                    feedback === 'correct' ? 'Correct answer' :
                    feedback === 'showme' ? 'Correct tiles are now shown' :
                    feedback === 'sign-error' ? 'Sign error: Remember, negative 1 times X equals negative X' :
                    'Incorrect answer'
                  }`}
                >
                  {feedback === 'correct' && (
                    <>
                      <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-green-700">Correct!</div>
                    </>
                  )}
                  {feedback === 'incorrect' && (
                    <>
                      <AlertCircle className="text-red-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-red-700">Incorrect</div>
                    </>
                  )}
                  {feedback === 'sign-error' && (
                    <>
                      <AlertCircle className="text-red-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-red-700">Remember, -1 times X = -X</div>
                    </>
                  )}
                  {feedback === 'showme' && (
                    <>
                      <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-green-700">The correct tiles are now in place</div>
                    </>
                  )}
                </div>
              )}
              <div className="flex gap-4" role="group" aria-label="Action buttons">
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
                    aria-label="Proceed to next step"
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
                      aria-label="Try again. This will clear all tiles and let you start over"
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
                        aria-label="Show me the correct answer. Press Shift key as shortcut"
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
                    disabled={factor2Tiles.length !== 3}
                    aria-label={`Check your answer. ${factor2Tiles.length} of 3 tiles placed. ${factor2Tiles.length === 3 ? 'Ready to check' : `Need ${3 - factor2Tiles.length} more tiles`}`}
                    aria-describedby={factor2Tiles.length !== 3 ? "check-button-help" : undefined}
                  >
                    Check Answer
                  </button>
                )}
              </div>
              {factor2Tiles.length !== 3 && (
                <div id="check-button-help" className="sr-only" aria-live="polite">
                  Place all 3 tiles before checking your answer
                </div>
              )}
            </div>

            {/* Caption Display */}
            {showCaption && <CaptionDisplay message={captionMessage} />}

          </div>
        </div>
      </div>
    </DndProvider>
  );
} 