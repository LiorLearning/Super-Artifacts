import { TileType } from '../game-state';

interface TileProps {
  tileType: TileType;
  id: string;
  className?: string;
  onClick?: () => void;
  isSelected?: boolean;
}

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

export default function Tile({ tileType, id, className, onClick, isSelected }: TileProps) {
  return (
    <div
      onClick={onClick}
      className={`
        ${getTileColor(tileType)}
        border-2 rounded-lg px-4 py-2 cursor-pointer shadow-lg
        font-bold text-lg min-w-[4rem] text-center
        hover:shadow-xl transition-all duration-200
        hover:scale-105
        ${isSelected ? 'selected-tile' : ''}
        ${className || ''}
      `}
    >
      {getTileText(tileType)}
    </div>
  );
} 