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

export default function Step1({ sendAdminMessage, captionSettings }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [factor1Tiles, setFactor1Tiles] = useState<{type: TileType, position: number}[]>([]);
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

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect' | 'sign-error' | 'showme' | 'fill-all-boxes'>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [showMeUsed, setShowMeUsed] = useState(false);

  // Correct answer for this step (customize as needed)
  const correctTiles: TileType[] = ['+x', '+x', '+x'];

  const hasGameStartedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const handleTryAgain = () => {
    // Clear all tiles
    setFactor1Tiles([]);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        factor1Tiles: []
      }
    }));
    setFeedback(null);
  };

  const handleTilePlacement = (tileType: TileType, position: number) => {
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

  // Click-based tile selection
  const handleTileSelect = (tileType: TileType, tileId: string) => {
    setSelectedTile(tileType);
    setSelectedTileId(tileId);
    // Clear placed tile selection when selecting from tile bank
    setSelectedPlacedTilePosition(null);
    setTileForDeletion(null);
  };

  // Click-based slot placement
  const handleSlotClick = (position: number) => {
    const tileAtPosition = factor1Tiles.find(t => t.position === position);
    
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

  const handleCheck = () => {
    // Check if all 3 boxes are filled first
    if (factor1Tiles.length < 3) {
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
    if (factor1Tiles.length === 3) {
      // Show sign error only if all three tiles are '-x' (i.e., -3x)
      const isThreeNegX = factor1Tiles.every(t => t.type === '-x') && factor1Tiles.length === 3;
      if (isThreeNegX) {
        sounds.wrong();
        setFeedback('sign-error');
        const newAttempts = incorrectAttempts + 1;
        setIncorrectAttempts(newAttempts);
        
        let message = "";
        if (newAttempts === 1) {
          message = "Not quite right, try again.";
        } else if (newAttempts === 2) {
          message = "Use the x tiles from the tile bank.";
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
        const newAttempts = incorrectAttempts + 1;
        setIncorrectAttempts(newAttempts);
        
        let message = "";
        if (newAttempts === 1) {
          message = "Not quite right, try again.";
        } else if (newAttempts === 2) {
          message = "Use the x tiles from the tile bank.";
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

  // Handle keyboard events for escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCancelSelection();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (feedback && feedbackRef.current) {
      setTimeout(() => {
        feedbackRef.current?.focus();
      }, 100);
    }
  }, [feedback]);

  return (
    <div 
      className="w-full min-h-full flex items-center justify-center bg-[#F9FAFB]" 
      style={{ 
        fontFamily: 'Work Sans, Arial, Helvetica, sans-serif'
      }}
      role="main">

          {/* Skip Button */}
          <SkipButton targetTabIndex="7"/>
          
          <div className="w-full flex flex-col items-center justify-center px-4 py-12">

            {/* Header with Step 0 styling */}
            <div className="w-full flex flex-col items-center mb-6">
              <h1 
                className="text-3xl mb-4 text-center text-[#4338CA]" 
                style={{ fontWeight: 400 }}
                tabIndex={3}
              >
                Create Factor 1: <span className='text-4xl' style={{ fontWeight: 700 }}>3x</span>
              </h1>
              <div 
                className="text-lg font-normal text-center" 
                style={{ color: '#6B7280' }}
                tabIndex={3}
              >
                Create Factor 1 by placing tiles that add up to 3x in the top row.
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
                      text="Click on tiles to select them, then click on empty slots in Factor 1 to place them. You can also select placed tiles and click the trash can to delete them."
                      ariaLabel="Tile Bank instructions"
                      tabIndex={1}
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
                          aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 1 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                          tabIndex={7 + index}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (isSelected) {
                                // If already selected, place it in the first available slot
                                const firstEmptyPosition = [0, 1, 2].find(pos => 
                                  !factor1Tiles.find(t => t.position === pos)
                                );
                                if (firstEmptyPosition !== undefined) {
                                  handleSlotClick(firstEmptyPosition);
                                }
                              } else {
                                handleTileSelect(tile.type, tile.id);
                              }
                            }
                          }}
                          className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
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
                    <TrashCan onClick={handleTrashClick} isReadyForDeletion={!!tileForDeletion} />
                  </div>
                </div>
              </div>
            )}

            {/* Centered Grid Layout */}
            <div className="w-full flex justify-center items-center relative">
              <div 
                ref={gridContainerRef}
                className="bg-white rounded-2xl p-12 px-14 shadow-lg relative" 
                style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                role="region"
                aria-labelledby="grid-title"
                aria-describedby="grid-description"
              >
                {/* Info Button for Grid - Top Left Corner */}
                <div className="absolute top-2 left-2">
                  <InfoButton 
                    text="Place tiles from the tile bank into the top row to create Factor 1. Click on already placed tiles to select them, then click the trash can to delete them."
                    ariaLabel="Grid instructions"
                    tabIndex={4}
                  />
                </div>
                <div 
                  id="grid-title" 
                  className="sr-only"
                >
                  Product Grid
                </div>
                <div 
                  id="grid-description" 
                  className="sr-only"
                >
                  Product grid with four sections. Top row is Factor 1 to fill. Left column is Factor 2 for later. Large area shows the product when factors are multiplied.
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
                        role="heading"
                        aria-level={3}
                        aria-label="Factor 1 - Top row, place tiles here"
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
                        role="heading"
                        aria-level={3}
                        aria-label="Factor 2 - Left column, not used in this step"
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
                        role="heading"
                        aria-level={3}
                        aria-label="Product - Answer area, not used in this step"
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
                        {/* Top row: Factor 1 slots - now 3 instead of 4 */}
                        {[0,1,2].map(index => {
                          const tileAtPosition = factor1Tiles.find(t => t.position === index);
                          const isReadyForPlacement = !!(selectedTile && !tileAtPosition);
                          const isMarkedForDeletion = !!(tileForDeletion && tileForDeletion.position === index);
                          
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
                            const isThisTileSelected = selectedPlacedTilePosition === index;
                            ariaLabel = `${positionNames[index]} slot in the top row, currently contains ${tileDesc}. ${isThisTileSelected ? 'Selected for deletion. Click trash can to delete' : 'Click to select for deletion'}`;
                          } else {
                            ariaLabel = `${positionNames[index]} slot in the top row, currently empty. Select tile from tile bank and click here to place`;
                            if (isReadyForPlacement) {
                              let selectedDesc = '';
                              if (selectedTile === '+x') selectedDesc = 'plus x';
                              else if (selectedTile === '-x') selectedDesc = 'minus x';
                              else if (selectedTile === '+x²') selectedDesc = 'plus x squared';
                              else if (selectedTile === '-x²') selectedDesc = 'minus x squared';
                              else if (selectedTile === '+1') selectedDesc = 'plus one';
                              else if (selectedTile === '-1') selectedDesc = 'minus one';
                              ariaLabel = `${positionNames[index]} slot in the top row, ready for ${selectedDesc}. Click to place`;
                            }
                          }
                          
                          if (isMarkedForDeletion) {
                            ariaLabel += '. Ready to delete - click trash can to confirm';
                          }
                          
                          return (
                            <div
                              key={index}
                              role="gridcell"
                              aria-label={ariaLabel}
                              tabIndex={4 + index}
                              onKeyDown={(e) => {
                                if (e.key === 'Delete' || e.key === 'Backspace') {
                                  e.preventDefault();
                                  if (tileAtPosition) {
                                    handleRemoveTile(index);
                                  }
                                } else if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleSlotClick(index);
                                }
                              }}
                            >
                              <Slot
                                onClick={() => handleSlotClick(index)}
                                isOccupied={!!tileAtPosition}
                                occupiedTile={tileAtPosition?.type}
                                position={index}
                                isReadyForPlacement={isReadyForPlacement}
                                isMarkedForDeletion={isMarkedForDeletion}
                                isPlacedTileSelected={selectedPlacedTilePosition === index}
                                className="shadow-sm"
                                label={undefined}
                              />
                            </div>
                          );
                        })}
                        {/* Next 3 rows: Factor 2 drop zone + 3x3 grid */}
                        {[0,1,2].map(rowIdx => (
                          <React.Fragment key={`row-${rowIdx}`}>
                            {/* Factor 2 drop zones - now 3 instead of 4 */}
                            <div
                              role="gridcell"
                              aria-label={`Left column slot ${rowIdx + 1}. Not used in this step`}
                              aria-disabled="true"
                            >
                              <Slot
                                key={`factor2-${rowIdx}`}
                                onClick={() => {}}
                                isOccupied={false}
                                occupiedTile={undefined}
                                className="border-2 border-blue-400 border-opacity-50 rounded-lg shadow-sm bg-white bg-opacity-50"
                                label={undefined}
                              />
                            </div>
                            {/* Product grid cells - now 3x3 instead of 4x4 */}
                            {[0,1,2].map(colIdx => (
                              <div
                                key={`grid-${rowIdx}-${colIdx}`}
                                className="border-2 border-gray-300 bg-gray-50 opacity-40 rounded-lg shadow-sm min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center"
                                role="gridcell"
                                aria-label="Answer area. Not used in this step"
                                aria-disabled="true"
                              />
                            ))}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Tile Bank - absolutely positioned to the right (only when not above) */}
              {!tileBankAbove && (
                <div ref={tileBankRef} className="flex flex-col items-center absolute right-0 transition-all duration-300 ease-in-out">
                <div 
                  className="bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg transition-all duration-300 ease-in-out relative" 
                  style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
                >
                  {/* Info Button for Tile Bank - Top Left Corner */}
                  <div className="absolute top-2 left-2">
                    <InfoButton 
                      text="Click on tiles to select them, then click on empty slots in Factor 1 to place them. You can also select placed tiles and click the trash can to delete them."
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
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 1 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={7 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor1Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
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
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 1 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={9 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor1Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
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
                            aria-label={isSelected ? `You picked the ${tileDescription} tile! Click on an empty slot in Factor 1 to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Click to select and then click empty slot to place.`}
                            tabIndex={11 + index}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (isSelected) {
                                  // If already selected, place it in the first available slot
                                  const firstEmptyPosition = [0, 1, 2].find(pos => 
                                    !factor1Tiles.find(t => t.position === pos)
                                  );
                                  if (firstEmptyPosition !== undefined) {
                                    handleSlotClick(firstEmptyPosition);
                                  }
                                } else {
                                  handleTileSelect(tile.type, tile.id);
                                }
                              }
                            }}
                            className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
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

                <TrashCan onClick={handleTrashClick} isReadyForDeletion={!!tileForDeletion} />
                </div>
              )}
            </div>

            {/* Feedback and Controls */}
            <div className="flex flex-col items-center w-full mt-6">
              {/* Live region for keyboard actions */}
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
                    feedback === 'correct' ? 'Great job! You got it right' :
                    feedback === 'showme' ? 'Correct answer is now shown' :
                    feedback === 'sign-error' ? 'Close! Check the plus and minus signs' :
                    'Not quite right. Try again'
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
                    className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label="Continue to step 2"
                    tabIndex={14}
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
                      className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                                              style={{ 
                          background: '#4F46E5', 
                          color: '#fff', 
                          boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                          fontWeight: 600 
                       }}
                                             onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                       onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                      aria-label="Start over - removes all your tiles"
                      tabIndex={14}
                    >
                      Try Again
                    </button>
                    {(incorrectAttempts >= 2 && !showMeUsed) && (
                      <button 
                        onClick={() => {
                          sounds.click();
                          handleShowMe();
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
                        aria-label="Show the correct answer"
                        tabIndex={15}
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
                    className="px-8 py-3 rounded-2xl font-semibold text-base shadow-lg active:scale-95 transition-all duration-200"
                     style={{ 
                       background: '#4F46E5',   
                       color: '#fff', 
                       boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                       fontWeight: 600 
                     }}
                                         onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                     onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label="Check if your answer is correct"
                    tabIndex={14}
                  >
                    Check Answer
                  </button>
                )}
              </div>

            </div>

            {/* Focus styles */}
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
              button[tabindex="14"]:focus-visible,
              button[tabindex="15"]:focus-visible {
                outline: none !important;
                box-shadow: 0 0 0 3px #fff, 0 0 0 6px #003366 !important;
                border: none !important;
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

              /* Button focus - matches button border radius */
              button[tabindex="1"]:focus-visible,
              button[tabindex="14"]:focus-visible,
              button[tabindex="15"]:focus-visible {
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

          {/* Caption Display */}
          {(showCaption && captionSettings?.enabled) && <CaptionDisplay message={captionMessage} settings={captionSettings} />}          
      </div>
  );
} 