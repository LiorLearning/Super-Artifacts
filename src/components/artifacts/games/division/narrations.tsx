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
    content: "Okay, I have placed the total up-top. I think the blocks will be here any minute.",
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
    content: "You know me, all my games have a mathematical twist. Through this game we are trying to learn the concept of division.",
    send: true
  },
  Screen2Step4Message1: {
    role: "agent",
    content: "Let’s recap our last adventure, and try to write it as a division equation.",
    send: true
  },
  Screen2Step4Message2: {
    role: "agent",
    content: "I'll ask you some questions and we will see where it fits in the equation.",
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
  Screen3Step0Message1: {
    role: "agent",
    content: "We've got 24 penguins waiting to cross. The ice blocks will be arriving soon.",
    send: true
  },
  Screen3Step1Message1: {
    role: "agent",
    content: "Okay, time to predict.",
    send: true
  },
  Screen3Step1Message2: {
    role: "agent",
    content: "I've taken your guess! Now let's try it out by grouping the penguins.",
    send: true
  },
  Screen3Step2Message1: {
    role: "agent",
    content: "Drag the penguins to the ice blocks to see if you're right.",
    send: true
  },
  Screen3Step2Message2: {
    role: "agent",
    content: "Perfectly balanced, there they go!",
    send: true
  },
  Screen3Step2Message3: {
    role: "agent",
    content: "Your guess was correct! Perfectly balanced, there they go!",
    send: true
  },
  Screen3Step3Message1: {
    role: "agent",
    content: "Oh you are a savior. The ice blocks are stable. Let’s fill the equation and send the penguins across.",
    send: true
  },
  Screen3Step3Message2: {
    role: "agent",
    content: "What's the total number of penguins we have?",
    send: true
  },
  Screen3Step3Message3: {
    role: "agent",
    content: "And how many groups did we make?",
    send: true
  },
  Screen3Step3Message4: {
    role: "agent",
    content: "How many penguins were in each group?",
    send: true
  },
  
  Screen3Step3Message5: {
    role: "agent",
    content: "That's not right. Try using the hint!",
    send: true
  },
  Screen3Step3Message6: {
    role: "admin",
    content: "User has entered incorrect answer ${attempt} for the question 'What's the total number of penguins we have?.",
    send: true
  },
  Screen3Step3Message7: {
    role: "agent",
    content: "Oops! that's incorrect. Try using the hint!",
    send: true
  },
  Screen3Step3Message8: {
    role: "admin",
    content: "User has entered incorrect answer ${attempt} for the question 'What's the total number of ice blocks we have?.' which the user have to divide the total number of penguins by the total number of ice blocks.",
    send: true
  },
  Screen3Step3Message9: {
    role: "agent",
    content: "That's not right. Try using the hint!",
    send: true
  },
  Screen3Step3Message10: {
    role: "admin",
    content: "User has entered incorrect answer ${attempt} for the question 'How many penguins were in each group?.' which is the result of the division of the total number of penguins by the total number of ice blocks.",
    send: true
  },
  Screen3Step4Message1: {
    role: "agent",
    content: "Can you tell me how to read this equation?",
    send: true
  },
  Screen4Step0Message1: {
    role: "agent",
    content: "Group and Drag animation.",
    send: true
  },
  Screen4Step1Message1: {
    role: "agent",
    content: "Can you help group the penguins on the blocks?",
    send: true
  },
  Screen4Step2Message1: {
    role: "agent",
    content: "Let's drag the penguins groups to the blocks to see if you can help them.",
    send: true
  },
  Screen4Step2Message2: {
    role: "agent",
    content: "Too many penguins are left behind! Try increasing the penguins in each group to make better use of the ice blocks.",
    send: true
  },
  Screen4Step2Message3: {
    role: "agent",
    content: "Wait… something’s off. There is still ${a} penguin with nowhere to go! Hmm.",
    send: true
  },
  Screen4Step3Message1: {
    role: "agent",
    content: "This penguin is a REMAINDER.",
    send: true
  },
  Screen4Step3Message2: {
    role: "agent",
    content: "But this doesn’t mean you did not divide correctly, you did all you could. Let’s write this in equation form.",
    send: true
  },
  Screen4Step4Message1: {
    role: "agent",
    content: "But first, let’s try to write our situation in words.",
    send: true
  },
  Screen4Step5Message1: {
    role: "agent",
    content: "Even if the number isn’t evenly distributed, we can write it in the equation form by adding R which indicates the remainder.",
    send: true
  },  
  Screen4Step5Message2: {
    role: "agent",
    content: "Start filling the boxes, click on help if you are stuck somewhere.",
    send: true
  },
  Screen4Step5Message3: {
    role: "admin",
    content: "User has entered incorrect answer ${attempt} for the question 'How many penguins are left out.' which is the result of the division of the total number of penguins by the total number of ice blocks.",
    send: true
  },
  Screen5Step0Message1: {
    role: "agent",
    content: "We've got ${a} penguins waiting to cross. The ice blocks will be arriving soon.",
    send: true
  }, 
  Screen6Step0Message1: {
    role: "agent",
    content: "welcome",
    send: true
  },
  Screen6Step1Message1: {
    role: "agent",
    content: "Click once to preview how the penguins will be grouped. Double click to confirm the group size you want to use.",
    send: true
  },
  Screen6Step2Message1: {
    role: "agent",
    content: "There are still ${a} penguins that can't be grouped equally..",
    send: true
  },
  Screen6Step2Message2: {
    role: "agent",
    content: "There is still 1 penguin that can't be grouped equally.",
    send: true
  },
  Screen6Step3Message1: {
    role: "agent",
    content: "Let's try to write our situation in words.",
    send: true
  },
  Screen6Step4Message1: {
    role: "agent",
    content: "Now we will complete the division equation by filling in the boxes one by one.",
    send: true
  },
  Screen6Step4Message2: {
    role: "agent",
    content: "You got it right, there will be ${a} remainder. Let’s see how many more penguins do we need, so that no one is left behind.",
    send: true
  },
  Screen6Step5Message1: {
    role: "agent",
    content: "Okay let’s go back a bit. With this button, you’ll be able to call more penguins.",
    send: true
  },
  Screen6Step5Message2: {
    role: "agent",
    content: "I am noting down the equation, and we will update it with every increasing total.",
    send: true
  },
  Screen6Step5Message3: {
    role: "agent",
    content: "Once we have as many remaining penguins as the blocks, we can increase the count of penguins in a group by 1",
    send: true
  },
};
