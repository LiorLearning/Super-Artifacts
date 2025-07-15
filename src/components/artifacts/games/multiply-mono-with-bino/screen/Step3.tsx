import { useEffect, useState, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep, resetGame } from '../utils/helper';
import DraggableTile from '../components/DraggableTile';
import DropZone from '../components/DropZone';
import { TileType } from '../game-state';
import { useDrop } from 'react-dnd';
import { Trash2, CheckCircle, AlertCircle } from 'lucide-react';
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

export default function Step3({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Keyboard navigation state
  const [currentFocus, setCurrentFocus] = useState<'product-grid' | 'tile-bank' | 'feedback'>('product-grid');
  const [productGridIndex, setProductGridIndex] = useState<number>(0);
  const [tileBankIndex, setTileBankIndex] = useState<number>(0);
  const [selectedGridSlot, setSelectedGridSlot] = useState<number>(0);
  
  // Scaling state
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(850);
  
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
      const message = "Awesome, now for step 3, drag tiles to complete the multiplication grid";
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
  
  // 3x3 grid state - null means empty, TileType means occupied
  const [gridTiles, setGridTiles] = useState<(TileType | null)[][]>([
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ]);
  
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

  // Calculate expected grid values
  const expectedGrid = factor2Tiles.map((factor2, row) => 
    factor1Tiles.map((factor1, col) => multiplyTiles(factor2, factor1))
  );

  const handleTryAgain = () => {
    // Clear all tiles and return focus to product grid
    setGridTiles([
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        gridPlacements: []
      }
    }));
    setFeedback(null);
    setCurrentFocus('product-grid');
    setProductGridIndex(0);
  };

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Global Shift key for Show Me (works in any focus state)
    if (e.key === 'Shift' && (feedback === 'incorrect' || feedback === 'sign-error') && incorrectAttempts >= 2 && !showMeUsed) {
      e.preventDefault();
      handleShowMe();
      return;
    }

    if (currentFocus === 'product-grid') {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setProductGridIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setProductGridIndex(prev => Math.min(8, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setProductGridIndex(prev => Math.max(0, prev - 3));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setProductGridIndex(prev => Math.min(8, prev + 3));
      } else if (e.key === ' ') {
        e.preventDefault();
        const row = Math.floor(productGridIndex / 3);
        const col = productGridIndex % 3;
        // Check if current slot has a tile
        const currentTile = gridTiles[row][col];
        if (currentTile) {
          // Remove the tile
          handleRemoveTile(row, col);
        }
        // Switch to tile bank
        setSelectedGridSlot(productGridIndex);
        setCurrentFocus('tile-bank');
        setTileBankIndex(0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (feedback === 'correct' || feedback === 'showme') {
          handleProceed();
        } else {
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
        const row = Math.floor(selectedGridSlot / 3);
        const col = selectedGridSlot % 3;
        handleKeyboardTilePlacement(selectedTile.type, row, col);
        setCurrentFocus('product-grid');
        setProductGridIndex(selectedGridSlot);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Return to product grid without selecting
        setCurrentFocus('product-grid');
        setProductGridIndex(selectedGridSlot);
      }
    } else if (currentFocus === 'feedback') {
      if (e.key === 'Enter') {
        e.preventDefault();
        // Handle Try Again
        handleTryAgain();
      }
    }
  };

  const handleKeyboardTilePlacement = (tileType: TileType, row: number, col: number) => {
    sounds.drop();
    
    setGridTiles(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = tileType;
      
      // Update game state
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: newGrid.flat().map((tile, index) => ({
            id: `grid-${Math.floor(index / 3)}-${index % 3}`,
            type: tile || '+1', // fallback for nulls
            position: { row: Math.floor(index / 3), col: index % 3 }
          }))
        }
      }));
      
      return newGrid;
    });
  };

  const handleRemoveTile = (row: number, col: number) => {
    sounds.drop();
    
    setGridTiles(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = null;
      
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: prevState.state1.gridPlacements.filter((placement: any) => 
            placement.position.row !== row || placement.position.col !== col
          )
        }
      }));
      
      return newGrid;
    });
  };

  // Focus management
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, [currentFocus, productGridIndex, tileBankIndex]);

  const handleDrop = (tileType: TileType, tileId: string, row: number, col: number) => {
    // Play drop sound
    sounds.drop();
    
    setGridTiles(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = tileType;
      
      // Update game state
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: newGrid.flat().map((tile, index) => ({
            id: `grid-${Math.floor(index / 3)}-${index % 3}`,
            type: tile || '+1', // fallback for nulls
            position: { row: Math.floor(index / 3), col: index % 3 }
          }))
        }
      }));
      
      return newGrid;
    });
  };

  const handleCheck = () => {
    // Check if all cells are filled
    const allFilled = gridTiles.every(row => row.every(cell => cell !== null));
    
    if (!allFilled) {
      sounds.wrong();
      setFeedback('incorrect');
      setIncorrectAttempts(attempts => attempts + 1);
      // Switch to feedback focus to handle Try Again / Show Me
      setCurrentFocus('feedback');
      return;
    }
    
    // Check if all cells are correct
    let allCorrect = true;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (gridTiles[row][col] !== expectedGrid[row][col]) {
          allCorrect = false;
          break;
        }
      }
      if (!allCorrect) break;
    }
    
    if (allCorrect) {
      sounds.correct();
      setFeedback('correct');
      setIncorrectAttempts(0);
    } else {
      // Check for specific case: first two rows correct (x²), last row wrong sign (should be -x but got +x)
      const firstTwoRowsCorrect = gridTiles.slice(0, 2).every(row => 
        row.every(cell => cell === '+x²')
      );
      const lastRowWrongSign = gridTiles[2].every(cell => cell === '+x') && 
        expectedGrid[2].every(cell => cell === '-x');
      
      if (firstTwoRowsCorrect && lastRowWrongSign) {
        sounds.wrong();
        setFeedback('sign-error');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch to feedback focus to handle Try Again / Show Me
        setCurrentFocus('feedback');
      } else {
        sounds.wrong();
        setFeedback('incorrect');
        setIncorrectAttempts(attempts => attempts + 1);
        // Switch to feedback focus to handle Try Again / Show Me
        setCurrentFocus('feedback');
      }
    }
  };

  const handleProceed = () => {
    goToStep('first', setGameStateRef, 4);
  };

  const handleShowMe = () => {
    setShowMeUsed(true);
    setFeedback('showme');
    // Set the correct grid values
    const correctGrid = factor2Tiles.map((factor2, row) => 
      factor1Tiles.map((factor1, col) => multiplyTiles(factor2, factor1))
    );
    setGridTiles(correctGrid);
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
    // Set focus to product-grid so Enter key can proceed
    setCurrentFocus('product-grid');
    setProductGridIndex(0);
  };

  // Add a handler to remove a tile from gridTiles when dropped on trash
  const handleTrashDrop = (tileType: TileType, tileId: string) => {
    // Play drop sound for trash drop
    sounds.drop();
    
    // Extract position from tileId if it's from a placed tile
    const positionMatch = tileId.match(/placed_(.+)_pos_(\d+)/);
    if (positionMatch) {
      const position = parseInt(positionMatch[2]);
      const row = Math.floor(position / 3);
      const col = position % 3;
      setGridTiles(prev => {
        const newGrid = prev.map(r => [...r]);
        newGrid[row][col] = null;
        return newGrid;
      });
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: prevState.state1.gridPlacements.filter((placement: any) => 
            placement.position.row !== row || placement.position.col !== col
          )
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
        aria-label="Step 3: Complete multiplication grid game"
      >
        <div
          ref={scaleContainerRef}
          style={{ width: width, height: height }}
          className="flex flex-col items-center justify-center origin-center">
          <div 
            ref={containerRef}
            className="w-full flex flex-col items-center justify-center px-4 py-12" 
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
            Complete the Multiplication Grid
          </h1>
          <div 
            className="text-lg font-normal text-center" 
            style={{ color: '#6B7280' }}
            role="note"
            aria-describedby="game-instructions"
          >
            Drag the correct product tiles to each cell in the grid.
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
        <div className="relative w-full flex justify-center">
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
              A 4 by 4 grid for multiplying factors. Factor 1 and Factor 2 are already filled, the remaining cells are for the product.
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-start relative">
                {/* Grid Layout - 4x4 for 3x3 factors + product */}
                <div className="relative">
                  {/* Factor 1 background highlight - disabled */}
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
                  {/* Factor 2 background highlight - disabled */}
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
                  {/* Product grid background highlight - active */}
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
                    aria-label="Multiplication factor grid"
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
                        aria-label={`Factor 1 position ${index + 1} of 3. Contains ${factor1Tiles[index]}. Already completed`}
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
                          aria-label={`Factor 2 position ${rowIdx + 1} of 3. Contains ${factor2Tiles[rowIdx]}. Already completed`}
                          aria-disabled="true"
                        >
                          {factor2Tiles[rowIdx]}
                        </div>
                        {/* Product grid cells - now active */}
                        {[0,1,2].map(colIdx => {
                          const gridIndex = rowIdx * 3 + colIdx;
                          const isFocused = currentFocus === 'product-grid' && productGridIndex === gridIndex;
                          const currentTile = gridTiles[rowIdx][colIdx];
                          return (
                            <div
                              key={`grid-${rowIdx}-${colIdx}`}
                              role="gridcell"
                              aria-label={`Product cell row ${rowIdx + 1}, column ${colIdx + 1} of 3. ${
                                currentTile 
                                  ? `Contains ${currentTile}` 
                                  : 'Empty, press spacebar to select a tile'
                              }${isFocused ? '. Currently focused' : ''}`}
                              aria-describedby={isFocused ? "current-focus-help" : undefined}
                              tabIndex={isFocused ? 0 : -1}
                            >
                              <DropZone
                                onDrop={(tileType, tileId) => handleDrop(tileType, tileId, rowIdx, colIdx)}
                                acceptedTypes={['+x','-x','+x²','-x²','+1','-1']}
                                isOccupied={gridTiles[rowIdx][colIdx] !== null}
                                occupiedTile={gridTiles[rowIdx][colIdx] || undefined}
                                position={rowIdx * 3 + colIdx}
                                className={`border-2 rounded-lg shadow-sm bg-white ${
                                  isFocused
                                    ? 'border-gray-500 ring-2 ring-gray-300' 
                                    : 'border-yellow-400'
                                }`}
                                label={undefined}
                              />
                            </div>
                          );
                        })}
                      </>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Tile Bank */}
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
            {/* Trash Can */}
            <TrashCan onDrop={handleTrashDrop} />
          </div>
        </div>

        {/* Hidden helper text for screen readers */}
        <div id="current-focus-help" className="sr-only" aria-live="polite">
          {currentFocus === 'product-grid' && `Currently focused on product grid cell ${productGridIndex + 1} of 9. Use arrow keys to navigate, spacebar to select tiles.`}
          {currentFocus === 'tile-bank' && `Currently in tile bank. Use arrow keys to navigate tiles, spacebar to select.`}
          {currentFocus === 'feedback' && `Feedback mode. Press Enter to try again${incorrectAttempts >= 2 && !showMeUsed ? ', or Shift for Show Me' : ''}.`}
        </div>

        {/* Step 3 Feedback and Controls */}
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
                    <div className="text-lg font-semibold text-red-700">Remember, -1 times x = -x</div>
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
              {feedback === 'correct' || feedback === 'showme' ? (
                <button 
                  onClick={() => {
                    sounds.click();
                    handleProceed();

                    const message = "Great, now for the final step, what is the product of 3x and (2x minus 1)? Feel free to use the grid to answer!";
                    const captionMessage = "Great, now for the final step, what is the product of 3x and (2x - 1)? Feel free to use the grid to answer!";
                    setShowCaption(true);
                    sendAdminMessage('agent', message, () => {
                      setShowCaption(false);
                    });
                    setCaptionMessage(captionMessage);
                  }} 
                  className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                  onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                  onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                  aria-label="Continue to Step 4"
                >
                 Continue to Step 4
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
                  aria-label="Check your answer. Press Enter as shortcut"
                >
                  Check Answer
                </button>
              )}
            </div>
          </div>

            {/* Caption Display */}
            {showCaption && <CaptionDisplay message={captionMessage} />}

          </div>
        </div>
      </div>
    </DndProvider>
  );
} 