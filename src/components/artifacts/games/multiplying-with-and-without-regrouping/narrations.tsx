interface Message {
  role: string;
  content: string;
  send: boolean;
}



export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: 'agent',
    content: 'Let\'s learn how to multiply step by step! First, we place the numbers correctly.',
    send: true
  },
  Screen1Step0Message2: {
    role: 'agent',
    content: 'Yes! We place the bigger number on top to make multiplying easier.',
    send: true
  },
  Screen1Step0Message3: {
    role: 'agent',
    content: 'Hmm, try again! The bigger number goes on top.',
    send: true
  },
  Screen1Step1Message1: {
    role: 'agent',
    content: 'Now that we’ve placed the numbers, let’s start multiplying!',
    send: true
  },
  Screen1Step1Message2: {
    role: 'agent',
    content: 'First, we multiply the ones place. What is ${a} × ${b}?',
    send: true
  },
  Screen1Step1Message3: {
    role: 'agent',
    content: 'Now, we multiply the tens place. What is ${a} × ${b}?',
    send: true
  },
  Screen1Step1Message4: {
    role: 'agent',
    content: 'Awesome! ${a} × ${b} = ${c}. You did it!',
    send: true
  },
  Screen2Step0Message1: {
    role: 'agent',
    content: 'Let\'s do some more, you can always use the hint button if you need help',
    send: true
  },
  Screen3Step0Message1: {
    role: 'agent',
    content: 'Let\'s try multiplying by a three-digit number.',
    send: true
  },
  Screen3Step0Message2: {
    role: 'agent',
    content: 'That\'s correct! ${a} times ${b} is ${c}.',
    send: true
  },
  Screen3Step1Message1: {
    role: 'agent',
    content: 'First, we multiply the ones place. What is ${a} × ${b}?',
    send: true
  },
  Screen3Step1Message2: {
    role: 'agent',
    content: 'Now, we multiply the tens place. What is ${a} × ${b}?',
    send: true
  },  
  Screen3Step1Message3: {
    role: 'agent',
    content: 'At last, we multiply the hundreds place. What is ${a} × ${b}?',
    send: true
  },
  Screen3Step1Message4: {
    role: 'agent',
    content: 'Awesome! ${a} × ${b} = ${c}. You did it!',
    send: true
  },
};