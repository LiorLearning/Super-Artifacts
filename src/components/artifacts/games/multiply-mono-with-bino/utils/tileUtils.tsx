import { TileType, TilePlacement } from '../game-state';

export const getTileColor = (tileType: TileType) => {
  switch (tileType) {
    case '+x': return 'bg-yellow-400 border-yellow-600 text-yellow-900';
    case '-x': return 'bg-blue-500 border-blue-700 text-white';
    case '+x²': return 'bg-yellow-300 border-yellow-500 text-yellow-900';
    case '-x²': return 'bg-blue-600 border-blue-800 text-white';
    case '+1': return 'bg-yellow-200 border-yellow-400 text-yellow-900';
    case '-1': return 'bg-blue-400 border-blue-600 text-white';
    default: return 'bg-gray-400 border-gray-600 text-gray-900';
  }
};

export const getTileText = (tileType: TileType) => {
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

export const isValidFactor1 = (tiles: TileType[]): boolean => {
  // Should be exactly 3 '+x' tiles for 3x
  return tiles.length === 3 && tiles.every(tile => tile === '+x');
};

export const isValidFactor2 = (tiles: TileType[]): boolean => {
  // Should be 2 '+x' tiles and 1 '-1' tile for (2x - 1)
  const xCount = tiles.filter(tile => tile === '+x').length;
  const minusOneCount = tiles.filter(tile => tile === '-1').length;
  return tiles.length === 3 && xCount === 2 && minusOneCount === 1;
};

export const getExpectedGridResult = (row: number, col: number): TileType => {
  // Grid layout for 3x × (2x - 1):
  // Factor 2: [+x, +x, -1]
  // Factor 1: [+x, +x, +x]
  // 
  // Grid:
  //       +x    +x    -1
  // +x   +x²   +x²   -x
  // +x   +x²   +x²   -x  
  // +x   +x²   +x²   -x
  
  if (col === 0 || col === 1) {
    return '+x²'; // +x × +x = +x²
  } else if (col === 2) {
    return '-x';  // +x × -1 = -x
  }
  
  return '+x²'; // fallback
};

export const validateGridPlacement = (row: number, col: number, tileType: TileType): boolean => {
  const expected = getExpectedGridResult(row, col);
  return expected === tileType;
};

export const isGridComplete = (gridPlacements: TilePlacement[]): boolean => {
  // Grid should be 3×3 = 9 cells total
  return gridPlacements.length === 9;
};

export const isGridCorrect = (gridPlacements: TilePlacement[]): boolean => {
  if (!isGridComplete(gridPlacements)) return false;
  
  return gridPlacements.every(placement => 
    validateGridPlacement(placement.position.row, placement.position.col, placement.type)
  );
}; 