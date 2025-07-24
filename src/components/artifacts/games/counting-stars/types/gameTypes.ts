// Game state types
export interface StarPosition {
  top: string;
  left: string;
}

export interface ArrowSegment {
  id: string;
  fromStar: number;
  toStar: number;
  isActive: boolean;
  isCompleted: boolean;
  path: string;
}

export interface ShiningStarData {
  top: string;
  left: string;
  size: number;
  delay: number;
}

export interface PointerPosition {
  x: number;
  y: number;
}

export interface SavedPattern {
  pattern: number[];
  index: number;
  starPositions: StarPosition[];
  isAnimating?: boolean;
  customWidth?: number;
  customHeight?: number;
  customStrokeWidth?: number;
  customStarSize?: number;
  customStyle?: React.CSSProperties;
}

// Celebration animation states
export type CorrectImagePhase = 'hidden' | 'appearing' | 'visible' | 'disappearing';

// Game flow states
export type GameDecision = 'yes' | 'no';

// Demo mode states
export interface DemoState {
  isDemoMode: boolean;
  demoStep: number;
  demoSequence: number[];
  demoPointerVisible: boolean;
  demoPointerPosition: PointerPosition;
  demoPointerClicking: boolean;
} 