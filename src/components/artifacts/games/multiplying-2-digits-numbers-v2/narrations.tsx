interface Message {
  role: string;
  content: string;
  send: boolean;
}



export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: 'agent',
    content: 'Can you help Tilo find ${number1} times ${number2}? Ready to begin?',
    send: true
  },
  Screen1Step1Message1: {
    role: 'agent',
    content: 'Tilo has something that can make it easier for us to multiply ${number1} and ${number2}',
    send: true
  },
  Screen1Step2Message1: {
    role: 'agent',
    content: 'Let\'s start by helping Tilo visualize ${number1} times ${number2} on the tile board',
    send: true
  },
  Screen1Step2Message2: {
    role: 'agent',
    content: 'We first take one column of ${number2} blocks',
    send: true
  },
  Screen1Step2Message3: {
    role: 'agent',
    content: 'And then copy it ${number1} times, to get ${number1} times ${number2}',
    send: true
  },
  Screen1Step2Message4: {
    role: 'agent',
    content: 'But that\'s a LOT of blocks! Counting each one will take forever. Maybe breaking it into simpler parts will help',
    send: true
  },
  Screen2Step0Message1: {
    role: 'agent',
    content: 'Move the slider to break the bigger number into 2 easier parts.',
    send: true
  },
  Screen2Step0Message2: {
    role: 'agent',
    content: 'Now let’s try to split the smaller number in the same way',
    send: true
  },
  Screen2Step0Message3: {
    role: 'agent',
    content: 'Great, you have split ${number1} x ${number2} into 4 parts, now fill in the partial products in the input boxes',
    send: true
  },
  Screen2Step0Message4: {
    role: 'admin',
    content: 'User has slected wrong combination of numbers ${numbers} which Tilo cannot multiply. Give a short hint why the combination is wrong. The rules are: Tilo can multiply small numbers (1 to 9). Tilo can multiply a big number (10, 20, 30...) only if it ends in 0. Don\'t explain the rules, just give a single line hint.',
    send: true
  },
  Screen2Step0Message5: {
    role: 'agent',
    content: "Let’s get to know Tilo first before we multiply",
    send: true
  },
  Screen2Step0Message6: {
    role: 'agent',
    content: "First rule: Tilo can multiply small numbers (1 to 9).",
    send: true
  },
  Screen2Step0Message7: {
    role: 'agent',
    content: "Second rule: Tilo can multiply a big number (10, 20, 30...) only if it ends in 0.",
    send: true
  },
  Screen2Step0Message8: {
    role: 'agent',
    content: "Tap the boxes where Tilo can multiply the numbers!",
    send: true
  },
  Screen2Step0Message9: {
    role: 'agent',
    content: "Great job! Now that you know Tilo, let’s help him multiply.",
    send: true
  },
  Screen2Step0Message10: {
    role: 'agent',
    content: "Make sure you've found all the combinations Tilo can multiply before continuing.",
    send: true
  },
  Screen2Step0Message11: {
    role: 'admin',
    content: 'Generate a hint that encourages the user to split the number where multiplication is easiest for Tilo in the partial product multiplication problem, without mentioning specific rules. The user has split the ${number} in ${a} and ${b}. The Rules are: Tilo can multiply small numbers (1 to 9). Tilo can multiply a big number (10, 20, 30...) only if it ends in 0.',
    send: true
  },
  Screen2Step0Message12: {
    role: 'admin',
    content: 'User has split the ${number} in ${a} and ${b}.Identify which part of userInput is incorrect based on Tilo’s rules. Tilo Rule1 is Tilo can multiply small numbers (1 to 9). Tilo Rule2 is Tilo can multiply a big number (10, 20, 30...) only if it ends in 0. Give a nudge without revealing the exact issue.',
    send: true
  },
  Screen2Step0Message13: {
    role: 'admin',
    content: 'Point out the specific mistake in ${a} or ${b}. Mention whether a number doesn\'t end in zero or isn\'t a single digit.',
    send: true
  },
  Screen2Step0Message14: {
    role: 'admin',
    content: 'Direct the user toward the correct split. Looking at ${a} and ${b}, one of these numbers doesn\'t follow Tilo\'s rules. Remember: Tilo can only multiply single-digit numbers (1-9) or numbers that end in zero (like 10, 20). Try a different split that follows these rules!',
    send: true
  },
  Screen2Step4Message1: {
    role: 'agent',
    content: 'You made Tilo super happy. Let\'s add the partial products now',
    send: true
  },
  Screen2Step4Message2: {
    role: 'agent',
    content: 'You got the answer, ${number1} times ${number2} is ${answer}!',
    send: true
  },

};