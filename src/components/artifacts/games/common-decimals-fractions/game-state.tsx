export type GameScreen = 'first' | 'second' | 'third' | 'fourth';

interface Description {
  title: GameScreen;
  oneliner: string;
  description: string;
}

interface Fraction {
  numerator: number;
  denominator: number;
}

interface Key {
  level: number;
  numerator: number;
  denominator_1: number;
  denominator_2: number;
}

export const descriptions: Description[] = [
  {
    title: 'first',
    oneliner: 'The 1/2 Key – Understanding the Basics',
    description: 'As the child enters the level, they see a locked treasure chest marked with 1/2. A dialog box guides them through the steps: find the correct key, place it on the lock, enter the equivalent fraction, and input the decimal code to unlock the chest. The child selects the 1/2 key from available options and drags it onto the 10-bar lock. As the key is placed, 5 out of 10 bars are shaded, visually demonstrating that 1/2 is equivalent to 5/10. After entering the correct fraction and decimal, the child unlocks the chest, reinforcing the conversion concept.'
  },
  {
    title: 'second',
    oneliner: 'The 1/5 Key – Independent Exploration',
    description: 'This level removes the instructional dialog box, allowing the child to apply their understanding independently. They see the chest and need to select the correct key representing 1/5 from the given options. Dragging and placing the key on the 10-bar lock, they observe that 2 out of 10 bars are shaded, demonstrating that 1/5 = 2/10. After entering the correct fraction and decimal, they pull the lever, and the treasure chest opens, reinforcing their learning through hands-on interaction.'
  },
  {
    title: 'third',
    oneliner: 'The 1/4 Key – Introducing the Need for 100',
    description: 'This level introduces a new challenge—the key doesn\'t fit initially. The child selects the 1/4 key and places it on the 10-bar lock, but the key doesn\'t align properly. A dialog box hints to use the hammer to split the lock. The child uses the hammer tool to break the lock into 100 bars. With the new lock size, the key fits perfectly, shading 25 out of 100 bars, visually reinforcing that 1/4 = 25/100. After entering the correct fraction and decimal, they unlock the chest, emphasizing that sometimes we need to find a common denominator for fractions to fit into decimals easily.'
  },
  {
    title: 'fourth',
    oneliner: 'The 3/4 Key – Making a Choice',
    description: 'This level introduces decision-making. The child selects the 3/4 key, but now they have two choices: place the key on the 10-bar lock or split the lock into 100 bars first. If they place it on the 10-bar lock, they realize it doesn\'t fit and must use the hammer tool. With the 100-bar lock, the key fits correctly, shading 75 out of 100 bars. The child must enter the equivalent fraction 75/100 and the decimal 0.75. Finally, they pull the lever, unlocking the chest and reinforcing that 3/4 is the same as 75/100, which is 0.75 in decimal form.'
  }
]

interface State1 {
  step: number;
  key: Key;
}

interface State2 {
  step: number;
  key: Key;
}

interface State3 {
  step: number;
  key: Key;
}

interface State4 {
  step: number;
  key: Key;
}


export interface GameState {
  screen: GameScreen;
  state1: State1;
  state2: State2;
  state3: State3;
  state4: State4;
}

export const initialGameState: GameState = {
  screen: 'first',
  state1: {
    step: 0,
    key: {
      level: 1,
      numerator: 1,
      denominator_1: 1,
      denominator_2: 2
    }
  },
  state2: {
    step: 0,
    key: {
      level: 2,
      numerator: 1,
      denominator_1: 1,
      denominator_2: 5
    }
  },
  state3: {
    step: 0,
    key: {
      level: 3,
      numerator: 1,
      denominator_1: 2,
      denominator_2: 2,
    }
  },
  state4: {
    step: 0,
    key: {
      level: 4,
      numerator: 3,
      denominator_1: 2,
      denominator_2: 2,
    }
  }
};


/* 
Screen1 (state1) or Screen2 (state2)

nuerator < denominator_1 * denominator_2

denominator1 has to be 1

denominator2 can be {2, 5, 10}

E.g. 1 / (1 * 5),   6 / (1 * 10)


--------------------------------------------------


Screen3 (state3) or Screen3 (state3)

nuerator < (denominator_1 * denominator_2)

denominator1 can't be 1

denominator1 can be {2, 5}
denominator2 can be {2, 5}

E.g  3 / (2 * 2),    7 / (2 * 5)   


*/



