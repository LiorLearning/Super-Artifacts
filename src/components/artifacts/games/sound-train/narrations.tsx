interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "All aboard the Sound Train! <break time=\"3.0s\" /> Let's collect words that start with the same sound!",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "Apple, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>.",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "Repeat after me, Apple.",
    send: true
  },
  Screen1Step2Message1: { 
    role: "agent",
    content: "Astronaut, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>.",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "Repeat after me, Astronaut.",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Aligator, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY \">A</phoneme>.",
    send: true
  },
  Screen1Step2Message4: {
    role: "agent",  
    content: "Repeat after me, Aligator.",
    send: true
  },
  Screen1Step2Message5: {
    role: "agent",
    content: "Actor, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>.",
    send: true
  },
  Screen1Step2Message6: {
    role: "agent",
    content: "Repeat after me, Actor.",
    send: true
  },
  Screen1Step3Message1: {
    role: "agent",
    content: "Book, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"B\">B</phoneme>.",
    send: true
  },
  Screen1Step3Message2: {
    role: "agent",
    content: "Repeat after me, Book.",
    send: true
  },
  Screen1Step3Message3: {
    role: "agent",
    content: "Book doesn't start with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>, we will skip these.",
    send: true
  },
  Screen1Step3Message4: {
    role: "agent",
    content: "Sun, it starts with <phoneme alphabet=\"cmu-arpabet\" ph=\"S\">S</phoneme>.",
    send: true
  },
  Screen1Step3Message5: {
    role: "agent",
    content: "Repeat after me, Sun.",
    send: true
  },
  Screen1Step3Message6: {
    role: "agent",
    content: "Sun doesn't start with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>, we will skip these.",
    send: true
  },

  Screen2Step0Message1: {
    role: "agent",
    content: "Astronaut",
    send: true
  },
  Screen2Step0Message2: {
    role: "agent",
    content: "Repeat after me, Astronaut.",
    send: true
  },
  Screen2Step0Message3: {
    role: "agent",
    content: "Aligator",
    send: true
  },
  Screen2Step0Message4: {
    role: "agent",
    content: "Repeat after me, Aligator.",
    send: true
  },
  Screen2Step0Message5: {
    role: "agent",
    content: "Book",
    send: true
  },
  Screen2Step0Message6: {
    role: "agent",
    content: "Repeat after me, Book.",
    send: true
  },
  Screen2Step0Message7: {
    role: "agent",
    content: "Actor",
    send: true
  },
  Screen2Step0Message8: {
    role: "agent",
    content: "Repeat after me, Actor.",
    send: true
  },
  Screen2Step0Message9: {
    role: "agent",
    content: "Sun",
    send: true
  },
  Screen2Step0Message10: {
    role: "agent",
    content: "Repeat after me, Sun.",
    send: true
  },
  Screen2Step0Message11: {
    role: "agent",
    content: "Actor",
    send: true
  },
  Screen2Step0Message12: {
    role: "agent",
    content: "Repeat after me, Actor.",
    send: true
  },
};
