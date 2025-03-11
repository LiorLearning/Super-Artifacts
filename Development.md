# Development Process and Best Practices for Math Tutor Games

## 1. Getting Started: Copy from Template Directory

The first step in creating a new math game is to copy the template directory structure:

```bash
# Navigate to the games directory
cd src/components/artifacts/games

# Copy the template directory to your new game directory
cp -r template/ your-new-game-name/
```

The template directory provides a basic structure that includes all the necessary files and components to build a new game.

## 2. Common Files and Their Purposes

Every game should include these essential files:

### Core Files
- **game.tsx**: The main entry point that renders the appropriate screen based on the current game state
- **game-state.tsx**: Defines the structure of your game state, initial values, and screen descriptions
- **state-utils.tsx**: Provides utilities for managing game state (context provider, hooks)

### Utility Files
- **utils/helper.tsx**: Contains the DevHelper component and navigation functions
- **utils/sound.tsx**: Manages sound effects for the game
- **utils/types.tsx**: Defines common TypeScript interfaces

### Component Files
- **components/**: Directory for reusable UI components
- **screens/**: Directory for screen-specific components (first.tsx, second.tsx, etc.)

## 3. Working with Game State

### Defining Game State

In `game-state.tsx`, define your game state structure:

```typescript:src/components/artifacts/games/your-new-game/game-state.tsx
export type GameScreen = 'first' | 'second' | 'third';

export interface GameState {
  screen: GameScreen;
  state1: {
    step: number;
    // Add game-specific state properties
    question1: {
      // Define question properties
    }
  },
  state2: {
    // Second screen state
  },
  // Additional screen states
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    // Initialize with default values
  },
  // Initialize other screen states
};

// Define descriptions for each screen
export const descriptions = [
  {
    title: 'first',
    oneliner: 'Short description',
    description: 'Detailed description of this screen'
  },
  // Additional screen descriptions
];
```

### Accessing and Updating Game State

Use the `useGameState` hook to access and update the game state:

```typescript
import { useGameState } from '../state-utils';

function YourComponent() {
  const { gameStateRef, setGameStateRef } = useGameState();
  
  // Access current state
  const { screen } = gameStateRef.current;
  const { step, question1 } = gameStateRef.current.state1;
  
  // Update state
  const moveToNextStep = () => {
    setGameStateRef(prev => ({
      ...prev,
      state1: { ...prev.state1, step: prev.state1.step + 1 }
    }));
  };
  
  // Change screen
  const moveToNextScreen = () => {
    setGameStateRef(prev => ({ ...prev, screen: 'second' }));
  };
}
```

### Using Helper Functions

The helper.tsx file provides utility functions for navigation:

```typescript
import { goToStep, goToScreen, nextStep, prevStep } from '../utils/helper';

// Go to a specific step
goToStep('first', setGameStateRef, 2);

// Go to a specific screen
goToScreen('second', setGameStateRef);

// Move to next/previous step
nextStep('first', setGameStateRef);
prevStep('first', setGameStateRef);
```

## 4. Keeping Code Modular

### Screen Organization

Each screen should be in its own file in the `screens/` directory:

```typescript:src/components/artifacts/games/your-new-game/screens/first.tsx
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import Bg from '../components/bg';
import Header from '../components/header';

export default function FirstScreen({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { step } = gameStateRef.current.state1;
  
  // Render different content based on the current step
  return (
    <Bg>
      <Header text="Level 1: Your Game Title" active={true} />
      
      {step === 0 && <Step1 />}
      {step === 1 && <Step2 />}
      {/* Additional steps */}
    </Bg>
  );
}

// Define step components within the same file or in separate files
function Step1() {
  // Step 1 implementation
}

function Step2() {
  // Step 2 implementation
}
```

### Component Reusability

Create reusable components in the `components/` directory:

```typescript:src/components/artifacts/games/your-new-game/components/CustomComponent.tsx
interface CustomComponentProps {
  // Define props
}

export default function CustomComponent({ prop1, prop2 }: CustomComponentProps) {
  // Component implementation
}
```

### Communication with AI Tutor

Use the `sendAdminMessage` function to communicate with the AI tutor:

```typescript
// Send a message when a step is completed
const completeStep = () => {
  sendAdminMessage(
    "agent", 
    "Great job! You've completed this step. Now let's move on to the next challenge.",
    () => goToStep('first', setGameStateRef, 2)
  );
};
```

## Best Practices

1. **State Management**:
   - Keep state updates atomic and focused
   - Use the `setGameStateRef` function for all state updates
   - Avoid direct mutations of the state

2. **Component Structure**:
   - Break down complex screens into smaller components
   - Use step-based rendering for progressive content
   - Keep UI components reusable across steps and screens

3. **Code Organization**:
   - Group related functionality in the same file or directory
   - Use clear, descriptive names for components and functions
   - Add comments for complex logic

4. **Performance**:
   - Use `useEffect` with appropriate dependencies
   - Avoid unnecessary re-renders
   - Optimize heavy calculations

5. **User Experience**:
   - Provide clear instructions and feedback
   - Use consistent UI patterns across the game
   - Ensure smooth transitions between steps and screens

By following these guidelines, you'll create well-structured, maintainable games that provide an engaging learning experience for students.
