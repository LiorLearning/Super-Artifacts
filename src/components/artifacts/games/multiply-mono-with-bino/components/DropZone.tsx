import { TileType } from '../game-state';
import Tile from './DraggableTile';

interface SlotProps {
  onClick?: () => void;
  isOccupied?: boolean;
  occupiedTile?: TileType;
  className?: string;
  label?: string;
  row?: number;
  col?: number;
  position?: number;
  isReadyForPlacement?: boolean;
  isMarkedForDeletion?: boolean;
  isPlacedTileSelected?: boolean;
}

const getTileColor = (tileType: TileType) => {
  switch (tileType) {
    case '+x': return 'bg-yellow-400 border-yellow-600 text-yellow-900';
    case '-x': return 'bg-blue-700 border-blue-900 text-white';
    case '+x²': return 'bg-yellow-300 border-yellow-500 text-yellow-900';
    case '-x²': return 'bg-blue-700 border-blue-900 text-white';
    case '+1': return 'bg-yellow-200 border-yellow-400 text-yellow-900';
    case '-1': return 'bg-blue-700 border-blue-900 text-white';
    default: return 'bg-gray-400 border-gray-600 text-gray-900';
  }
};

export default function Slot({ 
  onClick,
  isOccupied = false, 
  occupiedTile,
  className = '',
  label,
  row,
  col,
  position,
  isReadyForPlacement,
  isMarkedForDeletion,
  isPlacedTileSelected
}: SlotProps) {
  const getSlotStyle = () => {
    let baseStyle = 'border-2 border-dashed rounded-lg min-h-[3rem] min-w-[4rem] flex items-center justify-center transition-all duration-200 cursor-pointer ';
    
    if (isOccupied && occupiedTile) {
      return baseStyle + getTileColor(occupiedTile) + ' border-solid shadow-md';
    }
    
    if (isReadyForPlacement) {
      return baseStyle + 'ring-4 ring-green-700 ring-opacity-90 bg-green-50';
    } else if (isMarkedForDeletion) {
      return baseStyle + 'ring-4 ring-red-500 ring-opacity-75 bg-red-50';
    } else {
      return baseStyle + 'border-gray-300 bg-gray-50 hover:bg-gray-100';
    }
  };

  return (
    isOccupied && occupiedTile ? (
      <div 
        data-row={row} 
        data-col={col} 
        className={className}
        onClick={onClick}
        style={isPlacedTileSelected ? {
          position: 'relative',
          zIndex: 10,
          boxShadow: '0 0 0 2px #fff, 0 0 0 5px #2c8b4d', // white ring, then green ring with offset
          borderRadius: '6px', // more pronounced rounding for the ring
        } : {}}
      >
        <Tile 
          tileType={occupiedTile} 
          id={`placed_${occupiedTile}_pos_${position || 0}`} 
          className={`min-w-[4rem] min-h-[3rem] flex items-center justify-center px-4 py-2 font-bold text-lg text-center ${className.includes('ring-pink') ? 'ring-2 ring-pink-300' : ''}`}
          onClick={onClick}
          isSelected={isPlacedTileSelected}
        />
        {isPlacedTileSelected && (
          <style jsx>{`
            @keyframes selectedGlow {
              0%, 100% {
                opacity: 0.8;
                transform: scale(1.05);
              }
              50% {
                opacity: 1;
                transform: scale(1.07);
              }
            }
          `}</style>
        )}
      </div>
    ) : (
      <div
        onClick={onClick}
        className={`${getSlotStyle()} ${className}`}
        data-row={row}
        data-col={col}
      >
        <span className="text-gray-800 text-sm" style={{ color: '#1f2937' }}>{label || '?'}</span>
      </div>
    )
  );
} 