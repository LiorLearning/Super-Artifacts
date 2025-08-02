import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { goToStep } from '../utils/helper';
import Tile from '../components/DraggableTile';
import Slot from '../components/DropZone';
import { TileType } from '../game-state';
import { Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { sounds } from '../utils/sound';
import CaptionDisplay from '../components/CaptionDisplay';
import SkipButton from '../components/SkipButton';
import InfoButton from '../components/InfoButton';

// TrashCan component for discarding tiles
function TrashCan({ onClick, isReadyForDeletion }: { 
  onClick: () => void;
  isReadyForDeletion: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`w-[97%] h-16 mt-6 flex items-center justify-center rounded-2xl shadow-lg transition-all duration-200 ease-in-out cursor-pointer ${
        isReadyForDeletion ? 'bg-red-500' : 'bg-gray-200 hover:bg-gray-300'
      }`}
      style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgb(229, 231, 235, 0.4)` }}
      tabIndex={13}
      aria-label={`Delete area - ${isReadyForDeletion ? 'Press Enter to delete tile' : 'click to delete selected tile'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <Trash2 className={`w-8 h-8 ${isReadyForDeletion ? 'text-white' : 'text-gray-700'}`} />
      <style jsx>{`
        div[tabindex="13"]:focus {
          outline: none !important;
          border: 2px solid white !important;
          box-shadow: 0 0 0 2px #003366 !important;
          border-radius: 16px !important;
        }
        .selected-tile {
          transform: scale(1.05);
          box-shadow: 0 0 0 3px #10b981 !important;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
}

export default function Step2({ sendAdminMessage, captionSettings }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [factor2Tiles, setFactor2Tiles] = useState<{type: TileType, position: number}[]>([]);
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Click-based selection state
  const [selectedTile, setSelectedTile] = useState<TileType | null>(null);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [selectedPlacedTilePosition, setSelectedPlacedTilePosition] = useState<number | null>(null);
  
  // Trash can deletion state
  const [tileForDeletion, setTileForDeletion] = useState<{type: TileType, position: number} | null>(null);
  
  // Tile bank positioning state
  const [tileBankAbove, setTileBankAbove] = useState(false);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const tileBankRef = useRef<HTMLDivElement>(null);
  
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

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect' | 'sign-error' | 'showme' | 'fill-all-boxes'>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [showMeUsed, setShowMeUsed] = useState(false);

  // Correct answer for this step: 2x-1 (any order)
  const correctTiles: TileType[] = ['+x', '+x', '-1'];

  const hasGameStartedRef = useRef(false);
  const keyboardContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);



  // When feedback appears, move focus to it so VoiceOver announces the alert.
  useEffect(() => {
    if (feedback && feedbackRef.current) {
      // Delay to ensure the element is mounted
      setTimeout(() => feedbackRef.current?.focus(), 100);
    }
  }, [feedback]);

  const handleTryAgain = () => {
    // Clear all tiles and return focus to no selection
    setFactor2Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor2Tiles: []
      }
    }));
    setFeedback(null);
  };

  // Click-based tile selection
  const handleTileSelect = (tileType: TileType, tileId: string) => {
    setSelectedTile(tileType);
    setSelectedTileId(tileId);
    // Clear placed tile selection when selecting from tile bank
    setSelectedPlacedTilePosition(null);
    setTileForDeletion(null);
    sounds.drop(); // Audio feedback for selection
  };

  // Click-based slot placement
  const handleSlotClick = (position: number) => {
    const tileAtPosition = factor2Tiles.find(t => t.position === position);
    
    if (selectedTile && selectedTileId && !tileAtPosition) {
      // Place selected tile in empty slot
      handleTilePlacement(selectedTile, position);
      setSelectedTile(null);
      setSelectedTileId(null);
      setSelectedPlacedTilePosition(null);
    } else if (tileAtPosition) {
      // Clear tile bank selection when clicking on placed tile
      setSelectedTile(null);
      setSelectedTileId(null);
      // Select the placed tile for deletion
      setSelectedPlacedTilePosition(position);
      setTileForDeletion({type: tileAtPosition.type, position});
    }
  };

  // Trash can click handler
  const handleTrashClick = () => {
    if (tileForDeletion) {
      handleRemoveTile(tileForDeletion.position);
      setTileForDeletion(null);
      sounds.drop(); // Audio feedback for deletion
    } else if (selectedTile) {
      // Cancel selection if no tile marked for deletion
      setSelectedTile(null);
      setSelectedTileId(null);
    }
  };

  const handleCancelSelection = () => {
    setSelectedTile(null);
    setSelectedTileId(null);
    setSelectedPlacedTilePosition(null);
    setTileForDeletion(null);
  };

  // Collision detection function
  const checkTileBankCollision = useCallback(() => {
    if (!gridContainerRef.current) return;
    
    const gridRect = gridContainerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    // Calculate available space on the right side of the grid
    const availableRightSpace = viewportWidth - gridRect.right;
    const tileBankMinWidth = 280; // Minimum width needed for tile bank
    
    // Check if there's not enough space for the tile bank on the right
    const collision = availableRightSpace < tileBankMinWidth;
    
    setTileBankAbove(collision);
  }, []);

  // Check collision on mount, resize, and zoom
  useEffect(() => {
    const handleResize = () => {
      checkTileBankCollision();
    };
    
    const handleZoom = () => {
      // Small delay to allow zoom to complete
      setTimeout(checkTileBankCollision, 100);
    };

    // Initial check
    checkTileBankCollision();
    
    // Listen for resize events
    window.addEventListener('resize', handleResize);
    
    // Listen for zoom events (wheel + ctrl/cmd)
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        handleZoom();
      }
    };
    
    window.addEventListener('wheel', handleWheel, { passive: true });
    
    // Also check on any DOM changes that might affect layout
    const observer = new ResizeObserver(handleResize);
    if (gridContainerRef.current) {
      observer.observe(gridContainerRef.current);
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', handleWheel);
      observer.disconnect();
    };
  }, [checkTileBankCollision]);



  const handleTilePlacement = (tileType: TileType, position: number) => {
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
      const message = "Now let's create Factor 2. Use Tab to navigate and Enter to select tiles.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
    }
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
    // Check if all 3 boxes are filled first
    if (factor2Tiles.length < 3) {
      sounds.wrong();
      setFeedback('fill-all-boxes');
      const message = "Fill all the boxes first.";
      setShowCaption(true);
      sendAdminMessage('agent', message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
      return;
    }
    
    // All boxes are filled, now check the answer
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
        const newAttempts = incorrectAttempts + 1;
        setIncorrectAttempts(newAttempts);
        
        let message = "";
        if (newAttempts === 1) {
          message = "Not quite right, try again.";
        } else if (newAttempts === 2) {
          message = "Use two x tiles and one minus one.";
        } else {
          message = "Try again or see the answer.";
        }
        
        setShowCaption(true);
        sendAdminMessage('agent', message, () => {
          setShowCaption(false);
        });
        setCaptionMessage(message);
        return;
      } else {
        sounds.wrong();
        setFeedback('incorrect');
        const newAttempts = incorrectAttempts + 1;
        setIncorrectAttempts(newAttempts);
        
        let message = "";
        if (newAttempts === 1) {
          message = "Not quite right, try again.";
        } else if (newAttempts === 2) {
          message = "Use two x tiles and one minus one.";
        } else {
          message = "Try again or see the answer.";
        }
        
        setShowCaption(true);
        sendAdminMessage('agent', message, () => {
          setShowCaption(false);
        });
        setCaptionMessage(message);
        return;
      }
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

  // Handle Escape key to cancel selection
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCancelSelection();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div 
      className="w-full min-h-full flex items-center justify-center" 
      style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}
      role="main"
    >
        {/* Skip Button */}
        <SkipButton targetTabIndex="7"/>
        
        <div
          ref={containerRef}
          className="w-full flex flex-col items-center justify-center">
          <div 
            ref={keyboardContainerRef}
            className="w-full flex flex-col items-center justify-center px-4 py-12" 
            style={{ outline: 'none' }}>

            {/* Header with Step 1 styling */}
            <div className="w-full flex flex-col items-center mb-6">
              <h1 
                className="text-3xl mb-4 text-center text-[#4338CA]" 
                style={{ fontWeight: 400 }}
                tabIndex={2}
              >
                Create Factor 2: <span className='text-4xl' style={{ fontWeight: 700 }}>2x-1</span>
              </h1>
              <div 
                className="text-lg font-normal text-center" 
                style={{ color: '#374151' }}
                tabIndex={3}
                aria-label="Create Factor 2 by placing tiles that add up to 2x minus 1 in the left column."
              >
                Create Factor 2 by placing tiles that add up to 2x-1 in the left column.
              </div>
            </div>

            {/* Dynamic Tile Bank - Positioned above grid when collision detected */}
            {tileBankAbove && (
              <div className="w-full flex justify-center mb-6 transition-all duration-300 ease-in-out">
                <div 
                  ref={tileBankRef}
                  className="bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg transition-all duration-300 ease-in-out relative" 
                  style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                >
                  {/* Info Button for Tile Bank - Top Left Corner */}
                  <div className="absolute top-2 left-2">
                    <InfoButton 
                      text="Click on tiles to select them, then click on empty slots in Factor 2 to place them. You can also select placed tiles and click the trash can to delete them."
                      ariaLabel="Tile Bank instructions"
                      tabIndex={7}
                    />
                  </div>
                  
                  <h2 
                    id="tile-bank-title-top"
                    className="text-lg font-semibold mb-4" 
                    style={{ color: '#4338CA', fontWeight: 600 }}
                  >
                    Tile Bank
                  </h2>

                  <div className="flex flex-wrap gap-3 justify-center max-w-lg">
                    {availableTiles.map((tile, index) => {
                      const isSelected = selectedTileId === tile.id;
                      const tileDescription = tile.type === '+x' ? 'plus x' : 
                                             tile.type === '-x' ? 'minus x' : 
                                             tile.type === '+x²' ? 'plus x squared' : 
                                             tile.type === '-x²' ? 'minus x squared' : 
                                             tile.type === '+1' ? 'plus one' : 'minus one';
                      const positionNames = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];
                      return (
                        <div
                          key={tile.id}
                          className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                          aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 2 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                          tabIndex={7 + index}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (isSelected) {
                                // If already selected, place it in the first available slot
                                const firstEmptyPosition = [0, 1, 2].find(pos => 
                                  !factor2Tiles.find(t => t.position === pos)
                                );
                                if (firstEmptyPosition !== undefined) {
                                  handleSlotClick(firstEmptyPosition);
                                }
                              } else {
                                handleTileSelect(tile.type, tile.id);
                              }
                            }
                          }}
                        >
                          <Tile 
                            tileType={tile.type} 
                            id={tile.id}
                            onClick={() => handleTileSelect(tile.type, tile.id)}
                            isSelected={isSelected}
                          />
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="mt-4 w-full flex justify-center">
                    <TrashCan 
                      onClick={handleTrashClick} 
                      isReadyForDeletion={!!tileForDeletion} 
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Centered Grid Layout */}
            <div className="w-full flex justify-center items-center relative">
              <div 
                ref={gridContainerRef}
                className="bg-white rounded-2xl p-12 px-14 shadow-lg transition-all duration-300 ease-in-out relative" 
                style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
              >
                {/* Info Button for Grid - Top Left Corner */}
                <div className="absolute top-2 left-2">
                  <InfoButton 
                    text="Place tiles from the tile bank into the left column to create Factor 2. Click on already placed tiles to select them, then click the trash can to delete them."
                    ariaLabel="Grid instructions"
                    tabIndex={4}
                  />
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
                          color: '#4338CA',
                          fontWeight: 600,
                        }}
                        className="text-lg font-semibold"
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
                          color: '#4338CA',
                          fontWeight: 600,
                        }}
                        className="text-lg font-semibold"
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
                          color: '#4338CA',
                          fontWeight: 600,
                        }}
                        className="text-lg font-semibold"
                      >
                        Product
                      </div>
                      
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
                          background: '#4338CA',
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
                          background: '#4338CA',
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
                        aria-label="Product grid"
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
                            className="border-2 border-green-400 rounded-lg shadow-sm bg-green-50 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center text-green-800"
                            role="gridcell"
                            aria-label={`Factor 1 position ${index + 1} of 3. Contains ${factor1Tiles[index]}. Already completed`}
                            aria-disabled="true"
                          >
                            {factor1Tiles[index]}
                          </div>
                        ))}
                        {/* Next 3 rows: Factor 2 drop zone + 3x3 grid */}
                        {[0,1,2].map(rowIdx => {
                          const tileAtPosition = factor2Tiles.find(t => t.position === rowIdx);
                          const isReadyForPlacement = !!(selectedTile && !tileAtPosition);
                          const isMarkedForDeletion = !!(tileForDeletion && tileForDeletion.position === rowIdx);
                          
                          // Create intuitive aria-labels for students
                          let ariaLabel = '';
                          const positionNames = ['First', 'Second', 'Third'];
                          
                          if (tileAtPosition) {
                            let tileDesc = '';
                            if (tileAtPosition.type === '+x') tileDesc = 'plus x';
                            else if (tileAtPosition.type === '-x') tileDesc = 'minus x';
                            else if (tileAtPosition.type === '+x²') tileDesc = 'plus x squared';
                            else if (tileAtPosition.type === '-x²') tileDesc = 'minus x squared';
                            else if (tileAtPosition.type === '+1') tileDesc = 'plus one';
                            else if (tileAtPosition.type === '-1') tileDesc = 'minus one';
                            const isThisTileSelected = selectedPlacedTilePosition === rowIdx;
                            ariaLabel = `${positionNames[rowIdx]} slot in the left column, currently contains ${tileDesc}. ${isThisTileSelected ? 'Selected for deletion. Click trash can to delete' : 'Click to select for deletion'}`;
                          } else {
                            ariaLabel = `${positionNames[rowIdx]} slot in the left column, currently empty. Select tile from tile bank and click here to place`;
                            if (isReadyForPlacement) {
                              let selectedDesc = '';
                              if (selectedTile === '+x') selectedDesc = 'plus x';
                              else if (selectedTile === '-x') selectedDesc = 'minus x';
                              else if (selectedTile === '+x²') selectedDesc = 'plus x squared';
                              else if (selectedTile === '-x²') selectedDesc = 'minus x squared';
                              else if (selectedTile === '+1') selectedDesc = 'plus one';
                              else if (selectedTile === '-1') selectedDesc = 'minus one';
                              ariaLabel = `${positionNames[rowIdx]} slot in the left column, ready for ${selectedDesc}. Click to place`;
                            }
                          }
                          
                          if (isMarkedForDeletion) {
                            ariaLabel += '. Ready to delete - click trash can to confirm';
                          }
                          
                          return (
                            <React.Fragment key={`row-${rowIdx}`}>
                              {/* Factor 2 slots - now active */}
                              <div
                                role="gridcell"
                                aria-label={ariaLabel}
                                tabIndex={4 + rowIdx}
                                onKeyDown={(e) => {
                                  if (e.key === 'Delete' || e.key === 'Backspace') {
                                    e.preventDefault();
                                    if (tileAtPosition) {
                                      handleRemoveTile(rowIdx);
                                    }
                                  } else if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleSlotClick(rowIdx);
                                  }
                                }}
                              >
                              <Slot
                                onClick={() => handleSlotClick(rowIdx)}
                                isOccupied={!!tileAtPosition}
                                occupiedTile={tileAtPosition?.type}
                                position={rowIdx}
                                isReadyForPlacement={isReadyForPlacement}
                                isMarkedForDeletion={isMarkedForDeletion}
                                isPlacedTileSelected={selectedPlacedTilePosition === rowIdx}
                                className="shadow-sm"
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
                          </React.Fragment>
                        );
                      })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Tile Bank - positioned to the right (only when not above) */}
              {!tileBankAbove && (
                <div ref={tileBankRef} className="flex flex-col items-center absolute right-0 transition-all duration-300 ease-in-out">
                <div 
                  className="bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg transition-all duration-300 ease-in-out relative" 
                  style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                >
                  {/* Info Button for Tile Bank - Top Left Corner */}
                  <div className="absolute top-2 left-2">
                    <InfoButton 
                      text="Click on tiles to select them, then click on empty slots in Factor 2 to place them. You can also select placed tiles and click the trash can to delete them."
                      ariaLabel="Tile Bank instructions"
                      tabIndex={7}
                      dropdownPosition="right"
                    />
                  </div>
                  
                  <h2 
                    id="tile-bank-title"
                    className="text-lg font-semibold mb-4" 
                    style={{ color: '#4338CA', fontWeight: 600 }}
                  >
                    Tile Bank
                  </h2>
                  <div 
                    className="flex flex-col gap-2"
                  >
                    <div className="flex gap-3">
                      {availableTiles.slice(0,2).map((tile, index) => {
                        const isSelected = selectedTileId === tile.id;
                        const tileDescription = tile.type === '+x' ? 'plus x' : 
                                               tile.type === '-x' ? 'minus x' : 
                                               tile.type === '+x²' ? 'plus x squared' : 
                                               tile.type === '-x²' ? 'minus x squared' : 
                                               tile.type === '+1' ? 'plus one' : 'minus one';
                        const positionNames = ['First', 'Second'];
                        return (
                          <div
                            key={tile.id}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 2 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={7 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor2Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                          >
                            <Tile 
                              tileType={tile.type} 
                              id={tile.id}
                              onClick={() => handleTileSelect(tile.type, tile.id)}
                              isSelected={isSelected}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-3">
                      {availableTiles.slice(2,4).map((tile, index) => {
                        const isSelected = selectedTileId === tile.id;
                        const tileDescription = tile.type === '+x' ? 'plus x' : 
                                               tile.type === '-x' ? 'minus x' : 
                                               tile.type === '+x²' ? 'plus x squared' : 
                                               tile.type === '-x²' ? 'minus x squared' : 
                                               tile.type === '+1' ? 'plus one' : 'minus one';
                        const positionNames = ['Third', 'Fourth'];
                        return (
                          <div
                            key={tile.id}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 2 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={9 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor2Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                          >
                            <Tile 
                              tileType={tile.type} 
                              id={tile.id}
                              onClick={() => handleTileSelect(tile.type, tile.id)}
                              isSelected={isSelected}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-3">
                      {availableTiles.slice(4,6).map((tile, index) => {
                        const isSelected = selectedTileId === tile.id;
                        const tileDescription = tile.type === '+x' ? 'plus x' : 
                                               tile.type === '-x' ? 'minus x' : 
                                               tile.type === '+x²' ? 'plus x squared' : 
                                               tile.type === '-x²' ? 'minus x squared' : 
                                               tile.type === '+1' ? 'plus one' : 'minus one';
                        const positionNames = ['Fifth', 'Sixth'];
                        return (
                          <div
                            key={tile.id}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 2 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={11 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor2Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                          >
                            <Tile 
                              tileType={tile.type} 
                              id={tile.id}
                              onClick={() => handleTileSelect(tile.type, tile.id)}
                              isSelected={isSelected}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <TrashCan 
                  onClick={handleTrashClick} 
                  isReadyForDeletion={!!tileForDeletion} 
                />
                </div>
              )}
            </div>

            {/* Feedback and Controls */}
            <div className="flex flex-col items-center w-full mt-6">
              {/* Live region for action announcements */}
              <div 
                className="sr-only" 
                aria-live="assertive" 
                aria-label="Action announcements"
              >
                {selectedTile && !selectedPlacedTilePosition && `${selectedTile === '+x' ? 'Plus x' : selectedTile === '-x' ? 'Minus x' : selectedTile === '+x²' ? 'Plus x squared' : selectedTile === '-x²' ? 'Minus x squared' : selectedTile === '+1' ? 'Plus one' : 'Minus one'} tile selected from tile bank. Click on empty slot to place it`}
                {selectedPlacedTilePosition !== null && tileForDeletion && `${tileForDeletion.type === '+x' ? 'Plus x' : tileForDeletion.type === '-x' ? 'Minus x' : tileForDeletion.type === '+x²' ? 'Plus x squared' : tileForDeletion.type === '-x²' ? 'Minus x squared' : tileForDeletion.type === '+1' ? 'Plus one' : 'Minus one'} tile selected for deletion. Click trash can to confirm`}
              </div>

              {feedback && (
                <div 
                  ref={feedbackRef}
                  tabIndex={14}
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
                      <div className="text-lg font-semibold text-red-700">
                        Remember, -1 times <span className="italic">x</span> = -<span className="italic">x</span>
                      </div>
                    </>
                  )}
                  {feedback === 'showme' && (
                    <>
                      <CheckCircle className="text-green-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-green-700">The correct tiles are now in place</div>
                    </>
                  )}
                  {feedback === 'fill-all-boxes' && (
                    <>
                      <AlertCircle className="text-red-500 w-8 h-8 mb-1" aria-hidden="true" />
                      <div className="text-lg font-semibold text-red-700">Fill all the boxes</div>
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
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label="Proceed to next step"
                    tabIndex={15}
                  >
                    Proceed
                  </button>
                ) : feedback === 'incorrect' || feedback === 'sign-error' || feedback === 'fill-all-boxes' ? (
                  <>
                    <button 
                      onClick={() => {
                        sounds.click();
                        handleTryAgain();
                      }} 
                      className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
                      style={{ 
                        background: '#4F46E5', 
                        color: '#fff', 
                        boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                        fontWeight: 600 
                      }}
                      onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                      onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                      aria-label="Try again. This will clear all tiles and let you start over"
                      tabIndex={15}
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
                        style={{
                          background: '#4F46E5', 
                          color: '#fff', 
                          boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                          fontWeight: 600 
                        }}
                        onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                        onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                        aria-label="Show me the correct answer. Press Shift key as shortcut"
                        tabIndex={16}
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
                    style={{ 
                      background: '#4F46E5',   
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label={`Check your answer. ${factor2Tiles.length} of 3 tiles placed. ${factor2Tiles.length === 3 ? 'Ready to check' : 'You can check even with fewer tiles'}`}
                    tabIndex={15}
                  >
                    Check Answer
                  </button>
                )}
              </div>

            </div>

            {/* Focus styles - matching Step 1 exactly */}
            <style jsx>{`
              /* Base focus styles - thicker ring that follows element shape */
              button[tabindex="1"]:focus-visible,
              h1[tabindex="2"]:focus-visible,
              div[tabindex="3"]:focus-visible,
              div[tabindex="4"]:focus-visible,
              div[tabindex="5"]:focus-visible,
              div[tabindex="6"]:focus-visible,
              div[tabindex="7"]:focus-visible,
              div[tabindex="8"]:focus-visible,
              div[tabindex="9"]:focus-visible,
              div[tabindex="10"]:focus-visible,
              div[tabindex="11"]:focus-visible,
              div[tabindex="12"]:focus-visible,
              div[tabindex="13"]:focus-visible,
              button[tabindex="14"]:focus-visible,
              button[tabindex="15"]:focus-visible,
              button[tabindex="16"]:focus-visible {
                outline: none !important;
                box-shadow: 0 0 0 3px #fff, 0 0 0 6px #003366 !important;
                border: none !important;
              }

              /* Captions button focus - matches captions button border radius */
              button[tabindex="1"]:focus-visible {
                border-radius: 50% !important;
              }
              
              /* Heading focus - matches heading border radius */
              h1[tabindex="2"]:focus-visible {
                border-radius: 8px !important;
              }

              /* Instructions text focus - matches text element shape */
              div[tabindex="3"]:focus-visible {
                border-radius: 8px !important;
              }

              /* Drop zone focus - matches drop zone border radius */
              div[tabindex="4"]:focus-visible,
              div[tabindex="5"]:focus-visible,
              div[tabindex="6"]:focus-visible {
                border-radius: 12px !important;
              }

              /* Tile bank focus - matches tile border radius */
              div[tabindex="7"]:focus-visible,
              div[tabindex="8"]:focus-visible,
              div[tabindex="9"]:focus-visible,
              div[tabindex="10"]:focus-visible,
              div[tabindex="11"]:focus-visible,
              div[tabindex="12"]:focus-visible {
                border-radius: 12px !important;
              }

              /* Trash can focus - matches trash can border radius */
              div[tabindex="13"]:focus-visible {
                border-radius: 16px !important;
              }

              /* Feedback alert focus */
              div[tabindex="14"]:focus-visible {
                border-radius: 16px !important;
              }

              /* Button focus - matches button border radius */
              button[tabindex="15"]:focus-visible,
              button[tabindex="16"]:focus-visible {
                border-radius: 16px !important;
              }

              /* Better selected tile visual */
              .selected-tile {
                position: relative;
                transform: scale(1.05);
                z-index: 10;
              }

              .selected-tile::before {
                content: '';
                position: absolute;
                top: -4px;
                left: -4px;
                right: -4px;
                bottom: -4px;
                background: linear-gradient(45deg, #3B82F6, #1D4ED8, #3B82F6);
                border-radius: 12px;
                z-index: -1;
                animation: selectedGlow 2s ease-in-out infinite;
              }

              .selected-tile::after {
                content: '';
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                background: white;
                border-radius: 10px;
                z-index: -1;
              }

              @keyframes selectedGlow {
                0%, 100% {
                  opacity: 0.8;
                  transform: scale(1);
                }
                50% {
                  opacity: 1;
                  transform: scale(1.02);
                }
              }

              /* Better drop zone ready state */
              .ring-4.ring-green-700 {
                position: relative;
                animation: readyPulse 1.5s ease-in-out infinite;
              }

              .ring-4.ring-green-700::before {
                content: '';
                position: absolute;
                top: -4px;
                left: -4px;
                right: -4px;
                bottom: -4px;
                background: linear-gradient(45deg, #15803d, #166534, #15803d);
                border-radius: 12px;
                z-index: -1;
                animation: readyGlow 1.5s ease-in-out infinite;
              }

              /* Marked for deletion state */
              .ring-4.ring-red-500 {
                position: relative;
                animation: deletionPulse 1s ease-in-out infinite;
              }

              .ring-4.ring-red-500::before {
                content: '';
                position: absolute;
                top: -4px;
                left: -4px;
                right: -4px;
                bottom: -4px;
                background: linear-gradient(45deg, #EF4444, #DC2626, #EF4444);
                border-radius: 12px;
                z-index: -1;
                animation: deletionGlow 1s ease-in-out infinite;
              }

              @keyframes readyPulse {
                0%, 100% {
                  opacity: 0.75;
                }
                50% {
                  opacity: 1;
                }
              }

              @keyframes readyGlow {
                0%, 100% {
                  opacity: 0.6;
                  transform: scale(1);
                }
                50% {
                  opacity: 0.9;
                  transform: scale(1.01);
                }
              }

              @keyframes deletionPulse {
                0%, 100% {
                  opacity: 0.75;
                }
                50% {
                  opacity: 1;
                }
              }

              @keyframes deletionGlow {
                0%, 100% {
                  opacity: 0.6;
                  transform: scale(1);
                }
                50% {
                  opacity: 0.9;
                  transform: scale(1.01);
                }
              }
            `}</style>


          </div>
        </div>
            {/* Caption Display */}
            {(showCaption && captionSettings?.enabled) && <CaptionDisplay message={captionMessage} settings={captionSettings} />}
      </div>
  );
} 