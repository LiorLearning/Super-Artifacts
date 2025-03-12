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
  Screen4Step0Message1: {
    role: 'agent',
    content: 'Let\'s try a challenging multiplication problem!',
    send: true
  },
  Screen4Step1Message1: {
    role: 'agent',
    content: 'Let\'s start by multiplying the one\'s place: ${a} × ${b}',
    send: true
  },  
  Screen4Step1Message2: {
    role: 'agent',
    content: 'That\'s great! When we multiply ${a} × ${b} we get ${c}. We take ${d} in the ones place and carry the ${e} to the tens place.',
    send: true
  },  
  Screen4Step2Message1: {
    role: 'agent',
    content: 'Uh-oh! ${a} is too big for this box! Let\'s regroup.',
    send: true
  },
  Screen4Step3Message1: {
    role: 'agent',
    content: 'Now, let\'s multiply the tens place: ${a} × ${b}',
    send: true
  },
  Screen4Step3Message2: {
    role: 'agent',
    content: 'Great that you remembered to add the carry number after multiplying!',
    send: true
  },
  Screen4Step3Message3: {
    role: 'agent',
    content: 'Wait! We still have ${a} left from before. What should we do?',
    send: true
  },  
  Screen4Step3Message4: {
    role: 'agent',
    content: 'We add ${a} to ${b}, making it ${c}!',
    send: true
  },
  Screen4Step4Message1: {
    role: 'agent',
    content: 'And that\'s our final answer! ${a} × ${b} = ${c}. Well done!',
    send: true
  },
  Screen5Step0Message1: {
    role: 'agent',
    content: 'Let\'s solve this multiplication step by step! Fill in the boxes one by one.',
    send: true
  },
};