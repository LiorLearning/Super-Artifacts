interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations = {
  // Step 0 - Introduction
  'Screen1Step0Message': "Welcome to Multiply Master! Today we'll learn how to multiply a monomial by a binomial using the area model. We'll multiply 3x by (2x - 1). Let's start by setting up our factors!",

  // Step 1 - Factor 1 setup
  'Screen1Step1Message': "First, let's represent the monomial 3x. Drag three '+x' tiles to the Factor 1 area to show 3x.",
  'Screen1Step1Success': "Great! You've correctly represented 3x with three '+x' tiles. Now let's move to Factor 2.",
  'Screen1Step1Incorrect': "Not quite right. Remember, 3x means 3 times x, so you need exactly three '+x' tiles.",

  // Step 2 - Factor 2 setup  
  'Screen1Step2Message': "Now let's represent the binomial (2x - 1). Drag two '+x' tiles and one '-1' tile to the Factor 2 area.",
  'Screen1Step2Success': "Perfect! You've represented (2x - 1) correctly. Now we'll create the multiplication grid.",
  'Screen1Step2Incorrect': "Check your tiles. For (2x - 1), you need two '+x' tiles and one '-1' tile.",

  // Step 3 - Grid completion
  'Screen1Step3Message': "Complete the multiplication grid by dragging the correct result tiles into each cell. Remember: when you multiply terms, you multiply the coefficients and add the exponents!",
  'Screen1Step3CellCorrect': "Correct! That cell shows the right product.",
  'Screen1Step3CellIncorrect': "Not correct. Think about what happens when you multiply these terms together.",
  'Screen1Step3SignError': "Remember, -1 times x = -x. Pay attention to the signs!",
  'Screen1Step3Success': "Excellent! You've completed the area model. The product is 6x² - 3x.",
  'Screen1Step3Hint': "The correct tiles are now in place. Study how each cell represents the multiplication of the corresponding terms.",

  // Step 4 - Multiple choice
  'Screen1Step4Message': "What is the product of 3x × (2x - 1)?",
  'Screen1Step4Correct': "Correct! The product is 6x² - 3x.",
  'Screen1Step4Incorrect': "Incorrect. Look at your completed grid to find the right answer.",
  'Screen1Step4Final': "The product is 6x² - 3x.",

  // General messages
  'ShowMeButton': "Show Me",
  'TryAgain': "Try Again",
  'NextStep': "Continue",
  'Reset': "Reset",
  'Hint': "Hint"
};
