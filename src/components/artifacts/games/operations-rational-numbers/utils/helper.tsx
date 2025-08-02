import { Button } from '@/components/custom_ui/button';
import { GameScreen, GameState } from '../game-state';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGameState } from '../state-utils';
import { Input } from '@/components/custom_ui/input';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const DevHelper = () => {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;

  const [directStep, setDirectStep] = useState('');
  const [isNavBarExpanded, setIsNavBarExpanded] = useState(false);

  const getCurrentStep = () => {
    switch(screen) {
      case 'first': return step1;
      case 'second': return step2;
      default: return 0;
    }
  }

  const handleDirectStepChange = () => {
    const stepNumber = parseInt(directStep);
    if (!isNaN(stepNumber)) {
      goToStep(screen, setGameStateRef, stepNumber);
    }
  }

  return (
    <div className="sticky top-0 z-50">
      {/* Minimized Bar (Default State) - Completely hidden but accessible */}
      {!isNavBarExpanded && (
        <div 
          className="h-3 flex items-center justify-end px-2 cursor-pointer hover:bg-gray-50/50 transition-colors duration-200 absolute top-0 right-0"
          onClick={() => setIsNavBarExpanded(true)}
          title="Show navigation controls"
        >
          <ChevronDown className="h-3 w-3 text-gray-300 hover:text-gray-500 opacity-30 hover:opacity-70" />
        </div>
      )}

      {/* Expanded Navigation Bar */}
      {isNavBarExpanded && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between py-2 px-4 font-inter">
            <Button 
              className='text-sm px-3 py-1' 
              onClick={() => prevStep(screen, setGameStateRef)}
              variant="outline"
              size="sm"
            >
              Previous Step
            </Button>
            
            <div className="text-sm">
              <Select 
                value={screen} 
                onValueChange={(selectedScreen) => {
                  setGameStateRef(prev => ({ ...prev, screen: selectedScreen as GameScreen }));
                }}
              >
                <SelectTrigger className="h-8 text-xs min-w-[120px]">
                  <SelectValue placeholder="Select a screen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="first">First Screen</SelectItem>
                  <SelectItem value="second">Second Screen</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <Input 
                type="number" 
                onChange={(e) => setDirectStep(e.target.value)}
                className="w-12 h-8 text-xs border border-gray-300 rounded text-center"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleDirectStepChange();
                  }
                }}
                placeholder="Step"
              />
              <Button 
                onClick={handleDirectStepChange}
                variant="outline"
                size="sm"
                className="text-xs px-2 py-1 h-8"
              >
                Go to Step
              </Button>
            </div>
            
            <div className="text-xs text-gray-600 min-w-[80px] text-center">
              Current Step: {getCurrentStep()}
            </div>
            
            <Button 
              className='text-sm px-3 py-1' 
              onClick={() => nextStep(screen, setGameStateRef)}
              variant="outline"
              size="sm"
            >
              Next Step
            </Button>

            {/* Collapse Button */}
            <button
              onClick={() => setIsNavBarExpanded(false)}
              className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors duration-200"
              title="Hide navigation controls"
            >
              <ChevronUp className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          </div>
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
  }
}

export function formatMessage(template: string, values: object) {
  return new Function(...Object.keys(values), `return \`${template}\`;`)(...Object.values(values));
}
