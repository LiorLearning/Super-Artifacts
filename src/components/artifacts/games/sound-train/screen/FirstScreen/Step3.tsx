import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen, goToStep } from '../../utils/helper';
import Background from '../../components/background';
import Coach from '../../components/Coach';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';

interface Screen1Step3Props extends BaseProps {

}

export default function Screen1Step3({ sendAdminMessage }: Screen1Step3Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state1.words;
  const letter = gameStateRef.current.state1.letter;
  const [start, setStart] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [end, setEnd] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1 for words[3], words[4]
  const [showCallout, setShowCallout] = useState({
    word1: false,
    word2: false
  });
  const [showCrossButton, setShowCrossButton] = useState({
    word1: false,
    word2: false
  });
  const [moveIcon, setMoveIcon] = useState({
    word1: false,
    word2: false
  });
  const [light, setLight] = useState(false);
  const [lightColor, setLightColor] = useState('green'); // 'green' or 'red'

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          // Start with first word (book)
          setShowCallout(prev => ({ ...prev, word1: true }));
          setShowCrossButton(prev => ({ ...prev, word1: true }));
          sendAdminMessage(narration.Screen1Step3Message1.role, narration.Screen1Step3Message1.content, () => {
            sendAdminMessage(narration.Screen1Step3Message2.role, narration.Screen1Step3Message2.content);
          });
        }, 3000);
      }, 1000);
    }
  }, []);

  const handleWordClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof moveIcon;

    // Only show red light, no animation, no word change since word doesn't start with target letter
    setLight(true);
    setLightColor('red');

    // Reset light after 2 seconds
    setTimeout(() => {
      setLight(false);
    }, 2000);
  };

  const handleCrossClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof showCallout;
    
    // Show green light and hide callout/cross button
    setLight(true);
    setLightColor('green');
    setShowCallout(prev => ({ ...prev, [wordKey]: false }));
    setShowCrossButton(prev => ({ ...prev, [wordKey]: false }));

    // Send the third narration message (skip message)
    const skipMessageIndex = (wordIndex + 1) * 3; // 3, 6 for first and second word
    sendAdminMessage(narration[`Screen1Step3Message${skipMessageIndex}`].role, narration[`Screen1Step3Message${skipMessageIndex}`].content);

    setTimeout(() => {
      setLight(false);
      
      if (wordIndex < 1) {
        // Move to next word
        setCurrentWord(wordIndex + 1);
        const nextWordKey = `word${wordIndex + 2}` as keyof typeof showCallout;
        setShowCallout(prev => ({ ...prev, [nextWordKey]: true }));
        setShowCrossButton(prev => ({ ...prev, [nextWordKey]: true }));

        // Send narration for next word
        const nextMessageIndex = (wordIndex + 1) * 3 + 1; // 4 for second word
        sendAdminMessage(narration[`Screen1Step3Message${nextMessageIndex}`].role, narration[`Screen1Step3Message${nextMessageIndex}`].content, () => {
          sendAdminMessage(narration[`Screen1Step3Message${nextMessageIndex + 1}`].role, narration[`Screen1Step3Message${nextMessageIndex + 1}`].content);
        });
      } else {
        // All words completed, move to end
        setEnd(true);
        setShowSuccess(true);
        setTimeout(() => {
          setShowNext(true);
        }, 3000);
      }
    }, 2000);
  };

  // Custom animation styles with two center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(120%)'; // Move to right end
    } else if (start) {
      // Two center positions for book and sun
      const centerPositions = ['translateX(-2%)', 'translateX(28%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  const getLightImage = () => {
    if (light) {
      return lightColor === 'green' ? images.greenlight : images.redlight;
    }
    return images.greenlight;
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      {showSuccess && <SuccessAnimation />}

      {showNext && <NextButton onClick={() => goToScreen('second', setGameStateRef)} />}

      <Background />

      {/* Light */}
      {/* <img src={getLightImage()} alt="light" className="absolute z-30 bottom-[35vh] left-0 h-[56vh] w-[18vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" /> */}

      {/* Train */}
      <div
        className="absolute w-max bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}>

        {/* Second Coach - Sun */}
        <Coach
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="sun"
          showCallout={false}
          moveIcon={moveIcon.word2}
          onWordClick={() => handleWordClick(1)}
          showCrossButton={showCrossButton.word2}
          onCrossClick={() => handleCrossClick(1)}
          highlightCross={showCallout.word2}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* First Coach - Book */}
        <Coach
          word={words[3]}
          iconSrc={images.book}
          iconAlt="book"
          showCallout={false}
          moveIcon={moveIcon.word1}
          onWordClick={() => handleWordClick(0)}
          showCrossButton={showCrossButton.word1}
          onCrossClick={() => handleCrossClick(0)}
          highlightCross={showCallout.word1}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[1vh]" />
      </div>

      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px white) drop-shadow(0 0 20px white);
          animation: highlight 1.5s ease-in-out infinite;
        }

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
          }
          50% {
            filter: drop-shadow(0 0 10px white) drop-shadow(0 0 15px white) drop-shadow(0 0 20px white);
          }
          100% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
          }
        }

        @keyframes moveicon {
          0% {
            position: absolute;
            transform: translate(0, 0) scale(1);
            rotate: 0deg;
            opacity: 1;
          }
          100% {
            position: absolute;
            transform: translate(5vw, -50vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }

        .moveicon {
          animation: moveicon 1s ease-out 1;
        }
      `}</style>
    </div>
  );
}