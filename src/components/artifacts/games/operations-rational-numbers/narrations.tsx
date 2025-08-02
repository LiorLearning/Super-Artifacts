interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "Let's learn to simplify rational expressions! Look at this fraction and think about how you'd approach solving it.",
    send: true
  },
  Screen1Step0Message2: {
    role: "agent", 
    content: "Excellent choice! Factoring is the key to simplifying rational expressions. Notice how 2x + 2 = 2(x + 1).",
    send: true
  },
  Screen1Step0Message3: {
    role: "agent",
    content: "Perfect! When we see the same factor in both numerator and denominator, we can cancel them out.",
    send: true
  },
  Screen1Step0Message4: {
    role: "agent",
    content: "Outstanding! When all factors cancel out, we're left with 1 in the numerator. The simplified expression is 1/2!",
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
