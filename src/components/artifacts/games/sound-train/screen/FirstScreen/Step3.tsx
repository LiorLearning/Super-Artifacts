import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen, goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { Coach2 } from '../../components/Coach';
import { sounds } from '../../utils/sound';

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
  const [highlighSkip, setHighlighSkip] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setStart(true);

      setTimeout(() => {

        sounds.book();

        setTimeout(() => {
          sendAdminMessage(narration.Screen1Step3Message1.role, narration.Screen1Step3Message1.content, () => {
            setTimeout(() => {
              sendAdminMessage(narration.Screen1Step3Message2.role, narration.Screen1Step3Message2.content, () => {
                setHighlighSkip(true);
              });
            }, 2000);
          });
        }, 5000);

      }, 3000)
    }
  }, []);

  const handleWordClick = (wordIndex: number) => {
    // Only show red light, no animation, no word change since word doesn't start with target letter
  };

  const handleSkipClick = (wordIndex: number) => {

    setHighlighSkip(false);
    
    setTimeout(() => {
      
      setCurrentWord(wordIndex + 1);
      
      if (wordIndex < 1) {
        
        sounds.sun();

        setTimeout(() => {
          sendAdminMessage(narration.Screen1Step3Message3.role, narration.Screen1Step3Message3.content, () => {
            setTimeout(() => {
              sendAdminMessage(narration.Screen1Step3Message4.role, narration.Screen1Step3Message4.content, () => {
                setHighlighSkip(true);
              }); 
            }, 2000);
          });
        }, 5000);

      } else {
        // All words completed, move to end
        setEnd(true);
        
        sounds.nextstep();
        setShowSuccess(true);
        setTimeout(() => {
          setShowNext(true);
        }, 3000);
      }
    }, 3000);
  };

  // Custom animation styles with two center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(120%)'; // Move to right end
    } else if (start) {
      // Two center positions for book and sun
      const centerPositions = ['translateX(16.5%)', 'translateX(44%)'];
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

      {showNext && <NextButton onClick={() => {
        sounds.nextstep();
        goToScreen('second', setGameStateRef);
      }} />}

      {!end && <img src={images.skip} alt="skip" 
        className="absolute z-30 bottom-[4vh] rounded-lg shadow-[0vh_0.5vh_0_0_#e4a150] translate-x-[40.5vw] h-[6vh] w-[9vw] transition duration-300 hover:cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#e4a150]" 
        onClick={() => handleSkipClick(currentWord)}
        style={{
          animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
        }}/>}

      <Background />

      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Second Coach - Sun */}
        <Coach2
          word={words[4]}
          iconSrc={images.sun}
          iconAlt="sun"
          onWordClick={() => handleWordClick(1)}
          currentWord={currentWord === 1}
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20.7vh] z-10" />

        {/* First Coach - Book */}
        <Coach2
          word={words[3]}
          iconSrc={images.book}
          iconAlt="book"
          onWordClick={() => handleWordClick(0)}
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