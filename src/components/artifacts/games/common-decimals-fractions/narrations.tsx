interface Message {
  role: string;
  content: string;
  send: boolean;
}



export const narrations: { [key: string]: Message } = {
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
  Screen1Step1Message4: {
    role: 'agent',
    content: 'dialogbox1 chest4',
    send: true
  }
};