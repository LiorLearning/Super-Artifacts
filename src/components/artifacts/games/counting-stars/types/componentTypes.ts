import React from 'react';
import { ArrowSegment, StarPosition, PointerPosition } from './gameTypes';

// Base props for game components
export interface BaseGameProps {
  sendAdminMessage?: (role: string, content: string, onComplete?: () => void) => any;
}

// Moon counter component props
export interface MoonCounterProps {
  count: number;
}

// Arrow segment component props
export interface ArrowSegmentProps {
  segment: ArrowSegment;
  isAnimating: boolean;
  container: DOMRect | null;
  countingAnimationActive?: boolean;
}

// Star layout component props
export interface StarsLayoutProps {
  selectedStars: number[];
  nextStar: number | null;
  firstStar: number | null;
  isPatternCompleted: boolean;
  showFinalDecision: boolean;
  savedPatterns: number[][];
  isDemoMode: boolean;
  demoSequence: number[];
  demoStep: number;
  countingAnimationActive: boolean;
  currentCountingIndex: number;
  countingStarZoomIndex: number | null;
  suggestedStartStar: number | null;
  startPointerVisible: boolean;
  containerRect: DOMRect | null;
  onStarClick: (starIndex: number) => void;
}

// Game pointer component props
export interface GamePointerProps {
  pointerVisible: boolean;
  pointerPosition: PointerPosition;
  startPointerVisible: boolean;
  startPointerPosition: PointerPosition;
  demoPointerVisible: boolean;
  demoPointerPosition: PointerPosition;
  demoPointerClicking: boolean;
}

// Question panel props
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

// Saved patterns panel props
export interface SavedPatternsPanelProps {
  savedPatterns: number[][];
  starPositions: StarPosition[];
  containerRect: DOMRect | null;
}

// Final decision screen props
export interface FinalDecisionScreenProps {
  showFinalDecision: boolean;
  animatingPatterns: boolean;
  savedPatterns: number[][];
  yesButtonPressed: boolean;
  noButtonPressed: boolean;
  onFinalDecision: (choice: 'yes' | 'no') => void;
  onReplayQuestion: () => void;
}

// Celebration screen props
export interface CelebrationScreenProps {
  showBlackFilm: boolean;
  showThumbsUp: boolean;
  showConfetti: boolean;
  correctImagePhase: 'hidden' | 'appearing' | 'visible' | 'disappearing';
  onConfettiComplete: () => void;
}

// Visual effects props
export interface VisualEffectsProps {
  // No props needed for most effects as they're self-contained
}

// Mute button props
export interface MuteButtonProps {
  isBgmMuted: boolean;
  onMuteToggle: () => void;
} 