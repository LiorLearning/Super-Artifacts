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
  DemoCountingAnimation: {
    role: "agent",
    content: "One… two… three… four… five… six… seven… eight.",
    send: true
  },
  DemoPatternCompletion: {
    role: "agent",
    content: "Nice! We counted 8 stars!",
    send: true
  },
  DemoQuestionPhase: {
    role: "agent",
    content: "How many stars did we count?",
    send: true
  },
  DemoCorrectAnswer: {
    role: "agent",
    content: "Correct! Let's count again to be sure.",
    send: true
  },
  DemoRecounting: {
    role: "agent",
    content: "One… two… three… four… five… six… seven… eight. 8 stars!",
    send: true
  },
  DemoEnd: {
    role: "agent",
    content: "Great job! Now it's your turn to give it a try.",
    send: true
  },

  // Normal Gameplay
  NewPatternStart: {
    role: "agent",
    content: "Here's a new way to count the stars! Start at the glowing one.",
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
    content: "We counted the same stars in three different ways…",
    send: true
  },
  FinalPrompt: {
    role: "agent",
    content: "Did we get the same number every time?",
    send: true
  },
  FinalCorrectFeedback: {
    role: "agent",
    content: "You're right! We always get eight stars — no matter the order!",
    send: true
  }
};
