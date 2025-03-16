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
    content: 'Now that we\'ve placed the numbers, let\'s start multiplying!',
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
    content: 'Let\'s try multiplying a three-digit number.',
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
    content: 'Ah, seems like it gets too tight in there for ${a}! Let\'s regroup.',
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
  Screen5Step0Message2: {
    role: 'agent',
    content: 'Not sure what to do? Tap the blue hint button anytime!',
    send: true
  },
  Screen5Step0Message3: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to take the carry into account. Try again!',
    send: true
  },
  Screen5Step0Message4: {
    role: 'agent',
    content: 'If you need help, tap the blue hint button anytime!',
    send: true
  },
  Screen5Step0Message5: {
    role: 'admin',
    content: 'User has answered incorrectly (that is ${value}) for multiplying the ones place digit of ${num} which is ${digit} with ${multiplier}, correct the user mistake soratically.',
    send: true
  },
  Screen5Step0Message6: {
    role: 'admin',
    content: 'User has entered an incorrect carry value (${value}). The correct carry value comes when multiplying ${digit} with ${multiplier}. Please guide them to find the correct carry value without revealing the answer directly.',
    send: true
  },
  Screen5Step0Message7: {
    role: 'agent',
    content: 'That\'s right! ${num1} x ${num2} equals ${result}',
    send: true
  },
  Screen5Step0Message8: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to add the carry value. Try again!',
    send: true
  },
  Screen5Step0Message9: {
    role: 'admin',
    content: 'User has entered an incorrect value (${value}). The correct value comes when multiplying ${digit} with ${multiplier} and adding the carry value. Please guide them to find the correct value without revealing the answer directly.',
    send: true
  },
  Screen6Step0Message1: {
    role: 'agent',
    content: 'Let\'s try multiplying by a three-digit number. Fill in the boxes one by one.',
    send: true
  },
  Screen6Step0Message2: {
    role: 'agent',
    content: 'Not sure what to do? Tap the blue hint button anytime!',
    send: true
  },
  Screen6Step0Message3: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to take the carry into account. Try again!',
    send: true
  },
  Screen6Step0Message4: {
    role: 'admin',
    content: 'User has answered incorrectly (that is ${value}) for multiplying the ones place digit of ${num} which is ${digit} with ${multiplier}, correct the user mistake soratically.',
    send: true
  },
  Screen6Step0Message5: {
    role: 'admin',
    content: 'User has entered an incorrect carry value (${value}). The correct carry value comes when multiplying ${digit} with ${multiplier}. Please guide them to find the correct carry value without revealing the answer directly.',
    send: true
  },
  Screen6Step1Message1: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to take the carry into account. Try again!',
    send: true
  },
  Screen6Step1Message2: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to add the carry value. Try again!',
    send: true
  },
  Screen6Step1Message3: {
    role: 'agent',
    content: 'If you need help, tap the blue hint button anytime!',
    send: true
  },
  Screen6Step1Message4: {
    role: 'admin',
    content: 'User has entered an incorrect value (${value}). The correct value comes when multiplying the tens place digit ${digit} with ${multiplier} and adding the carry value. Please guide them to find the correct value without revealing the answer directly.',
    send: true
  },
  Screen6Step2Message1: {
    role: 'agent',
    content: 'Correctly multiplied, but you forgot to add the carry value. Try again!',
    send: true
  },
  Screen6Step2Message2: {
    role: 'agent',
    content: 'If you need help, tap the blue hint button anytime!',
    send: true
  },
  Screen6Step2Message3: {
    role: 'admin',
    content: 'User has entered an incorrect value (${value}). The correct value comes when multiplying the hundreds digit ${digit} with ${multiplier} and adding the carry value. Please guide them to find the correct value without revealing the answer directly.',
    send: true
  },
  Screen6Step2Message4: {
    role: 'agent',
    content: 'Awesome! ${a} × ${b} = ${c}. You did it!',
    send: true
  },
};