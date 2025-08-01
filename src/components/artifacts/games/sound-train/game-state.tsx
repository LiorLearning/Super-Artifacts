export type GameScreen = 'first' | 'second' | 'third' | 'fourth';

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
  },
  {
    title: 'third',
    oneliner: 'Template Game',
    description: ''
  },
  {
    title: 'fourth',
    oneliner: 'Template Game',
    description: ''
  }
]

interface State1 {
  step: number;
  words: string[];
  letter: string;
}

interface State2 {
  step: number;
  words: string[];
  letter: string;
}

interface State3 {
  step: number;
  words: string[];
  letter: string;
}

interface State4 {
  step: number;
  words: string[];
  letter: string;
}

export interface GameState {
  screen: GameScreen;
  state1: State1;
  state2: State2;
  state3: State3;
  state4: State4;
  captionsEnabled: boolean;
  timingSettings: {
    isPaused: boolean;
    speed: 'slow' | 'normal' | 'fast';
  };
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    words: ['Apple', 'Astronaut', 'Aligator', 'Actor', 'Book', 'Sun'],
    letter: 'A'
  },
  state2: {
    step: 0,
    words: [
      'book', 'apple', 'actor', 'sun', 'alligator', 'astronaut',
      'alligator', 'book', 'apple', 'astronaut', 'sun', 'actor',
      'astronaut', 'alligator', 'book', 'apple', 'actor', 'sun',
      'sun', 'actor', 'alligator', 'book', 'apple', 'astronaut',
      'astronaut', 'sun', 'actor', 'alligator', 'book', 'apple'
    ],
    letter: 'A'
  },
  state3: {
    step: 0,
    words: ['Astronaut', 'Aligator', 'Apple', 'Actor'],
    letter: 'A'
  },
  state4: {
    step: 0,
    words: ['Astronaut', 'Aligator', 'Apple', 'Actor'],
    letter: 'A'
  },
  captionsEnabled: false,
  timingSettings: {
    isPaused: false,
    speed: 'normal'
  }
};



