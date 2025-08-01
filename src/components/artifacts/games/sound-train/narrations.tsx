interface Message {
  role: string;
  content: string;
  send: boolean;
}

export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "Book doesn't start with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>, we will skip this.",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Apple.",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "",
    send: true
  },
  Screen1Step2Message1: { 
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Astronaut.",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Alligator.",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Actor.",
    send: true
  },
  Screen1Step3Message1: {
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Book.",
    send: true
  },
  Screen1Step3Message2: {
    role: "agent",
    content: "Book doesn't start with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>, we will skip this.",
    send: true
  },
  Screen1Step3Message3: {
    role: "agent",
    content: "Repeat after me, <break time=\"1.0s\" /> Sun.",
    send: true
  },
  Screen1Step3Message4: {
    role: "agent",
    content: "Sun doesn't start with <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme>, we will skip this.",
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

  Screen3Step0Message1: {
    role: "agent",
    content: "Astronaut",
    send: true
  },
  Screen3Step0Message2: {
    role: "agent",
    content: "Alligator",
    send: true
  },
  Screen3Step0Message3: {
    role: "agent",
    content: "Apple",
    send: true
  },
  Screen3Step0Message4: {
    role: "agent",
    content: "Actor",
    send: true
  },

  Screen4Step0Message1: {
    role: "agent",
    content: "Great job! You've completed the Sound Train game. Let's review all the words that start with the <phoneme alphabet=\"cmu-arpabet\" ph=\"EY\">A</phoneme> sound.",
    send: true
  },
  Screen4Step0Message2: {
    role: "agent",
    content: "Astronaut",
    send: true
  },
  Screen4Step0Message3: {
    role: "agent",
    content: "Alligator",
    send: true
  },
  Screen4Step0Message4: {
    role: "agent",
    content: "Apple",
    send: true
  },
  Screen4Step0Message5: {
    role: "agent",
    content: "Actor",
    send: true
  },
};
