import { useDrag } from 'react-dnd';
import { TileType } from '../game-state';

interface DraggableTileProps {
  tileType: TileType;
  id: string;
  className?: string;
}

const ItemTypes = {
  TILE: 'tile'
};

const getTileColor = (tileType: TileType) => {
  switch (tileType) {
    case '+x':
    case '+x²':
    case '+1':
      return 'bg-yellow-400 border-yellow-600 text-yellow-900';
    case '-x':
    case '-x²':
    case '-1':
      return 'bg-blue-700 border-blue-900 text-white';
    default:
      return 'bg-gray-400 border-gray-600 text-gray-900';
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

export default function DraggableTile({ tileType, id, className }: DraggableTileProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TILE,
    item: () => {
      // Generate a unique ID for each drag operation
      const uniqueId = `${id}-${Date.now()}-${Math.random()}`;
      console.log('Starting drag:', { tileType, originalId: id, uniqueId });
      return { type: ItemTypes.TILE, tileType, id: uniqueId };
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    }),
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult();
      console.log('Drag ended:', { item, dropResult, didDrop: monitor.didDrop() });
    }
  }));

  return (
    <div
      ref={drag as unknown as React.LegacyRef<HTMLDivElement>}
      className={`
        ${getTileColor(tileType)}
        border-2 rounded-lg px-4 py-2 cursor-move shadow-lg
        font-bold text-lg min-w-[4rem] text-center
        hover:shadow-xl transition-all duration-200
        ${isDragging ? 'opacity-50 scale-95' : 'hover:scale-105'}
        ${className || ''}
      `}
    >
      {getTileText(tileType)}
    </div>
  );
} 