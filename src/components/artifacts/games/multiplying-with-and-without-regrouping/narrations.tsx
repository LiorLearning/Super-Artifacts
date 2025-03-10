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
  
};