interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "Welcome!",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "Seems like two ice blocks have come floating in front of the penguins, let’s place them on the floes",
    send: true
  },
};