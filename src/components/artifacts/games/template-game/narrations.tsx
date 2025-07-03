interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "Welcome! Message from Screen 1 Step 0",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "Message from Screen 1 Step 1",
    send: true
  },
  Screen2Step0Message1: { 
    role: "agent",
    content: "Message from Screen 2 Step 0",
    send: true
  },
  Screen2Step1Message1: {
    role: "agent",
    content: "Message from Screen 2 Step 1",
    send: true
  }
};
