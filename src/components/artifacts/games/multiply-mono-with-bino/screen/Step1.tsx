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

export default function Step1({ sendAdminMessage, captionsEnabled }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [factor1Tiles, setFactor1Tiles] = useState<{type: TileType, position: number}[]>([]);
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Simplified keyboard navigation state
  const [currentFocus, setCurrentFocus] = useState<number>(-1); // -1: no selection, 0-2: top row, 3: proceed button
  const [isSelectingTile, setIsSelectingTile] = useState<boolean>(false);
  const [selectedTopRowSlot, setSelectedTopRowSlot] = useState<number>(0);
  const [tileBankFocus, setTileBankFocus] = useState<number>(0); // 0-5: tile bank tiles when in selection mode
  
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
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(850);

  // Correct answer for this step (customize as needed)
  const correctTiles: TileType[] = ['+x', '+x', '+x'];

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
    // Clear all tiles and return focus to no selection
    setFactor1Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor1Tiles: []
      }
    }));
    setFeedback(null);
    setCurrentFocus(-1);
    setIsSelectingTile(false);
  };

  // Get total focusable elements count (only top row + proceed button + show me if available)
  const getTotalFocusableElements = () => {
    // 3 top row + 1 proceed button + 1 show me (if available) = 4 or 5 total
    const showMeAvailable = (feedback === 'incorrect' || feedback === 'sign-error') && incorrectAttempts >= 2 && !showMeUsed;
    return showMeAvailable ? 5 : 4;
  };

  // Helper function to get current focus type
  const getFocusType = (focusIndex: number) => {
    if (focusIndex === -1) return 'no-selection';
    if (focusIndex >= 0 && focusIndex <= 2) return 'top-row';
    if (focusIndex === 3) return 'proceed-button';
    if (focusIndex === 4) return 'show-me-button';
    return 'unknown';
  };

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isSelectingTile) {
      // When in tile selection mode, only handle tile bank navigation
      if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
          // Shift+Tab: move backwards in tile bank
          setTileBankFocus(prev => prev === 0 ? availableTiles.length - 1 : prev - 1);
        } else {
          // Tab: move forwards in tile bank
          setTileBankFocus(prev => (prev + 1) % availableTiles.length);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        // Enter on tile bank while selecting: place the tile
        const selectedTile = availableTiles[tileBankFocus];
        handleKeyboardTilePlacement(selectedTile.type, selectedTopRowSlot);
        setIsSelectingTile(false);
        // Return focus to the top row slot that was just filled
        setCurrentFocus(selectedTopRowSlot);
      } else if (e.key === 'Escape') {
        // Escape: cancel tile selection
        e.preventDefault();
        setIsSelectingTile(false);
        setCurrentFocus(selectedTopRowSlot);
      }
    } else {
      // Normal navigation mode (top row + proceed button only)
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
        if (e.shiftKey) {
          // Shift+Tab: move backwards
          setCurrentFocus(prev => prev === -1 ? totalElements - 1 : prev === 0 ? totalElements - 1 : prev - 1);
        } else {
          // Tab: move forwards
          setCurrentFocus(prev => prev === -1 ? 0 : (prev + 1) % totalElements);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const focusType = getFocusType(currentFocus);
        
        if (focusType === 'top-row') {
          // Enter on top row: start tile selection
          setSelectedTopRowSlot(currentFocus);
          setIsSelectingTile(true);
          setTileBankFocus(0); // Start at first tile in bank
        } else if (focusType === 'proceed-button') {
          // Enter on proceed button
          if (feedback === 'correct' || feedback === 'showme') {
            handleProceed();
          } else if (feedback === 'incorrect' || feedback === 'sign-error') {
            handleTryAgain();
          } else {
            // Always allow checking, regardless of tile count
            handleCheck();
          }
        } else if (focusType === 'show-me-button') {
          // Enter on show me button
          handleShowMe();
        }
      } else if (e.key === 'Shift' && (feedback === 'incorrect' || feedback === 'sign-error') && incorrectAttempts >= 2 && !showMeUsed) {
        // Show Me functionality
        e.preventDefault();
        handleShowMe();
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
      const message = "Let's start by creating Factor 1. Use Tab to navigate and Enter to select tiles.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
  }, []);

  // Focus management
  useEffect(() => {
    if (keyboardContainerRef.current && currentFocus !== -1) {
      keyboardContainerRef.current.focus();
    }
  }, [currentFocus]);

  const handleDrop = (tileType: TileType, tileId: string, position: number) => {
    // Play drop sound
    sounds.drop();
    
    setFactor1Tiles(prevTiles => {
      // Remove any existing tile at this position
      const filteredTiles = prevTiles.filter(t => t.position !== position);
      // Add new tile at the specified position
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

  const handleCheck = () => {
    // Always allow checking, regardless of how many tiles are placed
    if (factor1Tiles.length === 3) {
      // Show sign error only if all three tiles are '-x' (i.e., -3x)
      const isThreeNegX = factor1Tiles.every(t => t.type === '-x') && factor1Tiles.length === 3;
      if (isThreeNegX) {
        sounds.wrong();
        setFeedback('sign-error');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch focus to proceed button for Try Again
        setCurrentFocus(3);
        return;
      }
      // Accept any order of three '+x' tiles as correct
      const isThreeX = factor1Tiles.every(t => t.type === '+x') && factor1Tiles.length === 3;
      if (isThreeX) {
        sounds.correct();
        setFeedback('correct');
        setIncorrectAttempts(0);
        // Switch focus to proceed button
        setCurrentFocus(3);
        return;
      } else {
        sounds.wrong();
        setFeedback('incorrect');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch focus to proceed button for Try Again
        setCurrentFocus(3);
        return;
      }
    } else {
      // Handle cases where fewer than 3 tiles are placed
      sounds.wrong();
      setFeedback('incorrect');
      setIncorrectAttempts(attempts => attempts + 1);
      // Switch focus to proceed button for Try Again
      setCurrentFocus(3);
    }
  };

  const handleProceed = () => {
    setFeedback(null);
    setIncorrectAttempts(0);
    setShowMeUsed(false);
    setCurrentFocus(-1);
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
    // Set focus to proceed button
    setCurrentFocus(3);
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
        className="w-full h-full flex items-center justify-center overflow-x-hidden" 
        style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
        role="main"
        aria-label="Step 1: Create Factor 1 multiplication game"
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

            {/* Header with Step 0 styling */}
            <div className="w-full flex flex-col items-center mb-6">
              <h1 
                className="text-3xl mb-4 text-center" 
                style={{ color: '#6366F1', fontWeight: 700 }}
                role="heading"
                aria-level={1}
              >
                Create Factor 1: 3x
              </h1>
              <div 
                className="text-lg font-normal text-center" 
                style={{ color: '#6B7280' }}
                role="note"
                aria-describedby="game-instructions"
              >
                Drag the correct tiles to fill in Factor 1 (the top row).
              </div>
            </div>

            {/* Centered Grid Layout */}
            <div className="w-full flex justify-center items-center">
              <div 
                className="bg-white rounded-2xl p-12 px-14  shadow-lg mx-[350px] translate-x-[90px]" 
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
                  A 4 by 4 grid for multiplying factors. The top row is for Factor 1, the left column is for Factor 2, and the remaining cells show the product.
                </div>
                <div className="flex flex-col items-center relative">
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
                          top: 'calc(22rem + 1rem)',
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
                        aria-hidden="true"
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
                        {/* Top row: Factor 1 drop zones - now 3 instead of 4 */}
                        {[0,1,2].map(index => {
                          const tileAtPosition = factor1Tiles.find(t => t.position === index);
                          const isFocused = currentFocus === index && !isSelectingTile;
                          
                          // Create a more descriptive aria-label
                          let ariaLabel = `Factor 1 position ${index + 1} of 3`;
                          if (tileAtPosition) {
                            ariaLabel += `. Contains tile: ${tileAtPosition.type}`;
                            if (tileAtPosition.type === '+x') ariaLabel += ' (positive x)';
                            else if (tileAtPosition.type === '-x') ariaLabel += ' (negative x)';
                            else if (tileAtPosition.type === '+x²') ariaLabel += ' (positive x squared)';
                            else if (tileAtPosition.type === '-x²') ariaLabel += ' (negative x squared)';
                            else if (tileAtPosition.type === '+1') ariaLabel += ' (positive one)';
                            else if (tileAtPosition.type === '-1') ariaLabel += ' (negative one)';
                          } else {
                            ariaLabel += '. Empty slot, press Enter to select a tile';
                          }
                          if (isFocused) ariaLabel += '. Currently focused';
                          
                          return (
                            <div
                              key={index}
                              role="gridcell"
                              aria-label={ariaLabel}
                              aria-describedby={isFocused ? "current-focus-help" : undefined}
                              tabIndex={isFocused ? 0 : -1}
                            >
                              <DropZone
                                onDrop={(tileType, tileId) => handleDrop(tileType, tileId, index)}
                                acceptedTypes={['+x','-x','+x²','-x²','+1','-1']}
                                isOccupied={!!tileAtPosition}
                                occupiedTile={tileAtPosition?.type}
                                position={index}
                                className={` shadow-sm ${
                                  isFocused
                                    ? 'border-pink-400  border-[4px] rounded-xl  bg-pink-50' 
                                    : ' '
                                }`}
                                label={undefined}
                              />
                            </div>
                          );
                        })}
                        {/* Next 3 rows: Factor 2 drop zone + 3x3 grid */}
                        {[0,1,2].map(rowIdx => (
                          <>
                            {/* Factor 2 drop zones - now 3 instead of 4 */}
                            <div
                              role="gridcell"
                              aria-label={`Factor 2 position ${rowIdx + 1} of 3. Not active in this step`}
                              aria-disabled="true"
                            >
                              <DropZone
                                key={`factor2-${rowIdx}`}
                                onDrop={() => {}}
                                acceptedTypes={[]}
                                isOccupied={false}
                                occupiedTile={undefined}
                                className="border-2 border-blue-400 opacity-50 rounded-lg shadow-sm bg-white"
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
              {/* Tile Bank - absolutely positioned to the right */}
              <div className="flex flex-col items-center">
                <div 
                  className={`bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg ${
                    isSelectingTile ? 'ring-2 ring-pink-400' : ''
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
                    Available tiles to select. Use Tab to navigate when in selection mode, Enter to place tile.
                  </div>
                  <div 
                    className="flex flex-col gap-2"
                    role="grid"
                    aria-label="Available tiles"
                  >
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(0,2).map((tile, index) => {
                        const isFocused = isSelectingTile && tileBankFocus === index;
                        return (
                          <div
                            key={tile.id}
                            className={`${
                              isFocused
                                ? 'ring-2 ring-pink-400 rounded-lg'
                                : ''
                            }`}
                            role="gridcell"
                            aria-label={`Tile ${tile.type}${
                              isFocused
                                ? '. Currently selected, press Enter to place' 
                                : ''
                            }`}
                            tabIndex={isFocused ? 0 : -1}
                          >
                            <DraggableTile 
                              tileType={tile.type} 
                              id={tile.id}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(2,4).map((tile, index) => {
                        const isFocused = isSelectingTile && tileBankFocus === index + 2;
                        return (
                          <div
                            key={tile.id}
                            className={`${
                              isFocused
                                ? 'ring-2 ring-pink-400 rounded-lg'
                                : ''
                            }`}
                            role="gridcell"
                            aria-label={`Tile ${tile.type}${
                              isFocused
                                ? '. Currently selected, press Enter to place' 
                                : ''
                            }`}
                            tabIndex={isFocused ? 0 : -1}
                          >
                            <DraggableTile 
                              tileType={tile.type} 
                              id={tile.id}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-3" role="row">
                      {availableTiles.slice(4,6).map((tile, index) => {
                        const isFocused = isSelectingTile && tileBankFocus === index + 4;
                        return (
                          <div
                            key={tile.id}
                            className={`${
                              isFocused
                                ? 'ring-2 ring-pink-400 rounded-lg'
                                : ''
                            }`}
                            role="gridcell"
                            aria-label={`Tile ${tile.type}${
                              isFocused
                                ? '. Currently selected, press Enter to place' 
                                : ''
                            }`}
                            tabIndex={isFocused ? 0 : -1}
                          >
                            <DraggableTile 
                              tileType={tile.type} 
                              id={tile.id}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <TrashCan onDrop={handleTrashDrop} />
              </div>
            </div>

            {/* Hidden helper text for screen readers */}
            <div id="current-focus-help" className="sr-only" aria-live="polite">
              {!isSelectingTile && getFocusType(currentFocus) === 'no-selection' && `No selection. Press Tab to start navigating.`}
              {!isSelectingTile && getFocusType(currentFocus) === 'top-row' && (() => {
                const tileAtPosition = factor1Tiles.find(t => t.position === currentFocus);
                const tileInfo = tileAtPosition 
                  ? `Currently contains ${tileAtPosition.type}`
                  : 'Currently empty';
                return `Currently focused on Factor 1 position ${currentFocus + 1}. ${tileInfo}. Press Enter to select a tile.`;
              })()}
              {!isSelectingTile && getFocusType(currentFocus) === 'proceed-button' && `Currently on proceed button. Press Enter to continue.`}
              {!isSelectingTile && getFocusType(currentFocus) === 'show-me-button' && `Currently on Show Me button. Press Enter to see the correct answer.`}
              {isSelectingTile && `Currently selecting tile ${availableTiles[tileBankFocus]?.type}. Press Enter to place it.`}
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
                    className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                      currentFocus === 3 && !isSelectingTile ? 'border-4 border-pink-400' : ''
                    }`}
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label="Proceed to next step"
                    tabIndex={currentFocus === 3 && !isSelectingTile ? 0 : -1}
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
                                            className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 ${
                        currentFocus === 3 && !isSelectingTile ? 'border-4 border-pink-400' : ''
                      }`}
                                              style={{ 
                          background: '#4F46E5', 
                          color: '#fff', 
                          boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                          fontWeight: 600 
                       }}
                                             onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                       onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                      aria-label="Try again. This will clear all tiles and let you start over"
                      tabIndex={currentFocus === 3 && !isSelectingTile ? 0 : -1}
                    >
                      Try Again
                    </button>
                    {(incorrectAttempts >= 2 && !showMeUsed) && (
                      <button 
                        onClick={() => {
                          sounds.click();
                          handleShowMe();
                        }} 
                        className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 ${
                          currentFocus === 4 && !isSelectingTile ? 'border-4 border-pink-400' : ''
                        }`}
                                                 style={{
                           background: '#4F46E5', 
                           color: '#fff', 
                           boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                           fontWeight: 600 
                         }}
                         onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                         onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                        aria-label="Show me the correct answer. Press Shift key as shortcut"
                        tabIndex={currentFocus === 4 && !isSelectingTile ? 0 : -1}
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
                                        className={`px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                      currentFocus === 3 && !isSelectingTile ? 'border-4 border-pink-400' : ''
                    }`}
                     style={{ 
                       background: '#4F46E5',   
                       color: '#fff', 
                       boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                       fontWeight: 600 
                     }}
                                         onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                     onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label={`Check your answer. ${factor1Tiles.length} of 3 tiles placed. ${factor1Tiles.length === 3 ? 'Ready to check' : 'You can check even with fewer tiles'}`}
                    tabIndex={currentFocus === 3 && !isSelectingTile ? 0 : -1}
                  >
                    Check Answer
                  </button>
                )}
              </div>

            </div>


          </div>
        </div>
            {/* Caption Display */}
            {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
      </div>
    </DndProvider>
  );
} 