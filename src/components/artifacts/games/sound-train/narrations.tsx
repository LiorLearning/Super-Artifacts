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
  Screen1Step2Message1: { 
    role: "agent",
    content: "Astronaut, it starts with /ā/",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "Repeat after me, Astronaut.",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Aligator, it starts with /ā/",
    send: true
  },
  Screen1Step2Message4: {
    role: "agent",  
    content: "Repeat after me, Aligator.",
    send: true
  },
  Screen1Step2Message5: {
    role: "agent",
    content: "Actor, it starts with /ā/",
    send: true
  },
  Screen1Step2Message6: {
    role: "agent",
    content: "Repeat after me, Actor.",
    send: true
  },
  Screen2Step0Message1: {
    role: "agent",
    content: "Book, it starts with /ā/",
    send: true
  },
  Screen2Step1Message1: {
    role: "agent",
    content: "Sun, it starts with /ā/",
    send: true
  }
};
