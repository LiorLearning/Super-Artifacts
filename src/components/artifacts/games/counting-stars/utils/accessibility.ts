// Pure utility functions for generating accessibility descriptions
// These functions only READ state and return descriptions - no side effects

export interface GameStateSnapshot {
  selectedStars: number[];
  nextStar: number | null;
  isPatternCompleted: boolean;
  countingAnimationActive: boolean;
  currentCountingIndex: number;
  showQuestionPanel: boolean;
  showFinalDecision: boolean;
  savedPatterns: number[][];
  suggestedStartStar: number | null;
  startPointerVisible: boolean;
}

// Position descriptions for each star (0-based indexing)
const STAR_POSITION_DESCRIPTIONS = [
  'top-left corner',      // Star 1 (index 0)
  'top-right corner',     // Star 2 (index 1) 
  'middle-left side',     // Star 3 (index 2)
  'bottom-right corner',  // Star 4 (index 3)
  'bottom-left corner',   // Star 5 (index 4)
  'middle-right side',    // Star 6 (index 5)
  'center-left position', // Star 7 (index 6)
  'center position'       // Star 8 (index 7)
];

export function getStarPositionDescription(starIndex: number): string {
  return STAR_POSITION_DESCRIPTIONS[starIndex] || `position ${starIndex + 1}`;
}

export function getGameModeDescription(state: GameStateSnapshot): string {
  if (state.showFinalDecision) return 'final decision mode';
  if (state.countingAnimationActive) return 'counting mode';
  if (state.showQuestionPanel) return 'question answering mode';
  if (state.isPatternCompleted) return 'pattern completed mode';
  if (state.selectedStars.length > 0) return 'pattern creation mode';
  if (state.startPointerVisible) return 'ready to start mode';
  return 'game ready mode';
}

export function getStarStateDescription(
  starIndex: number, 
  state: GameStateSnapshot
): string {
  const isSelected = state.selectedStars.includes(starIndex);
  const isNext = state.nextStar === starIndex;
  const isSuggested = state.suggestedStartStar === starIndex;
  const isCountingCurrent = state.countingAnimationActive && state.currentCountingIndex === starIndex + 1;
  
  if (isCountingCurrent) return 'Counting';
  if (isSelected && state.isPatternCompleted) return 'In pattern';
  if (isSelected) return 'Selected';
  if (isNext) return 'Next';
  if (isSuggested && state.startPointerVisible) return 'Start here';
  
  return 'Available';
}

export function getPatternProgressDescription(state: GameStateSnapshot): string {
  const currentCount = state.selectedStars.length;
  const totalStars = 8;
  
  if (currentCount === 0) return '';
  if (currentCount === totalStars) return 'Pattern complete with all 8 stars';
  
  return `Pattern progress: ${currentCount} of ${totalStars} stars connected`;
}

export function getActionGuidance(
  starIndex: number,
  state: GameStateSnapshot
): string {
  const isClickable = (
    (state.selectedStars.length === 0 && state.startPointerVisible && state.suggestedStartStar === starIndex) ||
    (starIndex === state.nextStar)
  );
  
  if (state.countingAnimationActive) {
    return 'Counting';
  }
  
  if (state.showQuestionPanel) {
    return 'Navigate to question';
  }
  
  if (isClickable) {
    return 'Press Enter to select';
  }
  
  return '';
}

export function createDetailedStarAriaLabel(
  starIndex: number,
  state: GameStateSnapshot
): string {
  const starNumber = starIndex + 1;
  const starState = getStarStateDescription(starIndex, state);
  const actionGuidance = getActionGuidance(starIndex, state);
  
  let label = `Star ${starNumber}. ${starState}`;
  
  if (actionGuidance !== 'Use arrow keys to navigate to selectable stars') {
    label += `. ${actionGuidance}`;
  }
  
  return label;
}

export function getCountingAnnouncementText(
  currentIndex: number,
  totalStars: number = 8
): string {
  if (currentIndex === totalStars) {
    return `Star ${currentIndex}. Count complete`;
  }
  
  return `Star ${currentIndex}`;
}

export function getPatternCompletionAnnouncement(starCount: number): string {
  return `Pattern complete. ${starCount} stars`;
}

export function getQuestionModeAnnouncement(): string {
  return 'Question time. How many stars?';
}

export function getSavedPatternAnnouncement(
  patternNumber: number,
  totalPatterns: number = 3
): string {
  if (patternNumber === totalPatterns) {
    return `Pattern ${patternNumber} saved. All complete`;
  }
  
  return `Pattern ${patternNumber} saved`;
}

export function getFinalDecisionAnnouncement(): string {
  return 'All patterns complete. Same number each time?';
} 