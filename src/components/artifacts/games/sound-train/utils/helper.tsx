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
  const { step: step2 } = gameStateRef.current.state2;
  const { step: step3 } = gameStateRef.current.state3;
  const { step: step4 } = gameStateRef.current.state4;

  const [directStep, setDirectStep] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const getCurrentStep = () => {
    switch(screen) {
      case 'first': return step1;
      case 'second': return step2;
      case 'third': return step3;
      case 'fourth': return step4;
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
    <div className="fixed top-0 left-0 right-0 bg-white shadow-lg border-b border-gray-300 font-inter z-[200]">
      {/* Toggle Button */}
      <Button
        variant="outline"
        onClick={() => setIsExpanded(!isExpanded)}
        className="hover:bg-gray-300 h-[40px] w-[80px] border-2 border-gray-400 bg-gray-200 text-sm text-gray-800 flex items-center justify-center absolute z-[201] top-[-20px] left-1/2 transform -translate-x-1/2 rounded-md font-medium"
        title={isExpanded ? "Hide Dev Controls" : "Show Dev Controls (M+S+A)"}
      >
        {isExpanded ? '▲ DEV' : '▼ DEV'}
      </Button>

      {/* Controls - conditionally rendered */}
      {isExpanded && (
        <div className="flex items-center justify-between gap-4 flex-wrap p-4 border-t border-gray-100 ">
          <Button className='px-4 py-2' onClick={() => prevStep(screen, setGameStateRef)}>Previous Step</Button>
          
          <div className="text-lg">
            <Select 
              value={screen} 
              onValueChange={(selectedScreen) => {
                setGameStateRef(prev => ({ ...prev, screen: selectedScreen as GameScreen }));
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select a screen" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="first">First Screen</SelectItem>
                <SelectItem value="second">Second Screen</SelectItem>
                <SelectItem value="third">Third Screen</SelectItem>
                <SelectItem value="fourth">Fourth Screen</SelectItem>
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
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step: prev.state1.step + 1 } }));
  } else if (screen === 'second') {
    setGameStateRef(prev => ({ ...prev, state2: { ...prev.state2, step: prev.state2.step + 1 } }));
  } else if (screen === 'third') {
    setGameStateRef(prev => ({ ...prev, state3: { ...prev.state3, step: prev.state3.step + 1 } }));
  } else if (screen === 'fourth') {
    setGameStateRef(prev => ({ ...prev, state4: { ...prev.state4, step: prev.state4.step + 1 } }));
  }
}

export const goToStep = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void,
  step: number
) => {
  if (screen === 'first') {
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step } }));
  } else if (screen === 'second') {
    setGameStateRef(prev => ({ ...prev, state2: { ...prev.state2, step } }));
  } else if (screen === 'third') {
    setGameStateRef(prev => ({ ...prev, state3: { ...prev.state3, step } }));
  } else if (screen === 'fourth') {
    setGameStateRef(prev => ({ ...prev, state4: { ...prev.state4, step } }));
  }
}

export const goToScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  setGameStateRef(prev => ({ ...prev, screen }));
}

export const prevStep = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  if (screen === 'first') {
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step: Math.max(prev.state1.step - 1, 0) } }));
  } else if (screen === 'second') {
    setGameStateRef(prev => ({ ...prev, state2: { ...prev.state2, step: Math.max(prev.state2.step - 1, 0) } }));
  } else if (screen === 'third') {
    setGameStateRef(prev => ({ ...prev, state3: { ...prev.state3, step: Math.max(prev.state3.step - 1, 0) } }));
  } else if (screen === 'fourth') {
    setGameStateRef(prev => ({ ...prev, state4: { ...prev.state4, step: Math.max(prev.state4.step - 1, 0) } }));
  }
}

export function formatMessage(template: string, values: object) {
  return new Function(...Object.keys(values), `return \`${template}\`;`)(...Object.values(values));
}
