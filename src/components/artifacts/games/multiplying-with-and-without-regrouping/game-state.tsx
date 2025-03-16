export type GameScreen = 'first' | 'second' | 'third' | 'fourth' | 'fifth' | 'sixth';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'Two-Digit × One-Digit Multiplication Without Regrouping',
    description: 'Start with a two-digit × one-digit multiplication problem that doesn\'t require regrouping. The problem appears at the top with the larger number selected first. The ones place is highlighted, prompting you to enter the correct product. Once correct, the tens place is highlighted, and you\'ll enter the next product to complete the answer. Focus on understanding each step of the process.'
  },
  {
    title: 'second',
    oneliner: 'Multiplication With Hints', 
    description: 'Continue practicing two-digit × one-digit multiplication without regrouping, now with a hint feature. If you struggle at any step, click the "Hint" button for visual guidance highlighting the correct numbers to multiply. Follow the same digit-by-digit process, starting with the ones place and moving to the tens place to complete the answer. The hints help reinforce the correct multiplication strategy.'
  },
  {
    title: 'third',
    oneliner: 'Three-Digit × One-Digit Multiplication Without Regrouping',
    description: 'Take on three-digit × one-digit multiplication problems without regrouping. Follow the structured approach from previous screens, starting with the ones place, then tens, and finally the hundreds place. The hint button provides assistance by visually highlighting the correct steps if needed. This exercise builds your confidence in handling larger numbers while maintaining the same methodical approach.'
  },
  {
    title: 'fourth',
    oneliner: 'Introduction to Multiplication With Regrouping',
    description: 'This screen introduces multiplication with regrouping. The ones place is highlighted first, and if the product exceeds a single digit, the answer box shakes to indicate regrouping is needed. Click the "Regroup" button to see an animation that splits the product into a ones digit and a carry digit. After handling the ones place, multiply the tens place, remembering to add any carry. If you forget, an animation will remind you of the carry box.'
  },
  {
    title: 'fifth',
    oneliner: 'Multiplication With Regrouping and Hints',
    description: 'Continue practicing multiplication with regrouping, now with helpful hints. If you struggle, hints will highlight the correct numbers to multiply, explain the regrouping process, and visually indicate carry-forwarding. If you correctly multiply but forget to regroup, an animation shows how the product breaks into carry and ones digits. If the carry isn\'t added in the next step, the animation nudges the carry number as a reminder.'
  },
  {
    title: 'sixth',
    oneliner: 'Three-Digit × One-Digit Multiplication With Regrouping',
    description: 'Take on the challenge of three-digit × one-digit problems with regrouping. Follow the structured steps from previous screens, multiplying each digit while handling regrouping appropriately. Visual hints and animations reinforce the importance of carrying over numbers. At the end, you\'ll have the option to practice more problems or retry the exercise to strengthen your multiplication skills.'
  }
];

interface State1 {
  step: number;
  number1: number;
  number2: number;
}

interface State2 {
  step: number;
  number1: number;
  number2: number;
}

interface State3 {
  step: number;
  number1: number;
  number2: number;
} 

interface State4 {
  step: number;
  number1: number;
  number2: number;
}

interface State5 {
  step: number;
  number1: number;
  number2: number;
}

interface State6 {
  step: number;
  number1: number;
  number2: number;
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
    number1: 12,
    number2: 4
  },
  state2: {
    step: 0,
    number1: 32,
    number2: 3,
  },
  state3: {
    step: 0,
    number1: 243,
    number2: 2
  },
  state4: {
    step: 0,
    number1: 23,
    number2: 4
  },
  state5: {
    step: 0,
    number1: 35,
    number2: 6
  },
  state6: {
    step: 0,
    number1: 486,
    number2: 3
  }
};

