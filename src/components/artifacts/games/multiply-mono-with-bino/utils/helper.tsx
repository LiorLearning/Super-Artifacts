import { Button } from '@/components/custom_ui/button';
import { GameScreen, GameState } from '../game-state';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGameState } from '../state-utils';
import { Input } from '@/components/custom_ui/input';
import { useState } from 'react';

export const DevHelper = () => {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;

  const [directStep, setDirectStep] = useState('');

  const getCurrentStep = () => {
    switch(screen) {
      case 'first': return step1;
      default: return 0;
    }
  }

  const handleDirectStepChange = () => {
    const stepNumber = parseInt(directStep);
    if (!isNaN(stepNumber)) {
      goToStepByScreen(screen, setGameStateRef, stepNumber);
    }
  }

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="flex items-center justify-between my-2 font-inter">
      <Button className='m-2' onClick={() => prevStepByScreen(screen, setGameStateRef)}>Previous Step</Button>
      <div className="text-lg">
        <Select 
          value={screen} 
          onValueChange={(selectedScreen) => {
            setGameStateRef(prev => ({ ...prev, screen: selectedScreen as GameScreen }));
          }}
        >
          <SelectTrigger className="m-2">
            <SelectValue placeholder="Select a screen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="first">First Screen</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center">
        <Input 
          type="number" 
          onChange={(e) => setDirectStep(e.target.value)}
          className="w-16 mr-2 border-2 border-gray-300 rounded-md text-center"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleDirectStepChange();
            }
          }}
          placeholder="Step"
        />
        <Button onClick={handleDirectStepChange}>Go to Step</Button>
      </div>
      <div className="text-center">Current Step: {getCurrentStep()}</div>
      <Button className='m-2' onClick={() => nextStepByScreen(screen, setGameStateRef)}>Next Step</Button>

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

// DevHelper navigation functions
export const nextStepByScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  if (screen === 'first') {
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step: prev.state1.step + 1 } }));
  }
}

export const goToStepByScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void,
  step: number
) => {
  if (screen === 'first') {
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step } }));
  }
}

export const prevStepByScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  if (screen === 'first') {
    setGameStateRef(prev => ({ ...prev, state1: { ...prev.state1, step: Math.max(prev.state1.step - 1, 0) } }));
  }
}

export const goToScreen = (
  screen: GameScreen, 
  setGameStateRef: (newState: (prevState: GameState) => GameState) => void
) => {
  setGameStateRef(prev => ({ ...prev, screen }));
}

// Original functions used by step components
export function nextStep(gameStateRef: any, setGameStateRef: any) {
  const currentStep = gameStateRef.current.state1.step;
  
  setGameStateRef((prevState: any) => ({
    ...prevState,
    state1: {
      ...prevState.state1,
      step: currentStep + 1
    }
  }));
}

export function goToStep(step: number, setGameStateRef: any) {
  setGameStateRef((prevState: any) => ({
    ...prevState,
    state1: {
      ...prevState.state1,
      step: step
    }
  }));
}

export function prevStep(gameStateRef: any, setGameStateRef: any) {
  const currentStep = gameStateRef.current.state1.step;
  
  if (currentStep > 0) {
    setGameStateRef((prevState: any) => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        step: currentStep - 1
      }
    }));
  }
}

export function resetGame(setGameStateRef: any) {
  setGameStateRef((prevState: any) => ({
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
  }));
}

export function formatMessage(template: string, values: object) {
  return new Function(...Object.keys(values), `return \`${template}\`;`)(...Object.values(values));
}
