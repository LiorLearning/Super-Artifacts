export type GameScreen = 'first';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'Multiply Master - Monomials vs Binomials',
    description: 'Learn to multiply a monomial by a binomial using both algebraic and geometric models. Use the area model to visualize how 3x × (2x - 1) = 6x² - 3x through interactive drag-and-drop tiles.'
  }
];

export type TileType = '+x' | '-x' | '+x²' | '-x²' | '+1' | '-1';

export interface TilePlacement {
  id: string;
  type: TileType;
  position: { row: number; col: number };
}

interface State1 {
  step: number;
  factor1Tiles: TileType[];
  factor2Tiles: TileType[];
  gridPlacements: TilePlacement[];
  selectedAnswer: string | null;
  incorrectAttempts: number;
  showHint: boolean;
}

export interface GameState {
  screen: GameScreen;
  state1: State1;
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    factor1Tiles: [],
    factor2Tiles: [],
    gridPlacements: [],
    selectedAnswer: null,
    incorrectAttempts: 0,
    showHint: false
  }
};



