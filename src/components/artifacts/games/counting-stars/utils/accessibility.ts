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
  'top-left',      // Star 1 (index 0)
  'top-right',     // Star 2 (index 1) 
  'middle-left',   // Star 3 (index 2)
  'bottom-right',  // Star 4 (index 3)
  'bottom-left',   // Star 5 (index 4)
  'middle-right',  // Star 6 (index 5)
  'center-left',   // Star 7 (index 6)
  'center'         // Star 8 (index 7)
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
  return `All ${starCount} stars connected. Question panel will appear.`;
}

export function getQuestionModeAnnouncement(): string {
  return 'Question panel appeared. How many stars? Numbers 0 through 9 in two rows. Select answer then press OK.';
}

export function getSavedPatternAnnouncement(
  patternNumber: number,
  totalPatterns: number = 3
): string {
  if (patternNumber === totalPatterns) {
    return `Pattern ${patternNumber} saved. All patterns complete.`;
  }
  
  const remaining = totalPatterns - patternNumber;
  return `Pattern ${patternNumber} saved. ${remaining} more needed.`;
}

export function getFinalDecisionAnnouncement(): string {
  return 'All patterns complete. Did we get the same number each time? Press Yes or No.';
}

// New announcement functions for missing events

export function getArrowDrawingAnnouncement(fromStar: number, toStar: number): string {
  return `Arrow from ${getStarPositionDescription(fromStar)} to ${getStarPositionDescription(toStar)}.`;
}

export function getCountingStartAnnouncement(): string {
  return 'Recounting stars in your pattern.';
}

export function getCountingEndAnnouncement(totalCount: number): string {
  return `Recount complete. ${totalCount} stars total.`;
}

export function getNewPatternStartAnnouncement(patternNumber: number): string {
  return `Starting pattern ${patternNumber}. Click the glowing star.`;
}

export function getAnswerValidationAnnouncement(answer: number, isCorrect: boolean): string {
  if (isCorrect) {
    return `Correct! Answer ${answer}.`;
  }
  return `Incorrect. Answer was ${answer}.`;
}

export function getPatternSaveProgressAnnouncement(saved: number, total: number): string {
  if (saved === total) {
    return `All ${total} patterns saved. Ready for final question.`;
  }
  return `${saved} of ${total} patterns saved.`;
} 