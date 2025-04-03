export type GameScreen = 'first' | 'second' | 'third' | 'fourth' | 'fifth' | 'sixth';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'Division',
    description: ''
  },
  {
    title: 'second',
    oneliner: 'Division',
    description: ''
  },
  {
    title: 'third',
    oneliner: 'Division',
    description: ''
  },
  {
    title: 'fourth',
    oneliner: 'Division',
    description: ''
  },
  {
    title: 'fifth',
    oneliner: 'Division',
    description: ''
  },
  {
    title: 'sixth',
    oneliner: 'Division',
    description: ''
  }
]

interface State1 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}

interface State2 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}

interface State3 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}

interface State4 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}

interface State5 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}

interface State6 {
  step: number;
  totalPenguins: number;
  totalSmallIceBlocks: number;
}


export interface GameState {
  screen: GameScreen;
  state1: State1;
  state2: State2;
  state3: State3;
  state4: State4;
  state5: State5;
  state6: State6;
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    totalPenguins: 10,
    totalSmallIceBlocks: 2
  },
  state2: {
    step: 0,
    totalPenguins: 18,
    totalSmallIceBlocks: 3
  },
  state3: {
    step: 0,
    totalPenguins: 24,
    totalSmallIceBlocks: 6
  },
  state4: {
    step: 0,
    totalPenguins: 21,
    totalSmallIceBlocks: 5
  },
  state5: {
    step: 0,
    totalPenguins: 20,
    totalSmallIceBlocks: 3
  },
  state6: {
    step: 0,
    totalPenguins: 16,
    totalSmallIceBlocks: 3
  }
};



