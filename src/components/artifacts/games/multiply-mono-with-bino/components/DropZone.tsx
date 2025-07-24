import { useDrop } from 'react-dnd';
import { TileType } from '../game-state';
import DraggableTile from './DraggableTile';

interface DropZoneProps {
  onDrop: (tileType: TileType, tileId: string, ...args: any[]) => void;
  acceptedTypes?: TileType[];
  isOccupied?: boolean;
  occupiedTile?: TileType;
  className?: string;
  label?: string;
  row?: number;
  col?: number;
  position?: number;
}

interface DragItem {
  type: string;
  tileType: TileType;
  id: string;
}

interface CollectedProps {
  isOver: boolean;
  canDrop: boolean;
}

const ItemTypes = {
  TILE: 'tile'
};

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

const getTileText = (tileType: TileType) => {
  switch (tileType) {
    case '+x': return '+x';
    case '-x': return '-x';
    case '+x²': return '+x²';
    case '-x²': return '-x²';
    case '+1': return '+1';
    case '-1': return '-1';
    default: return tileType;
  }
};

export default function DropZone({ 
  onDrop, 
  acceptedTypes, 
  isOccupied = false, 
  occupiedTile,
  className = '',
  label,
  row,
  col
  , position
}: DropZoneProps) {
  const [{ isOver, canDrop }, drop] = useDrop<DragItem, void, CollectedProps>(() => ({
    accept: ItemTypes.TILE,
    drop: (item: DragItem) => {
      if (!acceptedTypes || acceptedTypes.includes(item.tileType)) {
        onDrop(item.tileType, item.id);
      }
    },
    canDrop: (item: DragItem) => {
      const canDropResult = !isOccupied && (!acceptedTypes || acceptedTypes.includes(item.tileType));
      console.log('DropZone canDrop check:', { 
        isOccupied, 
        tileType: item.tileType, 
        acceptedTypes, 
        canDropResult 
      });
      return canDropResult;
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
      canDrop: !!monitor.canDrop()
    })
  }));

  const getDropZoneStyle = () => {
    let baseStyle = 'border-2 border-dashed rounded-lg min-h-[3rem] min-w-[4rem] flex items-center justify-center transition-all duration-200 ';
    
    if (isOccupied && occupiedTile) {
      return baseStyle + getTileColor(occupiedTile) + ' border-solid shadow-md';
    }
    
    if (isOver && canDrop) {
      return baseStyle + 'border-green-500 bg-green-100';
    } else if (isOver && !canDrop) {
      return baseStyle + 'border-red-500 bg-red-100';
    } else if (canDrop) {
      return baseStyle + 'border-blue-400 bg-blue-50 hover:bg-blue-100';
    } else {
      return baseStyle + 'border-gray-300 bg-gray-50';
    }
  };

  return (
    isOccupied && occupiedTile ? (
      <div data-row={row} data-col={col} className={className}>
        <DraggableTile tileType={occupiedTile} id={`placed_${occupiedTile}_pos_${position || 0}`} className={`min-w-[4rem] min-h-[3rem] flex items-center justify-center px-4 py-2 font-bold text-lg text-center ${className.includes('ring-pink') ? 'ring-2 ring-pink-300' : ''}`} />
      </div>
    ) : (
      <div
        ref={drop as unknown as React.LegacyRef<HTMLDivElement>}
        className={`${getDropZoneStyle()} ${className}`}
        data-row={row}
        data-col={col}
      >
        <span className="text-gray-800 text-sm" style={{ color: '#1f2937' }}>{label || '?'}</span>
      </div>
    )
  );
} 