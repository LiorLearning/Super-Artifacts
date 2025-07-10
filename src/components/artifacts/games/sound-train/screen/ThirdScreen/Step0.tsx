import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';

interface Screen3Step0Props extends BaseProps {

}

export default function Screen3Step0({ sendAdminMessage }: Screen3Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const words = gameStateRef.current.state4.words;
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
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);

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
    // Show first word automatically when start becomes true
    if (start && currentWordIndex === 0) {
      showNextWord(0);
      setCurrentWordIndex(1);
    }
  }, [start]);

  const showNextWord = (wordIndex: number) => {
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const narrationKeys = ['Screen3Step0Message1', 'Screen3Step0Message2', 'Screen3Step0Message3', 'Screen3Step0Message4'];
    
    if (wordIndex >= wordKeys.length) return;
    
    const wordKey = wordKeys[wordIndex] as keyof typeof showImage;
    const narrationKey = narrationKeys[wordIndex];
    
    // Show the word (opacity 0 to 100)
    setShowImage(prev => ({
      ...prev,
      [wordKey]: true
    }));
    
    setTimeout(() => {
      // Highlight the word
      setHighlightImage(prev => ({
        ...prev,
        [wordKey]: true
      }));
      
      // Play narration
      setIsNarrationPlaying(true);
      sendAdminMessage(narration[narrationKey].role, narration[narrationKey].content, () => {
        // After narration, remove highlight and allow next click
        setHighlightImage(prev => ({
          ...prev,
          [wordKey]: false
        }));
        setIsNarrationPlaying(false);
      });
    }, 500); // Small delay before highlighting
  };

  const handleScreenClick = () => {
    if (!start || isNarrationPlaying) return;
    
    if (currentWordIndex < 4) {
      showNextWord(currentWordIndex);
      setCurrentWordIndex(currentWordIndex + 1);
    }
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none cursor-pointer" onClick={handleScreenClick}>

      {/* <img src={images.wood_background} alt="wood_background" className="absolute top-0 left-0 w-full h-full" /> */}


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
            <img 
              src={images.astronaut} 
              alt="astronaut" 
              className="w-[12vw] h-[22vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word1 ? 1 : 0,
                animation: highlightImage.word1 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            />
            <img 
              src={images.alligator} 
              alt="alligator" 
              className="w-[12vw] h-[22vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word2 ? 1 : 0,
                animation: highlightImage.word2 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            />
            <img 
              src={images.apple} 
              alt="apple" 
              className="w-[12vw] h-[22vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word3 ? 1 : 0,
                animation: highlightImage.word3 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            />
            <img 
              src={images.actor} 
              alt="actor" 
              className="w-[12vw] h-[22vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word4 ? 1 : 0,
                animation: highlightImage.word4 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            />
        </div>
      </div>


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