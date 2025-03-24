interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: "agent",
    content: "Welcome, adventurer! A mysterious chest awaits you. Click on the map to begin your quest!",
    send: true
  },
  Screen1Step1Message1: {
    role: "agent",
    content: "To unlock the treasure, we must first find the right key using the fraction ${n}/${d}.",
    send: true
  },
  Screen1Step1Message2: {
    role: "agent",
    content: "This will reveal the equivalent fraction and lead us closer to the treasure!",
    send: true
  },
  Screen1Step2Message1: {
    role: "agent",
    content: "Enter the fraction to decode the lock!",
    send: true
  },
  Screen1Step2Message2: {
    role: "agent",
    content: "Then, enter the decimal value it represents!",
    send: true
  },
  Screen1Step2Message3: {
    role: "agent",
    content: "Pull the lever and watch the chest unlock!",
    send: true
  },
  Screen1Step3Message1: {
    role: "agent",
    content: "Choose the key that represents the fraction",
    send: true
  },
  Screen1Step3Message2: {
    role: "admin",
    content: "User selected the wrong key. The user have to select the correct key by seeing how much yellow shaded part is covered  in the Key.",
    send: true
  },
  Screen1Step3Message3: {
    role: "agent",
    content: "Yes! That's the right key!",
    send: true
  },
  Screen1Step4Message1: {
    role: "agent",
    content: "Drag the key to the chest and prepare for the next step!",
    send: true
  },
  Screen1Step5Message1: {
    role: "agent",
    content: "The key fits, and it left a glowing pattern behind.",
    send: true
  },
  Screen1Step6Message1: {
    role: "agent",
    content: "Look closely! What fraction of the lock is glowing yellow?",
    send: true
  },
  Screen1Step6Message2: {
    role: "admin",
    content: "User has entered an incorrect equivalent fraction for ${n} / ${d}. The correct answer is ${a} / ${b}. Guide the user Socratically: 'How many yellow bars do you see? How many total sections? Remember, fractions represent parts of a whole!'",
    send: true
  },
  Screen1Step6Message3: {
    role: "agent",
    content: "Now, let's uncover its decimal equivalent!",
    send: true
  },
  Screen1Step6Message4: {
    role: "admin",
    content: "User has entered an incorrect decimal value for ${n} / ${d}. The correct decimal is ${a}.${b}. Prompt them: 'Try dividing the numerator by the denominator. What do you get?'",
    send: true
  },
  Screen1Step6Message5: {
    role: "agent",
    content: "That's it! The code is correct! Onward to the chest!",
    send: true
  },
  Screen1Step7Message1: {
    role: "agent",
    content: "Pull the lever and claim your reward!",
    send: true
  },
  Screen1Step7Message2: {
    role: "agent",
    content: "You did it! The decimal value for the fraction ${n}/${d} is ${decimal}.",
    send: true
  },
  Screen2Step0Message1: {
    role: "agent",
    content: "A new chest awaits, click on the map to get started.",
    send: true
  },
  Screen3Step0Message1: {
    role: "agent",
    content: "A new chest awaits, click on the map to get started.",
    send: true
  },
  Screen3Step5Message1: {
    role: "agent",
    content: "Hmm... This key doesn't seem to fit!",
    send: true
  },
  Screen3Step5Message2: {
    role: "agent",
    content: "Try another approach—maybe the lock needs to be split!",
    send: true
  },
  Screen3Step6Message1: {
    role: "agent",
    content: "The hammer is ready! Let's break through!",
    send: true
  },
  Screen3Step7Message1: {
    role: "agent",
    content: "Now, place the key in the newly revealed lock!",
    send: true
  },
  Screen3Step9Message1: {
    role: "admin",
    content: "User has entered an incorrect equivalent fraction for ${n} / ${d}. The correct answer is ${a} / ${b}. Guide them Socratically: 'How many yellow sections are there? How many total sections? Break it down like a puzzle!'",
    send: true
  },
  Screen3Step9Message2: {
    role: "admin",
    content: "User has entered an incorrect decimal value for the fraction ${n} / ${d}. The correct decimal is ${decimal}. Guide them by asking: 'Think of division—numerator divided by denominator. What do you get?'",
    send: true
  },
  Screen4Step0Message1: {
    role: "agent",
    content: "A new chest awaits, click on the map to get started.",
    send: true
  },
  Screen4Step3Message1: {
    role: "agent",
    content: "Should we split the lock to 100 pieces or place it over 10?",
    send: true
  },
};