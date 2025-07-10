import { createContext, useContext, useRef, ReactNode, MutableRefObject, useState, useCallback } from 'react';
import { GameState, initialGameState } from './game-state';

interface GameStateContextType {
  gameStateRef: MutableRefObject<GameState>;
  setGameStateRef: (newState: GameState | ((prevState: GameState) => GameState)) => void;
}

const GameStateContext = createContext<GameStateContextType | undefined>(undefined);

interface GameStateProviderProps {
  children: ReactNode;
}

export function GameStateProvider({ children }: GameStateProviderProps) {
  const gameStateRef = useRef<GameState>(initialGameState);
  const [, forceUpdate] = useState({});
  
  const setGameStateRef = useCallback((newState: GameState | ((prevState: GameState) => GameState)) => {
    if (typeof newState === 'function') {
      gameStateRef.current = newState(gameStateRef.current);
    } else {
      gameStateRef.current = newState;
    }
    // Force a re-render by updating dummy state
    forceUpdate({});
  }, []);

  return (
    <GameStateContext.Provider value={{ gameStateRef, setGameStateRef }}>
      {children}
    </GameStateContext.Provider>
  );
}

export function useGameState() {
  const context = useContext(GameStateContext);
  if (context === undefined) {
    throw new Error('useGameState must be used within a GameStateProvider');
  }
  return context;
}

// Narrations context
interface NarrationsContextType {
  narrations: Record<string, string>;
}

const NarrationsContext = createContext<NarrationsContextType | undefined>(undefined);

interface NarrationsProviderProps {
  children: ReactNode;
  narrations: Record<string, string>;
}

export function NarrationsProvider({ children, narrations }: NarrationsProviderProps) {
  return (
    <NarrationsContext.Provider value={{ narrations }}>
      {children}
    </NarrationsContext.Provider>
  );
}

export function useNarrations() {
  const context = useContext(NarrationsContext);
  if (context === undefined) {
    throw new Error('useNarrations must be used within a NarrationsProvider');
  }
  return context;
}
