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
  const [wrongIconClick, setWrongIconClick] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [iconDone, setIconDone] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false
  });
  const [highlightStation, setHighlightStation] = useState(false);
  const [light, setLight] = useState(true); // Default to green light
  const [lightColor, setLightColor] = useState('green');
  const [highlighSkip, setHighlighSkip] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          // Start with first word (currentWord = 0 for Astronaut)
          sendAdminMessage(narration.Screen2Step0Message1.role, narration.Screen2Step0Message1.content, () => {
            sendAdminMessage(narration.Screen2Step0Message2.role, narration.Screen2Step0Message2.content, () => {
              setHighlighSkip(true);
            });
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
    
    setHighlighSkip(false);
    
    if (wordStartsWithLetter(wordIndex)) {
      // Correct action: word starts with target letter
      setMoveIcon(prev => ({ ...prev, [wordKey]: true }));
      setIconDone(prev => ({ ...prev, [wordKey]: true }));
      setLight(true);
      setLightColor('green');
      
      // Highlight station
      setTimeout(() => {
        setHighlightStation(true);
        setTimeout(() => {
          setHighlightStation(false);
        }, 1000);
      }, 1200)
      
      // Clear any highlights
      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

      setTimeout(() => {
        setLight(true); // Reset to green light
        setLightColor('green');
        proceedToNextWord(wordIndex);
      }, 2000);
    } else {
      // Wrong action: word doesn't start with target letter, should use skip button
      setWrongIconClick(prev => ({ ...prev, [wordKey]: true }));
      setTimeout(() => {
        setWrongIconClick(prev => ({ ...prev, [wordKey]: false }));
      }, 1500);
      setLight(false); // Show red light
      setLightColor('red');
      
      // Send wrong click narration
      sendAdminMessage('agent', `${word} doesn't start with ${letter}, let's skip them`);
      
      setTimeout(() => {
        setLight(true); // Reset to green light
        setLightColor('green');
        setHighlighSkip(true);
      }, 2000);
    }
  };

  const handleSkipClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof iconDone;
    const word = words[wordIndex];
    
    setHighlighSkip(false);
    
    if (!wordStartsWithLetter(wordIndex)) {
      // Correct action: skipping word that doesn't start with target letter
      setIconDone(prev => ({ ...prev, [wordKey]: true }));
      setLight(true);
      setLightColor('green');
      
      // Clear any highlights
      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

      setTimeout(() => {
        setLight(true); // Keep green light
        setLightColor('green');
        proceedToNextWord(wordIndex);
      }, 2000);
    } else {
      // Wrong action: trying to skip word that starts with target letter
      setLight(false); // Show red light
      setLightColor('red');
      
      // Send wrong click narration
      sendAdminMessage('agent', `${word} starts with ${letter}, let's move them`);
      
      setTimeout(() => {
        setLight(true); // Reset to green light
        setLightColor('green');
        setHighlighSkip(true);
      }, 2000);
    }
  };

  const proceedToNextWord = (wordIndex: number) => {
    setCurrentWord(wordIndex + 1);
    if (wordIndex < 4) {
      // Send narration for next word using correct Screen2Step0 messages
      const messageIndex = (wordIndex + 1) * 2 + 1; // 3, 5, 7, 9 for words 1, 2, 3, 4
      sendAdminMessage(narration[`Screen2Step0Message${messageIndex}`].role, narration[`Screen2Step0Message${messageIndex}`].content, () => {
        sendAdminMessage(narration[`Screen2Step0Message${messageIndex + 1}`].role, narration[`Screen2Step0Message${messageIndex + 1}`].content, () => {
          setHighlighSkip(true);
        });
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

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      {showSuccess && <SuccessAnimation />}

      {showNext && <NextButton onClick={() => goToScreen('third', setGameStateRef)} />}

      {!end && <img src={images.skip} alt="skip" 
        className="absolute z-30 bottom-[4vh] rounded-lg shadow-[0vh_0.5vh_0_0_#e4a150] translate-x-[40.5vw] h-[6vh] w-[9vw] transition duration-300 hover:cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#e4a150]" 
        onClick={() => handleSkipClick(currentWord)}
        style={{
          animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
        }}/>}

      <Background highlightStation={highlightStation} light={light} />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 z-30 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Fifth Coach - words[4] = Sun */}
        <Coach2
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="sun"
          onWordClick={() => handleWordClick(4)}
          highlightIcon={highlightIcon.word5}
          currentWord={currentWord === 4}
          wrongIconClick={wrongIconClick.word5}
          iconDone={iconDone.word5}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* Fourth Coach - words[3] = Actor */}
        <Coach2
          word={words[3]}
          iconSrc={images.actor}
          iconAlt="actor"
          onWordClick={() => handleWordClick(3)}
          highlightIcon={highlightIcon.word4}
          currentWord={currentWord === 3}
          wrongIconClick={wrongIconClick.word4}
          iconDone={iconDone.word4}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* Third Coach - words[2] = Book */}
        <Coach2
          word={words[2]}
          iconSrc={images.book}
          iconAlt="book"
          onWordClick={() => handleWordClick(2)}
          highlightIcon={highlightIcon.word3}
          currentWord={currentWord === 2}
          wrongIconClick={wrongIconClick.word3}
          iconDone={iconDone.word3}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* Second Coach - words[1] = Aligator */}
        <Coach2
          word={words[1]}
          iconSrc={images.alligator}
          iconAlt="alligator"
          onWordClick={() => handleWordClick(1)}
          highlightIcon={highlightIcon.word2}
          currentWord={currentWord === 1}
          wrongIconClick={wrongIconClick.word2}
          iconDone={iconDone.word2}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* First Coach - words[0] = Astronaut */}
        <Coach2
          word={words[0]}
          iconSrc={images.astronaut}
          iconAlt="astronaut"
          onWordClick={() => handleWordClick(0)}
          highlightIcon={highlightIcon.word1}
          currentWord={currentWord === 0}
          wrongIconClick={wrongIconClick.word1}
          iconDone={iconDone.word1}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20.2vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[10vh]" />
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
            transform: translate(0, 0) scale(1);
            rotate: 0deg;
            opacity: 1;
          }

          30% {
            transform: translate(0, -25vh) scale(0.9);
            rotate: 0deg;
            opacity: 1;
          }
          40% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: -5deg;
            opacity: 1;
          }
          50% {
            transform: translate(0, -25vh) scale(1);
            rotate: 0deg;
            opacity: 1;
          }
          60% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: 5deg;
            opacity: 1;
          }
          
          100% {
            transform: translate(-3vw, -22vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}