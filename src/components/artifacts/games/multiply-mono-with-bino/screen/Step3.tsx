import React, { useEffect, useState, useRef } from 'react';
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
function TrashCan({ onDrop, onKeyboardActivation, isReadyForDeletion }: { 
  onDrop: (tileType: TileType, tileId: string) => void;
  onKeyboardActivation: () => void;
  isReadyForDeletion: boolean;
}) {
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

  const isActive = isOver || isReadyForDeletion;

  return (
    <div
      ref={drop as any}
      className={`w-[97%] h-16 mt-6 flex items-center justify-center rounded-2xl shadow-lg transition-all duration-200 ease-in-out ${
        isActive ? 'bg-red-500' : 'bg-gray-200'
      }`}
      style={{ cursor: 'pointer', boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgb(229, 231, 235, 0.4)` }}
      tabIndex={18}
      aria-label={`Trash can - ${isReadyForDeletion ? 'Ready to delete selected tile. Enter to confirm.' : 'Drop tiles here to remove them'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onKeyboardActivation();
        }
      }}
    >
      <Trash2 className={`w-8 h-8 ${isActive ? 'text-white' : 'text-gray-700'}`} />
      <style jsx>{`
        div[tabindex="18"]:focus {
          outline: none !important;
          border: 2px solid white !important;
          box-shadow: 0 0 0 2px #003366 !important;
          border-radius: 16px !important;
        }
      `}</style>
    </div>
  );
}

export default function Step3({ sendAdminMessage, captionsEnabled }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Keyboard drag and drop state - matching Step 2
  const [keyboardMode, setKeyboardMode] = useState(false);
  const [selectedTile, setSelectedTile] = useState<TileType | null>(null);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  
  // Trash can deletion state
  const [tileForDeletion, setTileForDeletion] = useState<{type: TileType, row: number, col: number} | null>(null);
  
  // VoiceOver announcement state
  const [announcementMessage, setAnnouncementMessage] = useState<string>('');
  
  // Scaling state
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(700);
  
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
  const containerRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [isZoomMode, setIsZoomMode] = useState<boolean>(false);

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

  // Enhanced zoom detection with proper top-left anchoring
  useEffect(() => {
    console.log('Layout detection useEffect running...');
    const container = containerRef.current;
    if (!container) return;

    const detectLayout = () => {
      // Base dimensions for accessibility zoom mode
      const baseWidth = width;
      const baseHeight = height;
      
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
  }, [width, height]);

  useEffect(() => {
    if (!hasGameStartedRef.current) { 
      hasGameStartedRef.current = true;
      const message = "Great job! Now let's complete the product grid.";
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

  // Focus feedback when it changes
  useEffect(() => {
    if (feedback && feedbackRef.current) {
      // Small delay to ensure the element is rendered
      setTimeout(() => {
        feedbackRef.current?.focus();
      }, 100);
    }
  }, [feedback]);

  // Calculate expected grid values
  const expectedGrid = factor2Tiles.map((factor2, row) => 
    factor1Tiles.map((factor1, col) => multiplyTiles(factor2, factor1))
  );

  const handleTryAgain = () => {
    // Clear all tiles and return focus to no selection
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
    
    // Announce the reset
    setAnnouncementMessage('All tiles cleared from product grid. You can start over.');
  };

  // Helper function to convert tile type to readable description
  const getTileDescription = (tileType: TileType): string => {
    switch (tileType) {
      case '+x': return 'plus x';
      case '-x': return 'minus x';
      case '+x²': return 'plus x squared';
      case '-x²': return 'minus x squared';
      case '+1': return 'plus one';
      case '-1': return 'minus one';
      default: return tileType;
    }
  };

  const handleTileSelect = (tileType: TileType, tileId: string) => {
    setSelectedTile(tileType);
    setSelectedTileId(tileId);
    setKeyboardMode(true);
    setTileForDeletion(null); // Clear any previous deletion selection
    sounds.drop(); // Audio feedback for selection
    
    // Update announcement for VoiceOver immediately
    const description = getTileDescription(tileType);
    setAnnouncementMessage(`${description} tile selected. Navigate to an empty slot in the product grid and press Enter to place it there.`);
  };

  const handleDrop = (tileType: TileType, tileId: string, row: number, col: number) => {
    // Play drop sound
    sounds.drop();
    
    const description = getTileDescription(tileType);
    const positionNames = ['first', 'second', 'third'];
    
    setGridTiles(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = tileType;
      
      // Update game state with correct TilePlacement structure
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: newGrid.flat().map((tile, index) => ({
            id: `grid-${Math.floor(index / 3)}-${index % 3}`,
            type: tile || '+1', // fallback for nulls
            position: { row: Math.floor(index / 3), col: index % 3 }
          })).filter(item => item.type !== null)
        }
      }));
      
      return newGrid;
    });
    
    // Clear any existing announcement first, then announce new status to interrupt VoiceOver
    setAnnouncementMessage('');
    setTimeout(() => {
      setAnnouncementMessage(`Row ${positionNames[row]}, column ${positionNames[col]}, currently contains ${description} tile.`);
    }, 50);
    
    // Move focus to the slot where the tile was placed after announcement is read
    setTimeout(() => {
      const gridIndex = row * 3 + col;
      const slotElement = document.querySelector(`[tabindex="${4 + gridIndex}"]`) as HTMLElement;
      if (slotElement) {
        slotElement.focus();
      }
    }, 800); // Longer delay to allow VoiceOver to read the placement announcement first
  };

  const handleZonePlacement = (row: number, col: number) => {
    if (selectedTile && selectedTileId) {
      handleDrop(selectedTile, selectedTileId, row, col);
      setSelectedTile(null);
      setSelectedTileId(null);
      setKeyboardMode(false);
    }
  };

  const handleTrashCanActivation = () => {
    if (tileForDeletion) {
      const description = getTileDescription(tileForDeletion.type);
      const positionNames = ['first', 'second', 'third'];
      
      handleRemoveTile(tileForDeletion.row, tileForDeletion.col);
      setTileForDeletion(null);
      sounds.drop(); // Audio feedback for deletion
      
      // Announce the deletion
      setAnnouncementMessage(`${description} tile removed from row ${positionNames[tileForDeletion.row]}, column ${positionNames[tileForDeletion.col]}.`);
    }
  };

  // Add a handler to remove a tile from grid when dropped on trash
  const handleTrashDrop = (tileType: TileType, tileId: string) => {
    // Play drop sound for trash drop
    sounds.drop();
    
    // Extract position from tileId if it's from a placed tile
    const positionMatch = tileId.match(/grid-(\d+)-(\d+)/);
    if (positionMatch) {
      const row = parseInt(positionMatch[1]);
      const col = parseInt(positionMatch[2]);
      handleRemoveTile(row, col);
    }
  };

  const handleRemoveTile = (row: number, col: number) => {
    sounds.drop();
    
    // Find the tile at this position for the announcement
    const tileAtPosition = gridTiles[row][col];
    
    setGridTiles(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = null;
      
      // Update game state with correct TilePlacement structure
      setGameStateRef(prevState => ({
        ...prevState,
        state1: {
          ...prevState.state1,
          gridPlacements: newGrid.flat().map((tile, index) => ({
            id: `grid-${Math.floor(index / 3)}-${index % 3}`,
            type: tile || '+1', // fallback for nulls
            position: { row: Math.floor(index / 3), col: index % 3 }
          })).filter(item => item.type !== null)
        }
      }));
      
      return newGrid;
    });
    
    // Announce the removal if we found a tile
    if (tileAtPosition) {
      const description = getTileDescription(tileAtPosition);
      const positionNames = ['first', 'second', 'third'];
      setAnnouncementMessage(`${description} tile removed from row ${positionNames[row]}, column ${positionNames[col]}.`);
    }
  };

  // Focus management - removed old currentFocus logic

  const handleCheck = () => {
    // Check if grid is complete and correct
    let correct = true;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (gridTiles[row][col] !== expectedGrid[row][col]) {
          correct = false;
          break;
        }
      }
      if (!correct) break;
    }
    
    if (correct) {
      sounds.correct();
      setFeedback('correct');
      setIncorrectAttempts(0);
      } else {
        sounds.wrong();
        setFeedback('incorrect');
        setIncorrectAttempts(attempts => attempts + 1);
    }
  };

  const handleProceed = () => {
    setFeedback(null);
    setIncorrectAttempts(0);
    setShowMeUsed(false);
    goToStep('first', setGameStateRef, 4);
  };

  const handleShowMe = () => {
    setShowMeUsed(true);
    setFeedback('showme');
    setGridTiles(expectedGrid);
    
    // Update game state with correct grid
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        gridPlacements: expectedGrid.flat().map((tile, index) => ({
          id: `grid-${Math.floor(index / 3)}-${index % 3}`,
          type: tile,
          position: { row: Math.floor(index / 3), col: index % 3 }
        })).filter(item => item.type !== null)
      }
    }));
    
    // Announce the correct answer placement
    setAnnouncementMessage('Correct answer shown. The product grid has been filled with the correct multiplication results.');
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div 
        className="w-full h-full flex items-center justify-center overflow-x-hidden" 
        style={{ 
          background: '#F9FAFB', 
          fontFamily: 'Work Sans, Arial, Helvetica, sans-serif'
        }}
        role="main"
      >
        <div
          ref={containerRef}
          style={{ width: width, height: height }}
          className="flex flex-col items-center justify-center origin-center"
        >
          {/* Live region for screen reader announcements - placed at top for better VoiceOver pickup */}
          <div 
            key={announcementMessage} 
            className="sr-only" 
            aria-live="assertive" 
            aria-atomic="true"
            role="status"
            aria-label="Screen reader announcements"
          >
            {announcementMessage}
          </div>
          
          <div 
            ref={keyboardContainerRef}
            className="w-full flex flex-col items-center justify-center px-4 py-12" 
            style={{ outline: 'none' }}>
        
        {/* Header with consistent styling */}
        <div className="w-full flex flex-col items-center mb-6">
          <h1 
            className="text-3xl mb-4 text-center" 
            style={{ color: '#4338CA', fontWeight: 700 }}
            tabIndex={2}
          >
            Complete the Product
          </h1>
          <div 
            className="text-lg font-normal text-center" 
            style={{ color: '#374151' }}
            tabIndex={3}
          >
            Drag tiles that represent the product of their respective row and column tiles.
          </div>
        </div>

        {/* Centered Grid Layout */}
        <div className="w-full flex justify-center items-center">
          <div 
              className="bg-white rounded-2xl p-12 px-14 shadow-lg mx-[350px] translate-x-[90px]" 
                style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
          >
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
                      color: '#4338CA',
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
                      color: '#4338CA',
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
                      color: '#4338CA',
                      fontWeight: 600,
                    }}
                    className="text-lg font-semibold"
                    role="text"
                    aria-label="Product label"
                  >
                    Product
                  </div>
                  
                  {/* Factor 1 background highlight - completed */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '5.5rem',
                      top: '-0.5rem',
                      width: 'calc(15rem + 3rem)',
                      height: '6rem',
                      background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                      borderRadius: '0.75rem',
                      opacity: 0.4,
                      zIndex: 0,
                    }}
                    aria-hidden="true"
                  />
                  {/* Factor 2 background highlight - completed */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-0.5rem',
                      top: '5.5rem',
                      width: '6rem',
                      height: 'calc(15rem + 2rem)',
                      background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                      borderRadius: '0.75rem',
                      opacity: 0.4,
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
                      background: '#4338CA',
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
                        className="border-2 border-green-400 rounded-lg shadow-sm bg-green-50 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center text-green-800"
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
                          className="border-2 border-green-400 rounded-lg shadow-sm bg-green-50 min-w-[4rem] min-h-[3rem] px-4 py-2 font-bold text-lg text-center flex items-center justify-center text-green-800"
                          role="gridcell"
                          aria-label={`Factor 2 position ${rowIdx + 1} of 3. Contains ${factor2Tiles[rowIdx]}. Already completed`}
                          aria-disabled="true"
                        >
                          {factor2Tiles[rowIdx]}
                        </div>
                        {/* Product grid cells - now active */}
                        {[0,1,2].map(colIdx => {
                          const gridIndex = rowIdx * 3 + colIdx;
                          const currentTile = gridTiles[rowIdx][colIdx];
                          const isReadyForPlacement = keyboardMode && selectedTile && !currentTile;
                          const isMarkedForDeletion = tileForDeletion && tileForDeletion.row === rowIdx && tileForDeletion.col === colIdx;
                          
                          // Create intuitive aria-labels that describe the mathematical operation
                          let ariaLabel = '';
                          
                          // Get the factor descriptions
                          const factor1Desc = getTileDescription(factor1Tiles[colIdx]);
                          const factor2Desc = getTileDescription(factor2Tiles[rowIdx]);
                          
                          if (currentTile) {
                            const tileDesc = getTileDescription(currentTile);
                            ariaLabel = `Product of ${factor1Desc} times ${factor2Desc}, currently contains ${tileDesc}. Press Delete to remove`;
                          } else {
                            ariaLabel = `Product of ${factor1Desc} times ${factor2Desc}, currently empty. Pick tile from tile bank on the right to place here`;
                            if (isReadyForPlacement) {
                              const selectedDesc = getTileDescription(selectedTile);
                              ariaLabel = `Product of ${factor1Desc} times ${factor2Desc}, ready for ${selectedDesc}. Press Enter to place`;
                            }
                          }
                          
                          if (isMarkedForDeletion) {
                            ariaLabel += '. Ready to delete - press Enter to confirm';
                          }
                          
                          return (
                            <div
                              key={`grid-${rowIdx}-${colIdx}-${keyboardMode ? selectedTile || 'none' : 'none'}-${!!currentTile}`}
                              role="gridcell"
                              aria-label={ariaLabel}
                              tabIndex={4 + gridIndex}
                              onKeyDown={(e) => {
                                if (e.key === 'Delete' || e.key === 'Backspace') {
                                  e.preventDefault();
                                  if (currentTile) {
                                    handleRemoveTile(rowIdx, colIdx);
                                  }
                                } else if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  if (isReadyForPlacement) {
                                    handleZonePlacement(rowIdx, colIdx);
                                  } else if (currentTile && !tileForDeletion) {
                                    // Select tile for trash can deletion
                                    setTileForDeletion({type: currentTile, row: rowIdx, col: colIdx});
                                    const description = getTileDescription(currentTile);
                                    const positionNames = ['first', 'second', 'third'];
                                    setAnnouncementMessage(`${description} tile in row ${positionNames[rowIdx]}, column ${positionNames[colIdx]} marked for deletion. Navigate to trash can and press Enter to confirm deletion.`);
                                  }
                                }
                              }}
                            >
                              <DropZone
                                key={`dropzone-${rowIdx}-${colIdx}-${keyboardMode ? selectedTile || 'none' : 'none'}-${!!currentTile}`}
                                onDrop={(tileType, tileId) => handleDrop(tileType, tileId, rowIdx, colIdx)}
                                acceptedTypes={['+x','-x','+x²','-x²','+1','-1']}
                                isOccupied={!!currentTile}
                                occupiedTile={currentTile || undefined}
                                row={rowIdx}
                                col={colIdx}
                                className={`shadow-sm ${isReadyForPlacement ? 'ring-4 ring-green-500 ring-opacity-75 bg-green-50' : ''} ${isMarkedForDeletion ? 'ring-4 ring-red-500 ring-opacity-75 bg-red-50' : ''}`}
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
          <div className="flex flex-col items-center -translate-x-[120px]">
            <div 
              className={`bg-white rounded-2xl p-6 flex flex-col items-center shadow-lg ${
                keyboardMode ? 'ring-2 ring-pink-400' : ''
              }`} 
              style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}
            >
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
                    const isSelected = keyboardMode && selectedTileId === tile.id;
                    const tileDescription = getTileDescription(tile.type);
                    const positionNames = ['First', 'Second'];
                    return (
                      <div
                        key={tile.id}
                        role="button"
                        aria-pressed={isSelected}
                        className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                        aria-label={isSelected ? `${tileDescription} tile ready to place. Tab to an empty slot in the product grid and press Enter to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Press enter to select and navigate to empty slot to place.`}
                        tabIndex={13 + index}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isSelected) {
                              // If already selected, place it in the first available grid position
                              let firstEmptyRow = -1, firstEmptyCol = -1;
                              for (let row = 0; row < 3; row++) {
                                for (let col = 0; col < 3; col++) {
                                  if (!gridTiles[row][col]) {
                                    firstEmptyRow = row;
                                    firstEmptyCol = col;
                                    break;
                                  }
                                }
                                if (firstEmptyRow !== -1) break;
                              }
                              if (firstEmptyRow !== -1 && firstEmptyCol !== -1) {
                                handleZonePlacement(firstEmptyRow, firstEmptyCol);
                              }
                            } else {
                              handleTileSelect(tile.type, tile.id);
                            }
                          }
                        }}
                      >
                        <DraggableTile 
                          tileType={tile.type} 
                          id={tile.id}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  {availableTiles.slice(2,4).map((tile, index) => {
                    const isSelected = keyboardMode && selectedTileId === tile.id;
                    const tileDescription = getTileDescription(tile.type);
                    const positionNames = ['Third', 'Fourth'];
                    return (
                      <div
                        key={tile.id}
                        role="button"
                        aria-pressed={isSelected}
                        className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                        aria-label={isSelected ? `${tileDescription} tile ready to place. Tab to an empty slot in the product grid and press Enter to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Press enter to select and navigate to empty slot to place.`}
                        tabIndex={15 + index}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isSelected) {
                              // If already selected, place it in the first available grid position
                              let firstEmptyRow = -1, firstEmptyCol = -1;
                              for (let row = 0; row < 3; row++) {
                                for (let col = 0; col < 3; col++) {
                                  if (!gridTiles[row][col]) {
                                    firstEmptyRow = row;
                                    firstEmptyCol = col;
                                    break;
                                  }
                                }
                                if (firstEmptyRow !== -1) break;
                              }
                              if (firstEmptyRow !== -1 && firstEmptyCol !== -1) {
                                handleZonePlacement(firstEmptyRow, firstEmptyCol);
                              }
                            } else {
                              handleTileSelect(tile.type, tile.id);
                            }
                          }
                        }}
                      >
                        <DraggableTile 
                          tileType={tile.type} 
                          id={tile.id}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  {availableTiles.slice(4,6).map((tile, index) => {
                    const isSelected = keyboardMode && selectedTileId === tile.id;
                    const tileDescription = getTileDescription(tile.type);
                    const positionNames = ['Fifth', 'Sixth'];
                    return (
                      <div
                        key={tile.id}
                        role="button"
                        aria-pressed={isSelected}
                        className={`${isSelected ? 'selected-tile' : ''} transition-all duration-200`}
                        aria-label={isSelected ? `${tileDescription} tile ready to place. Tab to an empty slot in the product grid and press Enter to place it there` : `${tileDescription.charAt(0).toUpperCase() + tileDescription.slice(1)} tile in the tile bank. ${positionNames[index]} of six available tiles. Press enter to select and navigate to empty slot to place.`}
                        tabIndex={17 + index}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isSelected) {
                              // If already selected, place it in the first available grid position
                              let firstEmptyRow = -1, firstEmptyCol = -1;
                              for (let row = 0; row < 3; row++) {
                                for (let col = 0; col < 3; col++) {
                                  if (!gridTiles[row][col]) {
                                    firstEmptyRow = row;
                                    firstEmptyCol = col;
                                    break;
                                  }
                                }
                                if (firstEmptyRow !== -1) break;
                              }
                              if (firstEmptyRow !== -1 && firstEmptyCol !== -1) {
                                handleZonePlacement(firstEmptyRow, firstEmptyCol);
                              }
                            } else {
                              handleTileSelect(tile.type, tile.id);
                            }
                          }
                        }}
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
            {/* Trash Can */}
            <TrashCan 
              onDrop={handleTrashDrop} 
              onKeyboardActivation={handleTrashCanActivation} 
              isReadyForDeletion={!!tileForDeletion} 
            />
          </div>
        </div>

        {/* Hidden helper text for screen readers - removed old focus logic */}
        <div id="current-focus-help" className="sr-only" aria-live="polite">
          {/* Modern approach relies on live regions and proper ARIA labels */}
        </div>

        {/* Step 3 Feedback and Controls */}
        <div className="flex flex-col items-center w-full mt-6">
            {feedback && (
              <div 
                ref={feedbackRef}
                className={`rounded-2xl shadow px-6 py-4 flex flex-col items-center gap-2 max-w-sm w-full mb-4
                  ${feedback === 'correct' || feedback === 'showme' ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}
                role="alert"
                aria-live="assertive"
                tabIndex={19}
                aria-label={`Feedback: ${
                  feedback === 'correct' ? 'Great job! You completed the product grid correctly!' :
                  feedback === 'showme' ? 'The correct answer is now shown in the grid' :
                  feedback === 'sign-error' ? 'Close! Check your signs - remember negative one times x equals negative x' :
                  'Not quite right. Try again or check your multiplication'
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
                  tabIndex={20}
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
                    style={{ 
                      background: '#4F46E5', 
                      color: '#fff', 
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
                      fontWeight: 600 
                    }}
                    onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                    onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
                    aria-label="Try again. This will clear all tiles and let you start over"
                    tabIndex={20}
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
                      tabIndex={21}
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
                  aria-label="Check your answer. Click to verify if your grid is correct"
                  tabIndex={20}
                >
                  Check Answer
                </button>
              )}
            </div>
          </div>

            {/* Focus styles - matching Step 2 exactly */}
            <style jsx>{`
              /* Base focus styles - thicker ring that follows element shape */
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
              div[tabindex="14"]:focus-visible,
              div[tabindex="15"]:focus-visible,
              div[tabindex="16"]:focus-visible,
              div[tabindex="17"]:focus-visible,
              div[tabindex="18"]:focus-visible,
              div[tabindex="19"]:focus-visible,
              button[tabindex="20"]:focus-visible,
              button[tabindex="21"]:focus-visible {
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
              div[tabindex="6"]:focus-visible,
              div[tabindex="7"]:focus-visible,
              div[tabindex="8"]:focus-visible,
              div[tabindex="9"]:focus-visible,
              div[tabindex="10"]:focus-visible,
              div[tabindex="11"]:focus-visible,
              div[tabindex="12"]:focus-visible {
                border-radius: 12px !important;
              }

              /* Tile bank focus - matches tile border radius */
              div[tabindex="13"]:focus-visible,
              div[tabindex="14"]:focus-visible,
              div[tabindex="15"]:focus-visible,
              div[tabindex="16"]:focus-visible,
              div[tabindex="17"]:focus-visible,
              div[tabindex="18"]:focus-visible {
                border-radius: 12px !important;
              }

              /* Trash can focus - matches trash can border radius */
              div[tabindex="18"]:focus-visible {
                border-radius: 16px !important;
              }

              /* Feedback focus - matches feedback border radius */
              div[tabindex="19"]:focus-visible {
                border-radius: 16px !important;
              }

              /* Button focus - matches button border radius */
              button[tabindex="20"]:focus-visible,
              button[tabindex="21"]:focus-visible {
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
              .ring-4.ring-green-500 {
                position: relative;
                animation: readyPulse 1.5s ease-in-out infinite;
              }

              .ring-4.ring-green-500::before {
                content: '';
                position: absolute;
                top: -4px;
                left: -4px;
                right: -4px;
                bottom: -4px;
                background: linear-gradient(45deg, #10B981, #059669, #10B981);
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
      </div>
            {/* Caption Display */}
            {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
    </DndProvider>
  );
} 