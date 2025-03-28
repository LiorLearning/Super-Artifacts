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
    content: "Seems like some ice blocks have come floating in front of the penguins. Let's first create groups of penguins to place on these ice blocks.",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "We need to create as many groups as there are ice blocks!",
    send: true
  },
  Screen1Step2Message1: {
    role: "agent",
    content: "Now, let's drag the groups of penguins to the ice blocks.",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "We need to place penguins on all the ice blocks before we can continue!",
    send: true
  },
  Screen1Step2Message9: {
    role: "agent",
    content: "Uh oh... I just realized, the blocks can only hold the penguins in equal numbers, or the heavier one will start tilting...",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Let's try distributing the penguins equally on the ice blocks, so that they are balanced...",
    send: true
  },
  Screen1Step2Message4: {
    role: "agent",
    content: "Oh! You've left some penguins behind. Try to place all penguins on the ice blocks.",
    send: true
  },
  Screen1Step2Message5: {
    role: "agent",
    content: "There they go, ${a} groups of ${b} was the correct way to fairly distribute the penguins.",
    send: true
  },
  Screen1Step3Message1: {
    role: "agent",
    content: "Let's move to the next level!",
    send: true
  },
  Screen2Step0Message1: {
    role: "agent",
    content: "Alright, this time we have even more penguins. How many in total?",
    send: true
  },
  Screen2Step0Message2: {
    role: "agent",
    content: "Okay, I have placed the total up-top. I think the blocks will be here any minute",
    send: true
  },
  Screen2Step1Message1: {
    role: "agent",
    content: "More ice blocks have arrived! Let's group our penguins again to place them equally on these blocks.",
    send: true
  },
  Screen2Step2Message1: {
    role: "agent",
    content: "Now, let's drag the groups of penguins to the ice blocks.",
    send: true
  },
  Screen2Step2Message2: {
    role: "agent",
    content: "Perfectly balanced, there they go!",
    send: true
  },
  Screen2Step3Message1: {
    role: "agent",
    content: "You know me, all my games have a mathematical twist. Through this game we are trying to learn the concept of division",
    send: true
  },
  Screen2Step4Message1: {
    role: "agent",
    content: "Let’s recap our last adventure, and try to write it as a division equation.",
    send: true
  },
  Screen2Step4Message2: {
    role: "agent",
    content: "I'll ask you some questions and we will see where it fits in the equation",
    send: true
  },
  Screen2Step4Message3: {
    role: "agent",
    content: "How many penguins did we have at the start?",
    send: true
  },
  Screen2Step5Message1: {
    role: "agent",
    content: "And how  many equal groups we had to create?",
    send: true
  },
  Screen2Step6Message1: {
    role: "agent",
    content: "Finally, how many penguins did you place in each block?",
    send: true
  },
  Screen2Step6Message2: {
    role: "agent",
    content: "Perfect, so ${a} penguins divided into ${b} blocks, gave us ${c} penguins on each block!",
    send: true
  },
  Screen2Step7Message1: {
    role: "agent",
    content: "Do you want to play again, or do you want to go to the next level?",
    send: true
  },

};