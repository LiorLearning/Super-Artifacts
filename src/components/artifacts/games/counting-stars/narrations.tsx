interface Message {
  role: string;
  content: string;
  send: boolean;
}

export const narrations: { [key: string]: Message } = {
  // Intro Screen
  IntroWelcome: {
    role: "agent",
    content: "Welcome to Counting Stars! Astronaut Shelby is ready to explore the skies with you.",
    send: true
  },
  IntroStartPrompt: {
    role: "agent", 
    content: "Click the big Start button to begin your star adventure!",
    send: true
  },

  // Demo Mode
  DemoStart: {
    role: "agent",
    content: "Hi there, space explorer! Let's watch how Shelby counts the stars.",
    send: true
  },
  DemoPatternCreation: {
    role: "agent",
    content: "Watch closely — here comes the counting path!",
    send: true
  },
  DemoStarClickOne: {
    role: "agent",
    content: "One!",
    send: true
  },
  DemoStarClickTwo: {
    role: "agent",
    content: "Two!",
    send: true
  },
  DemoStarClickThree: {
    role: "agent",
    content: "Three!",
    send: true
  },
  DemoStarClickFour: {
    role: "agent",
    content: "Four!",
    send: true
  },
  DemoStarClickFive: {
    role: "agent",
    content: "Five!",
    send: true
  },
  DemoStarClickSix: {
    role: "agent",
    content: "Six!",
    send: true
  },
  DemoStarClickSeven: {
    role: "agent",
    content: "Seven!",
    send: true
  },
  DemoStarClickEight: {
    role: "agent",
    content: "Eight!",
    send: true
  },
  DemoCountingAnimation: {
    role: "agent",
    content: "One… two… three… four… five… six… seven… eight.",
    send: true
  },
  DemoQuestionPhase: {
    role: "agent",
    content: "He counted 8 stars in total",
    send: true
  },
  DemoCorrectAnswer: {
    role: "agent",
    content: "Captain Shelby marks the answer!",
    send: true
  },
  DemoOkButtonPrompt: {
    role: "agent",
    content: "And he will now click OK to submit",
    send: true
  },
  DemoRecountingStart: {
    role: "agent",
    content: "And now let's recount",
    send: true
  },
  DemoRecountOne: {
    role: "agent",
    content: "One",
    send: true
  },
  DemoRecountTwo: {
    role: "agent",
    content: "Two",
    send: true
  },
  DemoRecountThree: {
    role: "agent",
    content: "Three",
    send: true
  },
  DemoRecountFour: {
    role: "agent",
    content: "Four",
    send: true
  },
  DemoRecountFive: {
    role: "agent",
    content: "Five",
    send: true
  },
  DemoRecountSix: {
    role: "agent",
    content: "Six",
    send: true
  },
  DemoRecountSeven: {
    role: "agent",
    content: "Seven",
    send: true
  },
  DemoRecountEight: {
    role: "agent",
    content: "Eight",
    send: true
  },
  DemoPatternComplete: {
    role: "agent",
    content: "Shelby has connected all stars",
    send: true
  },
  DemoEnd: {
    role: "agent",
    content: "Now it's your turn to help Captain Shelby",
    send: true
  },

  // Normal Gameplay
  NewPatternStart: {
    role: "agent",
    content: "Let's count the stars in a different way, start by clicking on the glowing one",
    send: true
  },
  ThirdPatternStart: {
    role: "agent",
    content: "Let's try another way, click on the glowing star",
    send: true
  },
  StarClickOne: {
    role: "agent",
    content: "One!",
    send: true
  },
  StarClickTwo: {
    role: "agent",
    content: "Two!",
    send: true
  },
  StarClickThree: {
    role: "agent",
    content: "Three!",
    send: true
  },
  StarClickFour: {
    role: "agent",
    content: "Four!",
    send: true
  },
  StarClickFive: {
    role: "agent",
    content: "Five!",
    send: true
  },
  StarClickSix: {
    role: "agent",
    content: "Six!",
    send: true
  },
  StarClickSeven: {
    role: "agent",
    content: "Seven!",
    send: true
  },
  StarClickEight: {
    role: "agent",
    content: "Eight!",
    send: true
  },
  PatternComplete: {
    role: "agent",
    content: "You've connected all the stars!",
    send: true
  },
  QuestionPrompt: {
    role: "agent",
    content: "How many stars did you count?",
    send: true
  },
  CorrectAnswerFeedback: {
    role: "agent",
    content: "Correct! Let's count them again.",
    send: true
  },
  Recounting: {
    role: "agent",
    content: "One… two… three… four… five… six… seven… eight. 8 stars!",
    send: true
  },
  IncorrectAnswerFeedback: {
    role: "agent",
    content: "Hmm, not quite! Let's count them again.",
    send: true
  },
  ProgressUpdate: {
    role: "agent",
    content: "Great work! One pattern down, two to go.",
    send: true
  },

  // Final Screen
  FinalIntro: {
    role: "agent",
    content: "We counted the same stars in three different ways",
    send: true
  },
  FinalPrompt: {
    role: "agent",
    content: "Did we get the same number every time?",
    send: true
  },
  FinalCorrectFeedback: {
    role: "agent",
    content: "You're Right! We can count the stars in any order. We'll always get eight stars!",
    send: true
  },
  FinalIncorrectFeedback: {
    role: "agent",
    content: "We can count the stars in any order. We'll always get eight stars!",
    send: true
  }
};
