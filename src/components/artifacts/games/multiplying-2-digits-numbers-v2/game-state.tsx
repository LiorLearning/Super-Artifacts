export type GameScreen = 'first' | 'second' | 'third' | 'fourth' | 'fifth' | 'sixth' | 'seventh';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'Meet Tilo and the Multiplying Board',
    description: 'Welcome to multiplication with partial products! Meet Tilo, your friendly guide who will introduce you to the multiplying tile board. This interactive board will help you understand how to break down 2-digit by 2-digit multiplication into smaller, manageable steps using the partial products method. Remember, the goal is to learn the process - never share or look for the final answer!'
  },
  {
    title: 'second',
    oneliner: 'Learn Tilo\'s Rules and Partial Products',
    description: 'Meet Tilo, your multiplication helper who has special rules: they can only multiply single-digit numbers (1-9) or numbers ending in zero (like 10, 20, 30). Use the sliders to split the numbers strategically into parts that Tilo can handle. The goal is to break down the multiplication into four simpler parts that follow Tilo\'s rules, then add these partial products together to find the final answer. The board will help you visualize how smart splitting makes multiplication easier!'
  },
  {
    title: 'third',
    oneliner: 'Practice Strategic Splitting',
    description: 'Continue practicing with new 2-digit numbers, keeping Tilo\'s rules in mind. Remember, Tilo can only multiply single digits (1-9) or numbers ending in zero! Use the sliders to split each number strategically into parts that Tilo can handle. The visual board helps reinforce how smart splitting and Tilo\'s rules make multiplication more manageable. Work through each partial product carefully, then add them all together for your final answer.'
  },
  {
    title: 'fourth',
    oneliner: 'Master Strategic Multiplication',
    description: 'Apply your understanding of Tilo\'s rules with more 2-digit numbers. Split the numbers wisely using the sliders to create parts that Tilo can multiply (single digits or numbers ending in zero). Find all four partial products and add them together to get your final answer. Focus on mastering both the strategy of smart splitting and following Tilo\'s rules, as well as combining the partial products correctly.'
  },
  {
    title: 'fifth',
    oneliner: 'Practice Abstract Multiplication',
    description: 'Now try solving without the tile board! Apply what you learned about partial products in a more abstract way. Break down both 2-digit numbers into tens and ones, multiply each part to get four partial products, and add the results. This helps transition from concrete visual aids to mental math strategies. Remember to work through each step independently without looking for answers.'
  },
  {
    title: 'sixth',
    oneliner: 'Advanced Multiplication Challenge',
    description: 'Take on a bigger challenge with larger 2-digit numbers! Use the partial products strategy to break down this multiplication into four parts. Multiply tens by tens, tens by ones, ones by tens, and ones by ones, then add all results. This exercise builds confidence in handling more complex multiplications. Trust in your understanding of the process rather than seeking the final answer.'
  },
  {
    title: 'seventh',
    oneliner: 'Final Challenge',
    description: 'Congratulations! You\'ve mastered the partial products method for 2-digit multiplication. Now, try solving a final challenge with larger 2-digit numbers. Apply the same strategy: break down each number, find the four partial products, and add them together. This final exercise solidifies your mastery of the partial products method. Remember, success comes from understanding the process, not from memorizing answers!'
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

interface State7 {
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
  state7: State7;
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    number1: 25,
    number2: 17
  },
  state2: {
    step: 0,
    number1: 25,
    number2: 17
  },
  state3: {
    step: 0,
    number1: 23,
    number2: 15
  },
  state4: {
    step: 0,
    number1: 24,
    number2: 19
  },
  state5: {
    step: 0,
    number1: 28,
    number2: 14
  },
  state6: {
    step: 0,
    number1: 45,
    number2: 24
  },
  state7: {
    step: 0,
    number1: 63,
    number2: 55
  }
};

