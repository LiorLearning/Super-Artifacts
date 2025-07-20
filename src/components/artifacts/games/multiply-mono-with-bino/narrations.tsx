interface Message {
  role: string;
  content: string;
  send: boolean;
}

export const narrations: { [key: string]: Message } = {
  // Step 0 - Introduction
  Screen1Step0Message1: {
    role: "agent",
    content: "Welcome to Multiply Master! Today we'll learn how to multiply a monomial by a binomial using the area model. We'll multiply 3x by 2x minus 1. Let's start by setting up our factors!",
    send: true
  },

  // Step 1 - Factor 1 setup
  Screen1Step1Message1: {
    role: "agent",
    content: "First, let's represent the monomial 3x. Drag three plus x tiles to the Factor 1 area to show 3x.",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "Great! You've correctly represented 3x with three plus x tiles. Now let's move to Factor 2.",
    send: true
  },
  Screen1Step1Message3: {
    role: "agent",
    content: "Not quite right. Remember, 3x means 3 times x, so you need exactly three plus x tiles.",
    send: true
  },

  // Step 2 - Factor 2 setup  
  Screen1Step2Message1: {
    role: "agent",
    content: "Now let's represent the binomial 2x minus 1. Drag two plus x tiles and one minus 1 tile to the Factor 2 area.",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "Perfect! You've represented 2x minus 1 correctly. Now we'll create the multiplication grid.",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Check your tiles. For 2x minus 1, you need two plus x tiles and one minus 1 tile.",
    send: true
  },

  // Step 3 - Grid completion
  Screen1Step3Message1: {
    role: "agent",
    content: "Complete the multiplication grid by dragging the correct result tiles into each cell. Remember: when you multiply terms, you multiply the coefficients and add the exponents!",
    send: true
  },
  Screen1Step3Message2: {
    role: "agent",
    content: "Correct! That cell shows the right product.",
    send: true
  },
  Screen1Step3Message3: {
    role: "agent",
    content: "Not correct. Think about what happens when you multiply these terms together.",
    send: true
  },
  Screen1Step3Message4: {
    role: "agent",
    content: "Remember, minus 1 times x equals minus x. Pay attention to the signs!",
    send: true
  },
  Screen1Step3Message5: {
    role: "agent",
    content: "Excellent! You've completed the area model. The product is 6x squared minus 3x.",
    send: true
  },
  Screen1Step3Message6: {
    role: "agent",
    content: "The correct tiles are now in place. Study how each cell represents the multiplication of the corresponding terms.",
    send: true
  },

  // Step 4 - Multiple choice
  Screen1Step4Message1: {
    role: "agent",
    content: "What is the product of 3x times 2x minus 1?",
    send: true
  },
  Screen1Step4Message2: {
    role: "agent",
    content: "Correct! The product is 6x squared minus 3x.",
    send: true
  },
  Screen1Step4Message3: {
    role: "agent",
    content: "Incorrect. Look at your completed grid to find the right answer.",
    send: true
  },
  Screen1Step4Message4: {
    role: "agent",
    content: "The product is 6x squared minus 3x.",
    send: true
  },

  // General messages
  ShowMeMessage: {
    role: "agent",
    content: "Show Me",
    send: true
  },
  TryAgainMessage: {
    role: "agent",
    content: "Try Again",
    send: true
  },
  NextStepMessage: {
    role: "agent",
    content: "Continue",
    send: true
  },
  ResetMessage: {
    role: "agent",
    content: "Reset",
    send: true
  },
  HintMessage: {
    role: "agent",
    content: "Hint",
    send: true
  }
};
