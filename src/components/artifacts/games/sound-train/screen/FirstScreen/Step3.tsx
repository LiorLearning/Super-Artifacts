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
  const [iconClicked, setIconClicked] = useState(true);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setStart(true);
      sounds.trainwhistle();
      sounds.Step3();

      setTimeout(() => {

        sounds.book();

        setTimeout(() => {
          setHighlighSkip(true);
          setIconClicked(false);
        }, 7000);

      }, 8000)
    }
  }, []);

  const handleWordClick = (wordIndex: number) => {
    // Only show red light, no animation, no word change since word doesn't start with target letter
  };

  const handleSkipClick = (wordIndex: number) => {
    setIconClicked(true);
    sounds.click();
    setHighlighSkip(false);

    setTimeout(() => {

      setCurrentWord(wordIndex + 1);
      sounds.trainwhistle();

      if (wordIndex < 1) {

        sounds.sun();

        setTimeout(() => {
          setHighlighSkip(true);
          setIconClicked(false);
        }, 7000);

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
      const centerPositions = ['translateX(19%)', 'translateX(46.5%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };


  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">


      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img src={images.master} alt="master" className="h-[25vh] w-auto " />
        <img src={images.startlevel2} alt="next" className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#226081] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#226081]"
          onClick={() => {
            sounds.click();
            goToScreen('second', setGameStateRef)
          }}
        />

          <div className="text-[#d9c189] text-[4vh] font-balsamiq pt-[10vh]">Level 1 Completed !</div>
      </div>}

      {!end && <img src={images.skip} alt="skip"
        className="absolute z-20 bottom-[4vh] rounded-lg shadow-[0vh_0.5vh_0_0_#e4a150] translate-x-[41.5vw] h-[6vh] w-[8vw] transition duration-300 hover:cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#e4a150]"
        onClick={() => iconClicked ? undefined : handleSkipClick(currentWord)}
        style={{
          animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
        }} />}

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

      {showSuccess && <SuccessAnimation />}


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