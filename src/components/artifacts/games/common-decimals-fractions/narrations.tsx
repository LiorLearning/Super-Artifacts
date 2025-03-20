interface Message {
  role: string;
  content: string;
  send: boolean;
}


export const narrations: { [key: string]: Message } = {
  Screen1Step0Message1: {
    role: 'agent',
    content: 'Welcome',
    send: true
  },
  Screen1Step1Message1: {
    role: 'agent',
    content: 'First we need to find the correct representation of the key according to the fraction ${n}/${d}',
    send: true
  },
  Screen1Step1Message2: {
    role: 'agent',
    content: 'Through which we will be able to get the equivalent fraction',
    send: true
  },
  Screen1Step2Message1: {
    role: 'agent',
    content: 'Enter fraction to unlock code box',
    send: true
  },
  Screen1Step2Message2: {
    role: 'agent',
    content: 'Enter the Decimal it represents',
    send: true
  },
  Screen1Step2Message3: {
    role: 'agent',
    content: 'Pull the lever to unlock the chest',
    send: true
  },
  Screen1Step3Message1: {
    role: 'agent',
    content: 'Select the right key',
    send: true
  },
  Screen1Step3Message2: {
    role: 'agent',
    content: 'Wrong answer',
    send: true
  },
  Screen1Step3Message3: {
    role: 'agent',
    content: 'Correct answer',
    send: true
  },
  Screen1Step4Message1: {
    role: 'agent',
    content: 'Drag the key to the chest',
    send: true
  },
  Screen1Step5Message1: {
    role: 'agent',
    content: 'Now the key is ready to be used',
    send: true
  },
  Screen1Step6Message1: {
    role: 'agent',
    content: 'What fraction of the lock is yellow?',
    send: true
  },
  Screen1Step6Message2: {
    role: 'admin',
    content: 'User has entered wrong equivalent fraction for ${n} / ${d}. The correct answer is ${a} / ${b}. The user trying to get the equivalent fraction by correctly counting the yellow bars on the lock out of the total 10 sections on the lock. Correct the user mistake soratically without telling them the correct answer.',
    send: true
  },
  Screen1Step6Message3: {
    role: 'agent',
    content: "Now, let's find the decimal representation.",
    send: true
  },
  Screen1Step6Message4: {
    role: 'admin',
    content: 'User has entered wrong decimal value for the fraction ${n} / ${d}. The correct decimal is ${a}.${b}. The user is trying to convert the fraction to a decimal by counting the yellow bars on the lock out of the total 10 sections. Guide the user soratically without revealing the correct answer.',
    send: true
  },
  Screen1Step6Message5: {
    role: 'agent',
    content: 'That is the correct code. Let\'s unlock the chest.',
    send: true
  },
  Screen1Step7Message1: {
    role: 'agent',
    content: 'Pull the lever to unlock the chest',
    send: true
  },
  Screen1Step7Message2: {
    role: 'agent',
    content: 'Hurray! the decimal value for the fraction ${n}/${d} is ${decimal}',
    send: true
  },
  Screen3Step5Message1: {
    role: 'agent',
    content: 'Key is not fitting in the lock',
    send: true
  },
  Screen3Step5Message2: {
    role: 'agent',
    content: 'Split the lock',
    send: true
  },
  Screen3Step6Message1: {
    role: 'agent',
    content: 'Hammer is activated',
    send: true
  },  
  Screen3Step7Message1: {
    role: 'agent',
    content: "Now let's place the key in the new lock",
    send: true
  },
  Screen3Step9Message1: {
    role: 'admin',
    content: 'User has entered wrong equivalent fraction for ${n} / ${d}. The correct answer is ${a} / ${b}. The user trying to get the equivalent fraction by correctly counting the yellow part of the kye on the lock out of the total 100 sections on the lock. Correct the user mistake soratically without telling them the correct answer.',
    send: true
  },
  Screen3Step9Message2: {
    role: 'admin',
    content: 'User has entered wrong decimal value for the fraction ${n} / ${d}. The correct decimal is ${decimal}. The user is trying to convert the fraction to a decimal by counting the yellow bars on the lock out of the total 10 sections. Guide the user soratically without revealing the correct answer.',
    send: true
  },
  
};