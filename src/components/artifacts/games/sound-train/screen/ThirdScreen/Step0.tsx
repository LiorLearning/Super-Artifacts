import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';

interface Screen3Step0Props extends BaseProps {

}

export default function Screen3Step0({ sendAdminMessage }: Screen3Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state3.words;
  const [success, setSuccess] = useState(false);
  const [showImage, setShowImage] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
  });

  const [highlightImage, setHighlightImage] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
  });
  
  const [start, setStart] = useState(false);
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);
  const [clickableWords, setClickableWords] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
  });

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      sounds.Step6();

      setTimeout(() => {
        setStart(true);
      }, 7000)
    }
  }, []);

  useEffect(() => {
    // Auto-show words with 3-second gaps
    if (start) {
      const showWordsSequentially = () => {
        for (let i = 0; i < 4; i++) {
          setTimeout(() => {
            showNextWord(i);
            
            // After showing the last word, set completion done
            if (i === 3) {
              setTimeout(() => {
                setSuccess(true);
                sounds.nextstep();
              }, 2000); // Wait 2 seconds after last word before completion
            }
          }, i * 3000); // 3-second gap between words
        }
      };
      
      showWordsSequentially();
    }
  }, [start]);

  const showNextWord = (wordIndex: number) => {
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const wordNames = ['astronaut', 'alligator', 'apple', 'actor'];
    
    if (wordIndex >= wordKeys.length) return;
    
    const wordKey = wordKeys[wordIndex] as keyof typeof showImage;
    const wordName = wordNames[wordIndex];
    
    // Show the word (opacity 0 to 100)
    setShowImage(prev => ({
      ...prev,
      [wordKey]: true
    }));
    
    setTimeout(() => {
      // Highlight the word and play narration at the same time
      setHighlightImage(prev => ({
        ...prev,
        [wordKey]: true
      }));
      
      // Play narration using sendAdminMessage
      setIsNarrationPlaying(true);
      sendAdminMessage('agent', wordName, () => {
        setIsNarrationPlaying(false);
        // Make the word clickable after audio finishes
        setClickableWords(prev => ({
          ...prev,
          [wordKey]: true
        }));
      });
      
      // Remove highlight after exactly 1 second
      setTimeout(() => {
        setHighlightImage(prev => ({
          ...prev,
          [wordKey]: false
        }));
      }, 1000);
    }, 500); // Small delay before highlighting
  };

  const handleWordClick = (wordIndex: number) => {
    const wordNames = ['astronaut', 'alligator', 'apple', 'actor'];
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const wordKey = wordKeys[wordIndex] as keyof typeof clickableWords;
    
    if (!clickableWords[wordKey]) return;
    
    sounds.click();
    
    // Highlight the word during audio
    setHighlightImage(prev => ({
      ...prev,
      [wordKey]: true
    }));
    
    // Play narration
    setIsNarrationPlaying(true);
    sendAdminMessage('agent', wordNames[wordIndex], () => {
      setIsNarrationPlaying(false);
      // Remove highlight after audio
      setHighlightImage(prev => ({
        ...prev,
        [wordKey]: false
      }));
    });
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      <img src={images.cloud} alt="cloud" className="absolute top-[10vh]  left-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[25vh]  left-[15%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[25vh]  right-[20%] z-10 h-[10vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[5vh]  right-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="cloud" className="absolute top-[2vh]  right-[22%] z-10 h-[15vh]" />


      <div className="absolute top-0 left-0 w-full h-full">
        <img src={images.blue_background} alt="blue_background" className="w-full h-[80%]" />
        <img src={images.green_background} alt="green_background" className="w-full h-[20%]" />
        <div className="w-full h-[20%] flex items-center justify-center translate-y-[-30vh]">
          <img src={images.fence} alt="fence" className="w-[25%] h-auto" />
          <img src={images.platform} alt="platform" className="w-[50%] h-auto translate-y-[5vh]" />
          <img src={images.fence} alt="fence" className="w-[25%] h-auto" />
        </div>
      </div>

      <img src={images.block} alt="block" className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-auto h-[60vh]" />


      <div className="absolute top-1/2 left-1/2 z-20 flex flex-col items-center justify-center"
        style={{ transform: 'translate(-50%, -50%)', width: '25vw', height: '50vh' }}>
        <div className="grid grid-cols-2 grid-rows-2 gap-[1.8vw] w-full h-full mt-[0.5vh]">
            <button
              type="button"
              aria-label="astronaut - click to hear word"
              className="w-[12vw] h-[22vh] transition-opacity duration-500 focus:outline-none focus-visible:ring-pink-100 focus-visible:ring-[0.7vh] focus:rounded-[1vh] hover:cursor-pointer"
              onClick={() => handleWordClick(0)}
              style={{ 
                opacity: showImage.word1 ? 1 : 0,
                animation: highlightImage.word1 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
              tabIndex={clickableWords.word1 ? 0 : -1}
            >
              <img 
                src={images.astronaut} 
                alt="astronaut" 
                className="w-full h-full"
                draggable={false}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              aria-label="alligator - click to hear word"
              className="w-[12vw] h-[22vh] transition-opacity duration-500 focus:outline-none focus-visible:ring-pink-100 focus-visible:ring-[0.7vh] focus:rounded-[1vh] hover:cursor-pointer"
              onClick={() => handleWordClick(1)}
              style={{ 
                opacity: showImage.word2 ? 1 : 0,
                animation: highlightImage.word2 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
              tabIndex={clickableWords.word2 ? 0 : -1}
            >
              <img 
                src={images.alligator} 
                alt="alligator" 
                className="w-full h-full"
                draggable={false}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              aria-label="apple - click to hear word"
              className="w-[12vw] h-[22vh] transition-opacity duration-500 focus:outline-none focus-visible:ring-pink-100 focus-visible:ring-[0.7vh] focus:rounded-[1vh] hover:cursor-pointer"
              onClick={() => handleWordClick(2)}
              style={{ 
                opacity: showImage.word3 ? 1 : 0,
                animation: highlightImage.word3 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
              tabIndex={clickableWords.word3 ? 0 : -1}
            >
              <img 
                src={images.apple} 
                alt="apple" 
                className="w-full h-full"
                draggable={false}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              aria-label="actor - click to hear word"
              className="w-[12vw] h-[22vh] transition-opacity duration-500 focus:outline-none focus-visible:ring-pink-100 focus-visible:ring-[0.7vh] focus:rounded-[1vh] hover:cursor-pointer"
              onClick={() => handleWordClick(3)}
              style={{ 
                opacity: showImage.word4 ? 1 : 0,
                animation: highlightImage.word4 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
              tabIndex={clickableWords.word4 ? 0 : -1}
            >
              <img 
                src={images.actor} 
                alt="actor" 
                className="w-full h-full"
                draggable={false}
                aria-hidden="true"
              />
            </button>
        </div>
      </div>

      {success && <SuccessAnimation />}


      <style jsx>{`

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

      `}</style>
 
    </div>
  );
}