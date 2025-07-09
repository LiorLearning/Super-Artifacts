import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import { Coach2 } from '../../components/Coach';

interface Screen1Step2Props extends BaseProps {

}

export default function Screen1Step2({ sendAdminMessage }: Screen1Step2Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state1.words;
  const [start, setStart] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [end, setEnd] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1, 2 for words[1], words[2], words[3]
  const [highlightIcon, setHighlightIcon] = useState({
    word1: false,
    word2: false,
    word3: false
  });
  const [moveIcon, setMoveIcon] = useState({
    word1: false,
    word2: false,
    word3: false
  });
  const [light, setLight] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          // Start with first word
          setHighlightIcon(prev => ({ ...prev, word1: true }));
          sendAdminMessage(narration.Screen1Step2Message1.role, narration.Screen1Step2Message1.content, () => {
            sendAdminMessage(narration.Screen1Step2Message2.role, narration.Screen1Step2Message2.content);
          });
        }, 3000);
      }, 1000);
    }
  }, []);

  const handleWordClick = (wordIndex: number) => {
    const wordKey = `word${wordIndex + 1}` as keyof typeof moveIcon;

    // Set move animation for current word
    setMoveIcon(prev => ({ ...prev, [wordKey]: true }));
    setTimeout(() => {
      setHighlightStation(true);
      setTimeout(() => {
        setHighlightStation(false);
      }, 1000);
    }, 1000);

    setLight(true);
    setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

    // Reset moveIcon to false after 1 second (to turn light back to normal)
    setTimeout(() => {
      setLight(false);
    }, 2000)  ;

    setTimeout(() => {
      if (wordIndex < 2) {
        // Move to next word
        setCurrentWord(wordIndex + 1);
        const nextWordKey = `word${wordIndex + 2}` as keyof typeof highlightIcon;
        setHighlightIcon(prev => ({ ...prev, [nextWordKey]: true }));

        // Send narration for next word
        const nextMessageIndex = (wordIndex + 1) * 2 + 1; // 3, 5 for second and third word
        sendAdminMessage(narration[`Screen1Step2Message${nextMessageIndex}`].role, narration[`Screen1Step2Message${nextMessageIndex}`].content, () => {
          sendAdminMessage(narration[`Screen1Step2Message${nextMessageIndex + 1}`].role, narration[`Screen1Step2Message${nextMessageIndex + 1}`].content);
        });
      } else {
        // All words completed, move to end
        setEnd(true);
        setTimeout(() => {
          setShowNext(true);
        }, 3000);
      }
    }, 1000);
  };

  // Custom animation styles with three center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(100%)'; // Move to right end
    } else if (start) {
      // Three center positions c1, c2, c3 based on current word
      const centerPositions = ['translateX(-9%)', 'translateX(13%)', 'translateX(35%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      {showNext && <NextButton onClick={() => goToStep('first', setGameStateRef, 3)} />}

      <Background highlightStation={highlightStation} />


      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Third Coach - Actor */}
        <Coach2
          word={words[3]}
          iconSrc={images.actor}
          iconAlt="actor"
          moveIcon={moveIcon.word3}
          onWordClick={() => handleWordClick(2)}
          highlightIcon={highlightIcon.word3}
          currentWord={currentWord === 2}
        />


        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* Second Coach - Aligator */}
        <Coach2
          word={words[2]}
          iconSrc={images.aligator}
          iconAlt="alligator"
          moveIcon={moveIcon.word2}
          onWordClick={() => handleWordClick(1)}
          highlightIcon={highlightIcon.word2}
          currentWord={currentWord === 1}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />


        {/* First Coach - Astronaut */}
        <Coach2
          word={words[1]}
          iconSrc={images.astronaut}
          iconAlt="astronaut"
          moveIcon={moveIcon.word1}
          onWordClick={() => handleWordClick(0)}
          highlightIcon={highlightIcon.word1}
          currentWord={currentWord === 0}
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