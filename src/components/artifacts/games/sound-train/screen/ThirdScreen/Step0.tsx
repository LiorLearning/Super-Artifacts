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
import { sounds } from '../../utils/sound';

interface Screen3Step0Props extends BaseProps {

}

export default function Screen3Step0({ sendAdminMessage }: Screen3Step0Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state3.words;
  const letter = gameStateRef.current.state3.letter;
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [iconAnimation, setIconAnimation] = useState({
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
  const [highlighSkip, setHighlighSkip] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {

        setStart(true);
        sounds.trainwhistle();

        setTimeout(() => {
          setShowSkip(true);
          sendAdminMessage(narration.Screen2Step0Message1.role, narration.Screen2Step0Message1.content, () => {
            setTimeout(() => {
              sendAdminMessage(narration.Screen2Step0Message2.role, narration.Screen2Step0Message2.content);
            }, 1000);
          });
        }, 3000);

      }, 1000);
    }
  }, []);

  const wordStartsWithLetter = (wordIndex: number) => {
    const word = words[wordIndex];
    return word && word.toLowerCase().startsWith(letter.toLowerCase());
  };

  const handleWordClick = (wordIndex: number) => {

    const wordKey = `word${wordIndex + 1}` as keyof typeof iconAnimation;
    const word = words[wordIndex];

    setHighlighSkip(false);
    setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

    if (wordStartsWithLetter(wordIndex)) {
      setIconAnimation(prev => ({ ...prev, [wordKey]: true }));
      setTimeout(() => {
        setIconAnimation(prev => ({ ...prev, [wordKey]: false }));
      }, 3000)
      setIconDone(prev => ({ ...prev, [wordKey]: true }));
      setLight(true);

      setTimeout(() => {
        sounds.icondrop();
        setHighlightStation(true);
        setTimeout(() => {
          setHighlightStation(false);
        }, 1000);
      }, 3000)

      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

      setTimeout(() => {
        proceedToNextWord(wordIndex);
      }, 3000)

    } else {

      sounds.wrongclicked();

      setWrongIconClick(prev => ({ ...prev, [wordKey]: true }));
      setTimeout(() => {
        setWrongIconClick(prev => ({ ...prev, [wordKey]: false }));
      }, 1500);
      setLight(false);

      sendAdminMessage('agent', `${word} doesn't start with ${letter}, let's skip them`);

      setTimeout(() => {
        setHighlighSkip(true);
      }, 1000);
    }
  };

  const handleSkipClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof iconDone;
    const word = words[wordIndex];

    setHighlighSkip(false);

    if (!wordStartsWithLetter(wordIndex)) {

      setLight(true);

      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
      setLight(true);

      setTimeout(() => {
        proceedToNextWord(wordIndex);
      }, 3000)

    } else {

      sounds.wrongclicked();
      setLight(false);

      sendAdminMessage('agent', `${word} starts with ${letter}, let's move them`);

      setTimeout(() => {
        setHighlightIcon(prev => ({ ...prev, [wordKey]: true }));
      }, 1000);
    }
  };

  const proceedToNextWord = (wordIndex: number) => {
    setCurrentWord(wordIndex + 1);


    if (wordIndex < 4) {
      const messageIndex = (wordIndex + 1) * 2 + 1;

      setTimeout(() => {
        sendAdminMessage(narration[`Screen2Step0Message${messageIndex}`].role, narration[`Screen2Step0Message${messageIndex}`].content, () => {
          setTimeout(() => {
            sendAdminMessage(narration[`Screen2Step0Message${messageIndex + 1}`].role, narration[`Screen2Step0Message${messageIndex + 1}`].content, () => {
            });
          }, 1000);
        });
      }, 3000);
    } else {
      setEnd(true);
      setShowSkip(false);
      sounds.nextstep();
      setShowSuccess(true);
      setTimeout(() => {
        setShowNext(true);
      }, 3000);
    }
  };

  const getTrainStyles = () => {
    let transform = 'translateX(-100%)';

    if (end) {
      transform = 'translateX(80%)';
    } else if (start) {
      const centerPositions = [
        'translateX(-36.5%)',
        'translateX(-21%)',
        'translateX(-6%)',
        'translateX(9%)',
        'translateX(24%)'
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

      {showNext && <NextButton onClick={() => goToScreen('fourth', setGameStateRef)} />}

      {showSkip && <img src={images.skip} alt="skip"
        className="absolute z-30 bottom-[4vh] rounded-lg shadow-[0vh_0.5vh_0_0_#e4a150] translate-x-[40.5vw] h-[6vh] w-[9vw] transition duration-300 hover:cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#e4a150]"
        onClick={() => handleSkipClick(currentWord)}
        style={{
          animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
        }} />}

      {(iconAnimation.word1 || iconAnimation.word2 || iconAnimation.word3 || iconAnimation.word4 || iconAnimation.word5) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={iconAnimation.word1 ? images.astronaut : iconAnimation.word2 ? images.alligator : iconAnimation.word3 ? images.book : iconAnimation.word4 ? images.actor : images.sun}
            alt="icon"
            style={{ animation: 'moveicon 3s ease-in-out 1' }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[15.75vh] w-[9vw] z-40"

          />
        </div>
      )}

      <Background highlightStation={highlightStation} light={light} />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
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