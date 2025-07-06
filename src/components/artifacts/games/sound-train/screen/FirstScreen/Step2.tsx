import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import Coach from '../../components/Coach';
import { images } from '../../utils/image';

interface Screen1Step2Props extends BaseProps {

}

export default function Screen1Step2({ sendAdminMessage }: Screen1Step2Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state1.words;
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1, 2 for words[1], words[2], words[3]
  const [showCallout, setShowCallout] = useState({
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

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setStart(true);
        setTimeout(() => {
          // Start with first word
          setShowCallout(prev => ({ ...prev, word1: true }));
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
    setLight(true);
    setShowCallout(prev => ({ ...prev, [wordKey]: false }));

    // Reset moveIcon to false after 1 second (to turn light back to normal)
    setTimeout(() => {
      setLight(false);
    }, 2000)  ;

    setTimeout(() => {
      if (wordIndex < 2) {
        // Move to next word
        setCurrentWord(wordIndex + 1);
        const nextWordKey = `word${wordIndex + 2}` as keyof typeof showCallout;
        setShowCallout(prev => ({ ...prev, [nextWordKey]: true }));

        // Send narration for next word
        const nextMessageIndex = (wordIndex + 1) * 2 + 1; // 3, 5 for second and third word
        sendAdminMessage(narration[`Screen1Step2Message${nextMessageIndex}`].role, narration[`Screen1Step2Message${nextMessageIndex}`].content, () => {
          sendAdminMessage(narration[`Screen1Step2Message${nextMessageIndex + 1}`].role, narration[`Screen1Step2Message${nextMessageIndex + 1}`].content);
        });
      } else {
        // All words completed, move to end
        setEnd(true);
        setTimeout(() => {
          goToStep('first', setGameStateRef, 2);
        }, 3000);
      }
    }, 1000);
  };

  // Custom animation styles with three center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(80%)'; // Move to right end
    } else if (start) {
      // Three center positions c1, c2, c3 based on current word
      const centerPositions = ['translateX(-25%)', 'translateX(-2%)', 'translateX(20%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      <Background />

      {/* Light */}
      <img src={light ? images.green_light : images.light} alt="green_light" className="absolute z-30 bottom-[35vh] left-0 h-[56vh] w-[18vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[41vh] left-[4.5vw] h-[6vh] w-[4vw]" />
      <img src={images.green_mountain1} alt="green_mountain1" className="absolute z-30 bottom-[40.5vh] left-[7vw] h-[10vh] w-[6vw]" />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 z-30 flex flex-row justify-center items-center -space-x-[0.5vw]"
        style={getTrainStyles()}>

        {/* Third Coach - Actor */}
        <Coach
          word={words[3]}
          iconSrc={images.actor}
          iconAlt="actor"
          showCallout={showCallout.word3}
          moveIcon={moveIcon.word3}
          onWordClick={() => handleWordClick(2)}
        />


        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        {/* Second Coach - Aligator */}
        <Coach
          word={words[2]}
          iconSrc={images.alligator}
          iconAlt="alligator"
          showCallout={showCallout.word2}
          moveIcon={moveIcon.word2}
          onWordClick={() => handleWordClick(1)}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />


        {/* First Coach - Astronaut */}
        <Coach
          word={words[1]}
          iconSrc={images.astronaut}
          iconAlt="astronaut"
          showCallout={showCallout.word1}
          moveIcon={moveIcon.word1}
          onWordClick={() => handleWordClick(0)}
        />


        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[22vh] z-40" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[1vh]" />
      </div>

      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px white) drop-shadow(0 0 20px white);
          animation: appleBlink 1.5s ease-in-out infinite;
        }

        @keyframes appleBlink {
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
          20% {
            position: absolute;
            transform: translate(1vw, -10vh) scale(0.8);
            rotate: 10deg;
            opacity: 0.9;
          }
          40% {
            position: absolute;
            transform: translate(2vw, -20vh) scale(0.6);
            rotate: 20deg;
            opacity: 0.8;
          }
          60% {
            position: absolute;
            transform: translate(3vw, -30vh) scale(0.4);
            rotate: 30deg;
            opacity: 0.7;
          }
          80% { 
            position: absolute;
            transform: translate(4vw, -40vh) scale(0.2);
            rotate: 40deg;
            opacity: 0.6;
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