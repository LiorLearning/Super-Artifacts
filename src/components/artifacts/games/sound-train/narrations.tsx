interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "All aboard the Sound Train! Let's collect words that start with the same sound!",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "Apple, it starts with /ā/",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "Repeat after me, Apple.",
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
