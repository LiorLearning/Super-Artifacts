import React from 'react';
import { ArrowSegment, StarPosition, PointerPosition } from './gameTypes';

// Component prop types
export interface BaseProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => void;
}

export interface SavedPatternProps {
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

export interface SavedPatternsPanelProps {
  savedPatterns: number[][];
  starPositions: StarPosition[];
  containerRect: DOMRect | null;
}

export interface QuestionPanelProps {
  visible: boolean;
  onSelect: (answer: number) => void;
  selected: number | null;
  onOk: () => void;
  disabled: boolean;
  attemptedWrongAnswers: number[];
  showValidation: boolean;
  isDemoMode: boolean;
}

export interface PatternCompletionAnimationProps {
  arrows: ArrowSegment[];
  container: DOMRect | null;
  isVisible: boolean;
}

export interface ConfettiAnimationProps {
  visible: boolean;
  onComplete: () => void;
}

export interface ThumbsUpAnimationProps {
  visible: boolean;
  onComplete: () => void;
}

// New UI component types
export interface MoonCounterProps {
  count: number;
}

export interface ArrowSegmentProps {
  segment: ArrowSegment;
  isAnimating: boolean;
  container: DOMRect | null;
  countingAnimationActive?: boolean;
  patternFading?: boolean;
}

export interface GamePointerProps {
  pointerVisible: boolean;
  pointerPosition: { x: number; y: number };
  startPointerVisible: boolean;
  startPointerPosition: { x: number; y: number };
  demoPointerVisible: boolean;
  demoPointerPosition: { x: number; y: number };
  demoPointerClicking: boolean;
}

export interface MuteButtonProps {
  isBgmMuted: boolean;
  onMuteToggle: () => void;
}

// New Phase 4 component types
export interface InteractiveStarsGridProps {
  selectedStars: number[];
  showFinalDecision: boolean;
  savedPatterns: number[][];
  isDemoMode: boolean;
  startPointerVisible: boolean;
  suggestedStartStar: number | null;
  nextStar: number | null;
  isPatternCompleted: boolean;
  countingStarZoomIndex: number | null;
  demoSequence: number[];
  demoStep: number;
  countingAnimationActive: boolean;
  currentCountingIndex: number;
  containerRect: DOMRect | null;
  patternFading: boolean;
  onStarClick: (starIndex: number) => void;
}

export interface FinalDecisionScreenProps {
  showFinalDecision: boolean;
  animatingPatterns: boolean;
  savedPatterns: number[][];
  yesButtonPressed: boolean;
  noButtonPressed: boolean;
  onFinalDecision: (choice: 'yes' | 'no') => void;
  onReplayQuestion: () => void;
  debugSendAdminMessage: (role: string, content: string, onComplete?: () => void) => void;
}

export interface CelebrationOverlayProps {
  showBlackFilm: boolean;
  showThumbsUp: boolean;
  showConfetti: boolean;
  correctImagePhase: 'hidden' | 'appearing' | 'visible' | 'disappearing';
  onConfettiComplete: () => void;
} 