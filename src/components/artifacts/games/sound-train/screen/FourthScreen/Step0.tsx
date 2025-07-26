import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { useTimingManager } from '../../utils/timing';


interface Screen4Step0Props extends BaseProps {

}

export default function Screen4Step0({ sendAdminMessage }: Screen4Step0Props) {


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

  // Destructure timing settings so React can detect changes
  const { isPaused, speed } = gameStateRef.current.timingSettings;
  const timingSettings = { isPaused, speed };
  
  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(timingSettings);
  const timeoutRefs = useRef<string[]>([]);

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('FourthScreen/Step0 - Timing settings changed:', timingSettings);
    console.log('FourthScreen/Step0 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  useEffect(() => {
    console.log('FourthScreen/Step0 COMPONENT MOUNTED');
    
    // ALWAYS reset the ref to false when component mounts - this fixes the remounting issue
    hasGameStartedRef.current = false;
    
    console.log('FourthScreen/Step0 - Initializing (reset ref to false)');
    hasGameStartedRef.current = true;
    
    console.log('FourthScreen/Step0 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('FourthScreen/Step0 - About to create timing manager timeout');
    sendAdminMessage(narration.Screen4Step0Message1.role, narration.Screen4Step0Message1.content);

    const timeout1 = timingManager.setTimeout(() => {
      console.log('FourthScreen/Step0 - Setting start to true');
      setStart(true);
    }, 5000, 'fourth-screen-start'); // Wait 5 seconds for the initial message to complete, then start word sequence
    
    console.log('FourthScreen/Step0 - Created timing manager timeout with ID:', timeout1);
    timeoutRefs.current.push(timeout1);
  }, []);

  // Cleanup function that only runs on unmount
  useEffect(() => {
    return () => {
      console.log('FourthScreen/Step0 COMPONENT UNMOUNTING - cleanup running');
      // Clean up timing manager timeouts
      timeoutRefs.current.forEach(timeoutId => {
        timingManager.clearTimeout(timeoutId);
      });
      timeoutRefs.current = [];
    };
  }, []);

  useEffect(() => {
    // Auto-show words with 3-second gaps
    if (start) {
      console.log('FourthScreen/Step0 - Starting sequential word display');
      
      // Show words sequentially using timing manager
      const timeout1 = timingManager.setTimeout(() => {
        console.log('FourthScreen/Step0 - Showing word 1');
        showNextWord(0);
      }, 0, 'fourth-screen-word-1');
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('FourthScreen/Step0 - Showing word 2');
        showNextWord(1);
      }, 3000, 'fourth-screen-word-2');
      
      const timeout3 = timingManager.setTimeout(() => {
        console.log('FourthScreen/Step0 - Showing word 3');
        showNextWord(2);
      }, 6000, 'fourth-screen-word-3');
      
      const timeout4 = timingManager.setTimeout(() => {
        console.log('FourthScreen/Step0 - Showing word 4');
        showNextWord(3);
      }, 9000, 'fourth-screen-word-4');
      
      timeoutRefs.current.push(timeout1, timeout2, timeout3, timeout4);
    }
  }, [start]);

  const showNextWord = (wordIndex: number) => {
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const narrationKeys = ['Screen4Step0Message2', 'Screen4Step0Message3', 'Screen4Step0Message4', 'Screen4Step0Message5'];
    
    if (wordIndex >= wordKeys.length) return;
    
    const wordKey = wordKeys[wordIndex] as keyof typeof showImage;
    const narrationKey = narrationKeys[wordIndex];
    
    // Show the word (opacity 0 to 100)
    setShowImage(prev => ({
      ...prev,
      [wordKey]: true
    }));
    
    const timeout1 = timingManager.setTimeout(() => {
      // Highlight the word and play narration at the same time
      setHighlightImage(prev => ({
        ...prev,
        [wordKey]: true
      }));
      
      // Play narration using proper narration key
      const narrationMessage = narration[narrationKey];
      if (narrationMessage) {
        sendAdminMessage(narrationMessage.role, narrationMessage.content);
      }
      
      // Remove highlight after exactly 1 second
      const timeout2 = timingManager.setTimeout(() => {
        setHighlightImage(prev => ({
          ...prev,
          [wordKey]: false
        }));
      }, 1000, `fourth-screen-unhighlight-${wordIndex}`);
      
      timeoutRefs.current.push(timeout2);
    }, 500, `fourth-screen-highlight-${wordIndex}`); // Small delay before highlighting
    
    timeoutRefs.current.push(timeout1);
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">

      {/* <img src={images.wood_background} alt="wood_background" className="absolute top-0 left-0 w-full h-full" /> */}


      <img src={images.cloud} alt="" className="absolute top-[10vh]  left-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="" className="absolute top-[25vh]  left-[15%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="" className="absolute top-[25vh]  right-[20%] z-10 h-[10vh]" />
      <img src={images.cloud} alt="" className="absolute top-[5vh]  right-[5%] z-10 h-[20vh]" />
      <img src={images.cloud} alt="" className="absolute top-[2vh]  right-[22%] z-10 h-[15vh]" />


      <div className="absolute top-0 left-0 w-full h-full">
        <img src={images.blue_background} alt="" className="w-full h-[80%]" />
        <img src={images.green_background} alt="" className="w-full h-[20%]" />
        <div className="w-full h-[20%] flex items-center justify-center translate-y-[-30vh]">
          <img src={images.fence} alt="" className="w-[25%] h-auto" />
          <img src={images.platform} alt="" className="w-[50%] h-auto translate-y-[5vh]" />
          <img src={images.fence} alt="" className="w-[25%] h-auto" />
        </div>
      </div>

      <img src={images.block} alt="Final completion display platform" className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-auto h-[60vh]" />


      <div className="absolute top-1/2 left-1/2 z-20 flex flex-col items-center justify-center"
        style={{ transform: 'translate(-50%, -50%)', width: '25vw', height: '50vh' }}>
        <div className="grid grid-cols-2 grid-rows-2 gap-[1.8vw] w-full h-full mt-[0.5vh]">
            <img 
              src={images.astronaut} 
              alt="Astronaut - word that starts with A sound, mastered in Sound Train game" 
              className="w-[15vw] h-[26vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word1 ? 1 : 0,
                animation: highlightImage.word1 ? 'highlight 1s ease-in-out infinite' : 'none',
                filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
              }}
            />
            <img 
              src={images.alligator} 
              alt="Alligator - word that starts with A sound, mastered in Sound Train game" 
              className="w-[15vw] h-[26vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word2 ? 1 : 0,
                animation: highlightImage.word2 ? 'highlight 1s ease-in-out infinite' : 'none',
                filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
              }}
            />
            <img 
              src={images.apple} 
              alt="Apple - word that starts with A sound, mastered in Sound Train game" 
              className="w-[15vw] h-[26vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word3 ? 1 : 0,
                animation: highlightImage.word3 ? 'highlight 1s ease-in-out infinite' : 'none',
                filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
              }}
            />
            <img 
              src={images.actor2} 
              alt="Actor - word that starts with A sound, mastered in Sound Train game" 
              className="w-[15vw] h-[26vh] transition-opacity duration-500" 
              style={{ 
                opacity: showImage.word4 ? 1 : 0,
                animation: highlightImage.word4 ? 'highlight 1s ease-in-out infinite' : 'none',
                filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
              }}
            />
        </div>
      </div>


      <style jsx>{`

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 5px yellow) drop-shadow(0 0 7px yellow);
          }
          50% {
            filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 15px yellow) drop-shadow(0 0 20px yellow);
          }
          100% {
            filter: drop-shadow(0 0 5px yellow) drop-shadow(0 0 7px yellow);
          }
        }

      `}</style>
 
    </div>
  );
}