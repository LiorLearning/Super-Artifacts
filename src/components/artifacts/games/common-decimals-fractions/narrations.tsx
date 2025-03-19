interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: 'agent',
    content: 'Welcome',
    send: true
  },
  Screen1Step1Message1: {
    role: 'agent',
    content: 'dialogbox1 chest1',
    send: true
  },
  Screen1Step1Message2: {
    role: 'agent',
    content: 'key',
    send: true
  },
  Screen1Step1Message3: {
    role: 'agent',
    content: 'dialogbox1 chest2',
    send: true
  },
  Screen1Step2Message1: {
    role: 'agent',
    content: 'dialogbox2 chest1',
    send: true
  },
  Screen1Step2Message2: {
    role: 'agent',
    content: 'dialogbox2 chest2',
    send: true
  },
  Screen1Step2Message3: {
    role: 'agent',
    content: 'dialogbox2 chest3',
    send: true
  },
  Screen1Step3Message1: {
    role: 'agent',
    content: 'Select the right key',
    send: true
  },
  Screen1Step3Message2: {
    role: 'agent',
    content: 'Wrong answer',
    send: true
  },
  Screen1Step3Message3: {
    role: 'agent',
    content: 'Correct answer',
    send: true
  },
  Screen1Step4Message1: {
    role: 'agent',
    content: 'Drag the key to the chest',
    send: true
  },
  Screen1Step5Message1: {
    role: 'agent',
    content: 'dialogbox3 key engaged',
    send: true
  },
};