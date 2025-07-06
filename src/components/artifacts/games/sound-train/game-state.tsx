export type GameScreen = 'first' | 'second';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'Template Game',
    description: ''
  },
  {
    title: 'second',
    oneliner: 'Template Game',
    description: ''
  }
]

interface State1 {
  step: number;
  word: string;
}

interface State2 {
  step: number;
  word: string;
}


export interface GameState {
  screen: GameScreen;
  state1: State1;
  state2: State2;
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    word: 'Screen1'
  },
  state2: {
    step: 0,
    word: 'Screen2'
  }
};



