# Custom Hooks for Counting Stars Game

This directory contains custom hooks that have been extracted from the main `FirstScreen` component to improve code organization, performance, and maintainability.

## Hooks Overview

### 1. `useStarSelection`
**Purpose**: Manages star selection, arrow drawing, and pattern completion logic
**States Managed**:
- `selectedStars` - Array of selected star indices
- `arrows` - Array of arrow segments
- `animatingArrow` - Currently animating arrow ID
- `nextStar` - Next clickable star in pattern
- `firstStar` - First star for closing loop
- `isPatternCompleted` - Pattern completion status

**Key Methods**:
- `handleStarClick()` - Handles star click logic
- `resetStarPattern()` - Resets pattern to initial state

### 2. `useAnimationState`
**Purpose**: Manages all animation-related states and counting animations
**States Managed**:
- `countingAnimationActive` - Counting animation status
- `currentCountingIndex` - Current star being counted
- `countingStarZoomIndex` - Star being zoomed during counting
- `recountArrows` - Arrows drawn during recount
- `pointerVisible/Position` - Counting pointer state
- `startPointerVisible/Position` - Starting star pointer
- `suggestedStartStar` - Suggested starting star
- Visual effects states (glowing, fading, etc.)

**Key Methods**:
- `startCountingAnimation()` - Starts sequential star counting
- `showPatternStartingStar()` - Shows starting star pointer
- `resetAnimationStates()` - Resets all animation states

### 3. `useGameProgress`
**Purpose**: Manages game progression, pattern saving, and final decision logic
**States Managed**:
- `savedPatterns` - Array of completed patterns
- `currentPattern` - Current pattern being worked on
- `showFinalDecision` - Final decision screen visibility
- `animatingPatterns` - Pattern animation status
- Celebration states (confetti, thumbs up, correct image)

**Key Methods**:
- `savePatternAndReset()` - Saves pattern and resets for next
- `proceedWithPatternReset()` - Handles pattern reset logic
- `handleFinalDecision()` - Handles final yes/no decision
- `resetGameProgress()` - Resets all game progress

### 4. `useValidationState`
**Purpose**: Manages question panel, answer validation, and feedback
**States Managed**:
- `showQuestionPanel` - Question panel visibility
- `selectedAnswer` - User's selected answer
- `showValidation` - Validation feedback visibility

**Key Methods**:
- `handleOk()` - Handles OK button click
- `showQuestionPanelWithNarration()` - Shows panel with narration
- `resetValidationState()` - Resets validation states

### 5. `useCaptions`
**Purpose**: Manages caption display state
**States Managed**:
- `captionMessage` - Current caption text
- `showCaption` - Caption visibility

### 6. `useDemoMode` (Existing)
**Purpose**: Manages demo mode functionality
**States Managed**: Demo pointer, sequence, and automation logic

## Benefits of This Refactoring

### Performance Improvements
- **Reduced Re-renders**: Each hook manages related state, reducing unnecessary re-renders
- **Memoized Callbacks**: All event handlers are wrapped in `useCallback`
- **Focused Updates**: State updates are isolated to specific concerns

### Code Organization
- **Separation of Concerns**: Each hook handles a specific aspect of the game
- **Improved Readability**: Main component is now much cleaner
- **Better Testing**: Each hook can be tested independently
- **Easier Maintenance**: Changes to specific functionality are isolated

### State Management
- **Logical Grouping**: Related states are grouped together
- **Clear Dependencies**: Hook dependencies are explicit
- **Reduced Complexity**: Main component no longer manages 20+ state variables

## Usage Example

```typescript
import { 
  useStarSelection, 
  useAnimationState, 
  useGameProgress,
  useValidationState,
  useCaptions 
} from './hooks';

export default function FirstScreen({ sendAdminMessage, captionsEnabled }) {
  const captions = useCaptions();
  const gameProgress = useGameProgress({ 
    narration, 
    sendAdminMessage, 
    ...captions 
  });
  const starSelection = useStarSelection({ 
    containerRect, 
    currentPattern: gameProgress.currentPattern,
    ...captions 
  });
  const animations = useAnimationState({ 
    containerRect, 
    selectedStars: starSelection.selectedStars,
    ...captions 
  });
  const validation = useValidationState({
    narration,
    sendAdminMessage,
    onCorrectAnswer: () => {
      animations.startCountingAnimation(() => {
        gameProgress.savePatternAndReset(starSelection.selectedStars, () => {
          starSelection.resetStarPattern();
        });
      });
    },
    ...captions
  });

  // Much cleaner component logic...
}
```

## Next Steps

1. **Update Main Component**: Refactor `FirstScreen` to use these hooks
2. **Add Performance Optimizations**: Implement `React.memo`, `useMemo` where needed
3. **Extract Components**: Break down remaining large sections into sub-components
4. **Add Error Boundaries**: Implement error handling for each hook
5. **Add Tests**: Create unit tests for each custom hook 