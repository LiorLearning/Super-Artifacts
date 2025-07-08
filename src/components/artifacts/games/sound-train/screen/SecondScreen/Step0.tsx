import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import { goToScreen } from '../../utils/helper';
import Background from '../../components/background';
import { Coach2 } from '../../components/Coach';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';

interface Screen2Step0Props extends BaseProps {

}

export default function Screen2Step0({ sendAdminMessage }: Screen2Step0Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state2.words;
  const letter = gameStateRef.current.state2.letter;
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1, 2, 3, 4 for words[0] through words[4]
  const [moveIcon, setMoveIcon] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [highlightIcon, setHighlightIcon] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [highlightCross, setHighlightCross] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [wrongIconClick, setWrongIconClick] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [highlightStation, setHighlightStation] = useState(false);
  const [light, setLight] = useState(false);
  const [lightColor, setLightColor] = useState('green');

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          // Start with first word (currentWord = 0 for Astronaut)
          sendAdminMessage(narration.Screen2Step0Message1.role, narration.Screen2Step0Message1.content, () => {
            sendAdminMessage(narration.Screen2Step0Message2.role, narration.Screen2Step0Message2.content);
          });
        }, 3000);
      }, 1000);
    }
  }, []);

  // Check if word starts with target letter
  const wordStartsWithLetter = (wordIndex: number) => {
    const word = words[wordIndex];
    return word && word.toLowerCase().startsWith(letter.toLowerCase());
  };

  const handleWordClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof moveIcon;
    const word = words[wordIndex];
    
    if (wordStartsWithLetter(wordIndex)) {
      // Correct action: word starts with target letter
      setMoveIcon(prev => ({ ...prev, [wordKey]: true }));
      setLight(true);
      setLightColor('green');
      
      // Highlight station
      setTimeout(() => {
        setHighlightStation(true);
        setTimeout(() => {
          setHighlightStation(false);
        }, 1000);
      }, 1200)
      
      // Clear any highlights and hide cross
      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
      setHighlightCross(prev => ({ ...prev, [wordKey]: false }));

      setTimeout(() => {
        setLight(false);
        proceedToNextWord(wordIndex);
      }, 2000);
    } else {
      // Wrong action: word doesn't start with target letter, highlight cross
      setHighlightCross(prev => ({ ...prev, [wordKey]: true }));
      setWrongIconClick(prev => ({ ...prev, [wordKey]: true }));
      setTimeout(() => {
        setWrongIconClick(prev => ({ ...prev, [wordKey]: false }));
      }, 1500);
      setLight(true);
      setLightColor('red');
      
      // Send wrong click narration
      sendAdminMessage('agent', `${word} doesn't start with ${letter}, let's cross them`);
      
      setTimeout(() => {
        setLight(false);
        setHighlightCross(prev => ({ ...prev, [wordKey]: false }));
      }, 2000);
    }
  };

  const handleCrossClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof highlightIcon;
    const word = words[wordIndex];
    
    if (wordStartsWithLetter(wordIndex)) {
      // Wrong action: word starts with target letter, highlight icon
      setHighlightIcon(prev => ({ ...prev, [wordKey]: true }));
      setLight(true);
      setLightColor('red');
      
      // Send wrong click narration
      sendAdminMessage('agent', `${word} starts with ${letter}, let's move them`);
      
      setTimeout(() => {
        setLight(false);
        setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
      }, 2000);
    } else {
      // Correct action: word doesn't start with target letter
      setLight(true);
      setLightColor('green');
      
      // Clear any highlights and hide cross
      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
      setHighlightCross(prev => ({ ...prev, [wordKey]: false }));

      setTimeout(() => {
        setLight(false);
        proceedToNextWord(wordIndex);
      }, 2000);
    }
  };

  const proceedToNextWord = (wordIndex: number) => {
    setCurrentWord(wordIndex + 1);
    if (wordIndex < 4) {
      // Send narration for next word using correct Screen2Step0 messages
      const messageIndex = (wordIndex + 1) * 2 + 1; // 3, 5, 7, 9 for words 1, 2, 3, 4
      sendAdminMessage(narration[`Screen2Step0Message${messageIndex}`].role, narration[`Screen2Step0Message${messageIndex}`].content, () => {
        sendAdminMessage(narration[`Screen2Step0Message${messageIndex + 1}`].role, narration[`Screen2Step0Message${messageIndex + 1}`].content);
      });
    } else {
      // All words completed, move to end
      setEnd(true);
      setShowSuccess(true);
      setTimeout(() => {
        setShowNext(true);
      }, 3000);
    }
  };

  // Custom animation styles with five center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(80%)'; // Move to right end
    } else if (start) {
      // Five center positions based on current word
      const centerPositions = [
        'translateX(-48%)', 
        'translateX(-32%)', 
        'translateX(-16%)', 
        'translateX(0%)', 
        'translateX(16%)'
      ];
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

      {showNext && <NextButton onClick={() => goToScreen('third', setGameStateRef)} />}

      <Background highlightStation={highlightStation} />

      {/* Light */}
      {/*   <img src={getLightImage()} alt="light" className="absolute z-30 bottom-[35vh] left-0 h-[56vh] w-[18vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" /> */}

      {/* Train */}
      <div
        className="absolute w-max bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}>

        {/* Fifth Coach - words[4] = Sun */}
        <Coach2
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="sun"
          moveIcon={moveIcon.word5}
          onWordClick={() => handleWordClick(4)}
          onCrossClick={() => handleCrossClick(4)}
          highlightIcon={highlightIcon.word5}
          highlightCross={highlightCross.word5}
          showCross={currentWord === 4}
          wrongIconClick={wrongIconClick.word5}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* Fourth Coach - words[3] = Actor */}
        <Coach2
          word={words[3]}
          iconSrc={images.actor}
          iconAlt="actor"
          moveIcon={moveIcon.word4}
          onWordClick={() => handleWordClick(3)}
          onCrossClick={() => handleCrossClick(3)}
          highlightIcon={highlightIcon.word4}
          highlightCross={highlightCross.word4}
          showCross={currentWord === 3}
          wrongIconClick={wrongIconClick.word4}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* Third Coach - words[2] = Book */}
        <Coach2
          word={words[2]}
          iconSrc={images.book}
          iconAlt="book"
          moveIcon={moveIcon.word3}
          onWordClick={() => handleWordClick(2)}
          onCrossClick={() => handleCrossClick(2)}
          highlightIcon={highlightIcon.word3}
          highlightCross={highlightCross.word3}
          showCross={currentWord === 2}
          wrongIconClick={wrongIconClick.word3}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* Second Coach - words[1] = Aligator */}
        <Coach2
          word={words[1]}
          iconSrc={images.aligator}
          iconAlt="alligator"
          moveIcon={moveIcon.word2}
          onWordClick={() => handleWordClick(1)}
          onCrossClick={() => handleCrossClick(1)}
          highlightIcon={highlightIcon.word2}
          highlightCross={highlightCross.word2}
          showCross={currentWord === 1}
          wrongIconClick={wrongIconClick.word2}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* First Coach - words[0] = Astronaut */}
        <Coach2
          word={words[0]}
          iconSrc={images.astronaut}
          iconAlt="astronaut"
          moveIcon={moveIcon.word1}
          onWordClick={() => handleWordClick(0)}
          onCrossClick={() => handleCrossClick(0)}
          highlightIcon={highlightIcon.word1}
          highlightCross={highlightCross.word1}
          showCross={currentWord === 0}
          wrongIconClick={wrongIconClick.word1}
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