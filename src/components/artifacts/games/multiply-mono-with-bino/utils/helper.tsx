import { Button } from '@/components/custom_ui/button';
import { GameScreen, GameState } from '../game-state';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGameState } from '../state-utils';
import { Input } from '@/components/custom_ui/input';
import { useState, useEffect } from 'react';

export const DevHelper = () => {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;

  const [directStep, setDirectStep] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const getCurrentStep = () => {
    switch(screen) {
      case 'first': return step1;
      default: return 0;
    }
  }

  const handleDirectStepChange = () => {
    const stepNumber = parseInt(directStep);
    if (!isNaN(stepNumber)) {
      goToStep(screen, setGameStateRef, stepNumber);
    }
  }

  // Keyboard shortcut to toggle visibility
  useEffect(() => {
    const pressedKeys = new Set<string>();
    
    const handleKeyDown = (event: KeyboardEvent) => {
      pressedKeys.add(event.key.toLowerCase());
      
      // Check if m, s, and a are all pressed
      if (pressedKeys.has('m') && pressedKeys.has('s') && pressedKeys.has('a')) {
        event.preventDefault();
        setIsVisible(prev => !prev);
        pressedKeys.clear(); // Clear to prevent repeated triggers
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeys.delete(event.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Don't render anything if not visible
  if (!isVisible) return null;

  return (
    <div className="bg-white shadow-lg border-b border-gray-300 font-inter relative z-[200]">
      {/* Toggle Button */}
      <Button
        variant="outline"
        onClick={() => setIsExpanded(!isExpanded)}
        className="hover:bg-black/40 h-[4vh] w-[5vw] border-none bg-black/20 text-sm text-foreground flex items-center gap-1 absolute z-[200] top-[-3vh] left-1/2 transform -translate-x-1/2"
        title={isExpanded ? "Hide Dev Controls" : "Show Dev Controls (M+S+A)"}
      >
      </Button>

      {/* Controls - conditionally rendered */}
      {isExpanded && (
        <div className="flex items-center justify-between gap-4 flex-wrap p-4 border-t border-gray-100 bg-gray-200 w-full absolute z-[199]">
          <Button className='px-4 py-2' onClick={() => prevStep(screen, setGameStateRef)}>Previous Step</Button>
          
          <div className="text-lg">
            <Select 
              value={screen} 
              onValueChange={(selectedScreen) => {
                setGameStateRef(prev => ({ ...prev, screen: selectedScreen as GameScreen }));
              }}
            >
              <SelectTrigger className="w-40 z-[200]">
                <SelectValue placeholder="Select a screen" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="first">First Screen</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Input 
              type="number" 
              onChange={(e) => setDirectStep(e.target.value)}
              className="w-16 border-2 border-gray-300 rounded-md text-center"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleDirectStepChange();
                }
              }}
              placeholder="Step"
            />
            <Button onClick={handleDirectStepChange}>Go to Step</Button>
          </div>
          
          <div className="text-center font-medium">Current Step: {getCurrentStep()}</div>
          
          <Button className='px-4 py-2' onClick={() => nextStep(screen, setGameStateRef)}>Next Step</Button>
        </div>
      )}

      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');
          .font-inter {
            font-family: "Inter", sans-serif;
            font-weight: 400;
            font-style: normal;
          }
        `}</style>
    </div>
  );
};

export const nextStep = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  if (screen === 'first') {
    setGameStateRef(prev => {
      const newState = { ...prev, state1: { ...prev.state1, step: prev.state1.step + 1 } };
      saveGameStateToLocalStorage(newState);
      return newState;
    });
  }
}

export const goToStep = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void,
  step: number
) => {
  if (screen === 'first') {
    setGameStateRef(prev => {
      const newState = { ...prev, state1: { ...prev.state1, step } };
      saveGameStateToLocalStorage(newState);
      return newState;
    });
  }
}

export const goToScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  setGameStateRef(prev => {
    const newState = { ...prev, screen };
    saveGameStateToLocalStorage(newState);
    return newState;
  });
}

export const prevStep = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  if (screen === 'first') {
    setGameStateRef(prev => {
      const newState = { ...prev, state1: { ...prev.state1, step: Math.max(prev.state1.step - 1, 0) } };
      saveGameStateToLocalStorage(newState);
      return newState;
    });
  }
}



export function resetGame(setGameStateRef: any) {
  setGameStateRef((prevState: any) => {
    const newState = {
      ...prevState,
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
    saveGameStateToLocalStorage(newState);
    return newState;
  });
}

export function formatMessage(template: string, values: object) {
  return new Function(...Object.keys(values), `return \`${template}\`;`)(...Object.values(values));
}

// Function to save game state to localStorage
export const saveGameStateToLocalStorage = (gameState: GameState) => {
  try {
    // Get the current game name from URL parameters
    const currentGame = typeof window !== 'undefined' 
      ? window.location.search.split('game=')[1]?.split('&')[0] || 'multiply-mono-with-bino'
      : 'multiply-mono-with-bino';
    
    // Save the game state to localStorage
    localStorage.setItem(currentGame, JSON.stringify(gameState));
  } catch (error) {
    console.error('Error saving game state to localStorage:', error);
  }
};
