import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { useTimingManager } from '../../utils/timing';
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen3Step0Props extends BaseProps {

}

export default function Screen3Step0({ sendAdminMessage, updateZoomParams }: Screen3Step0Props) {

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

  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [highlightImage, setHighlightImage] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
  });
  
  const [start, setStart] = useState(false);
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  
  // Refs for keyboard navigation
  const astronautRef = useRef<HTMLButtonElement>(null);
  const alligatorRef = useRef<HTMLButtonElement>(null);
  const appleRef = useRef<HTMLButtonElement>(null);
  const actorRef = useRef<HTMLButtonElement>(null);

  // Destructure timing settings so React can detect changes
  const { isPaused, speed } = gameStateRef.current.timingSettings;
  const timingSettings = { isPaused, speed };
  
  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(timingSettings);
  const timeoutRefs = useRef<string[]>([]);

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('ThirdScreen/Step0 - Timing settings changed:', timingSettings);
    console.log('ThirdScreen/Step0 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  // Set custom zoom parameters for ThirdScreen Step0
  useEffect(() => {
    if (updateZoomParams) {
      // Custom zoom focus for ThirdScreen Step0 - focus on the central icon grid
      updateZoomParams(0, 0); // translateX: 0% (centered), translateY: -10% (slightly up to center on icons)
      console.log('🎯 ThirdScreen Step0 - Set custom zoom parameters: translateX: 0%, translateY: -10%');
    }
  }, [updateZoomParams]);

  useEffect(() => {
    console.log('ThirdScreen/Step0 COMPONENT MOUNTED');
    
    // ALWAYS reset the ref to false when component mounts - this fixes the remounting issue
    hasGameStartedRef.current = false;
    
    console.log('ThirdScreen/Step0 - Initializing (reset ref to false)');
    hasGameStartedRef.current = true;
    
    console.log('ThirdScreen/Step0 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('ThirdScreen/Step0 - About to create timing manager timeout');


    setShowCaption(true);
    setMessage("Gret job Conductor! Let's see all the words we found that start with /æ/.")
    sounds.Step6();

    setTimeout(() => {
      setShowCaption(false);
      setMessage(null);
    }, 5000)

    const timeout1 = timingManager.setTimeout(() => {
      console.log('ThirdScreen/Step0 - Setting start to true');
      setStart(true);
    }, 7000, 'third-screen-start');
    
    console.log('ThirdScreen/Step0 - Created timing manager timeout with ID:', timeout1);
    timeoutRefs.current.push(timeout1);
  }, []);

  // Cleanup function that only runs on unmount
  useEffect(() => {
    return () => {
      console.log('ThirdScreen/Step0 COMPONENT UNMOUNTING - cleanup running');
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
      console.log('ThirdScreen/Step0 - Starting sequential word display');
      
      // Show words sequentially using timing manager
      const timeout1 = timingManager.setTimeout(() => {
        console.log('ThirdScreen/Step0 - Showing word 1');
        showNextWord(0);
      }, 0, 'third-screen-word-1');
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('ThirdScreen/Step0 - Showing word 2');
        showNextWord(1);
      }, 3000, 'third-screen-word-2');
      
      const timeout3 = timingManager.setTimeout(() => {
        console.log('ThirdScreen/Step0 - Showing word 3');
        showNextWord(2);
      }, 6000, 'third-screen-word-3');
      
      const timeout4 = timingManager.setTimeout(() => {
        console.log('ThirdScreen/Step0 - Showing word 4');
        showNextWord(3);
        
        // After showing the last word, set completion
        const timeout5 = timingManager.setTimeout(() => {
          console.log('ThirdScreen/Step0 - Setting success and completion');
          setSuccess(true);
          sounds.nextstep();
          
          const timeout6 = timingManager.setTimeout(() => {
            console.log('ThirdScreen/Step0 - Setting showComplete to true');
            setShowComplete(true);
            
            const timeout7 = timingManager.setTimeout(() => {
              console.log('ThirdScreen/Step0 - Setting showComplete to false');
              setShowComplete(false);
            }, 10000, 'third-screen-hide-complete');
            
            timeoutRefs.current.push(timeout7);
          }, 3000, 'third-screen-show-complete');
          
          timeoutRefs.current.push(timeout6);
        }, 2000, 'third-screen-success');
        
        timeoutRefs.current.push(timeout5);
      }, 9000, 'third-screen-word-4');
      
      timeoutRefs.current.push(timeout1, timeout2, timeout3, timeout4);
    }
  }, [start]);

  const showNextWord = (wordIndex: number) => {
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const wordNames = ['astronaut', 'alligator', 'apple', 'actor'];
    const narrationKeys = ['Screen3Step0Message1', 'Screen3Step0Message2', 'Screen3Step0Message3', 'Screen3Step0Message4'];
    
    if (wordIndex >= wordKeys.length) return;
    
    const wordKey = wordKeys[wordIndex] as keyof typeof showImage;
    const wordName = wordNames[wordIndex];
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
      setIsNarrationPlaying(true);
      
      // Use the narration system to get the proper message
      const narrationMessage = narration[narrationKey];
      if (narrationMessage) {
        setShowCaption(true);
        setMessage(narrationMessage.content);
        sendAdminMessage(narrationMessage.role, narrationMessage.content, () => {
          setIsNarrationPlaying(false);
        });
        setTimeout(() => {
          setShowCaption(false);
          setMessage(null);
        }, 1500)
      } else {
        // Fallback to word name if narration not found
        sendAdminMessage('agent', wordName, () => {
          setIsNarrationPlaying(false);
        });
      }
      
      // Remove highlight after exactly 1 second
      const timeout2 = timingManager.setTimeout(() => {
        setHighlightImage(prev => ({
          ...prev,
          [wordKey]: false
        }));
      }, 1000, `third-screen-unhighlight-${wordIndex}`);
      
      timeoutRefs.current.push(timeout2);
    }, 500, `third-screen-highlight-${wordIndex}`); // Small delay before highlighting
    
    timeoutRefs.current.push(timeout1);
  };

  const handleIconClick = (wordIndex: number) => {
    const wordNames = ['astronaut', 'alligator', 'apple', 'actor'];
    const narrationKeys = ['Screen3Step0Message1', 'Screen3Step0Message2', 'Screen3Step0Message3', 'Screen3Step0Message4'];
    
    const wordName = wordNames[wordIndex];
    const narrationKey = narrationKeys[wordIndex];
    
    sounds.click();
    
    // Highlight the clicked word
    const wordKeys = ['word1', 'word2', 'word3', 'word4'];
    const wordKey = wordKeys[wordIndex] as keyof typeof highlightImage;
    
    setHighlightImage(prev => ({
      ...prev,
      [wordKey]: true
    }));
    
    // Play narration
    const narrationMessage = narration[narrationKey];
    if (narrationMessage) {
      
      setShowCaption(true);
      setMessage(narrationMessage.content);
      sendAdminMessage(narrationMessage.role, narrationMessage.content);
      setTimeout(() => {
        setShowCaption(false);
        setMessage(null);
      }, 1500)    } else {
      sendAdminMessage('agent', wordName);
    }
    
    // Remove highlight after 1 second
    setTimeout(() => {
      setHighlightImage(prev => ({
        ...prev,
        [wordKey]: false
      }));
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, wordIndex: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleIconClick(wordIndex);
    }
  };

  return (
    <div className="mx-auto overflow-hidden relative h-full select-none">


      {showComplete && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-3vh]">

        <img src={images.master} alt="master" className="h-[25vh] w-auto " />

        <div className="text-[#d9c189] text-[4vh] font-balsamiq pt-[10vh]">Great job, you've completed the game!</div>
      </div>}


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

      {(showCaption && captionsEnabled) && <CaptionDisplay message={message} />}
      <img src={images.block} alt="Display platform for completed word review" className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-auto h-[60vh]" />


      <div className="absolute top-1/2 left-1/2 z-20 flex flex-col items-center justify-center"
        style={{ transform: 'translate(-50%, -50%)', width: '25vw', height: '50vh' }}>
        <div className="grid grid-cols-2 grid-rows-2 gap-[1.8vw] w-full h-full mt-[0.5vh]">
            <button
              ref={astronautRef}
              onClick={() => handleIconClick(0)}
              onKeyDown={(e) => handleKeyDown(e, 0)}
              className="focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse hover:cursor-pointer disabled:cursor-default transition-transform duration-150 active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
              aria-label="Astronaut icon, starts with A"
              tabIndex={showImage.word1 ? 8 : -1}
              disabled={!showImage.word1}
              style={{ 
                opacity: showImage.word1 ? 1 : 0,
                animation: highlightImage.word1 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            >
              <img 
                src={images.astronaut} 
                alt="" 
                className="w-[15vw] h-[20vh] transition-opacity duration-500 pointer-events-none" 
                style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                role="presentation"
              />
            </button>
            <button
              ref={alligatorRef}
              onClick={() => handleIconClick(1)}
              onKeyDown={(e) => handleKeyDown(e, 1)}
              className="focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse hover:cursor-pointer disabled:cursor-default transition-transform duration-150 active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
              aria-label="Alligator icon, starts with A"
              tabIndex={showImage.word2 ? 9 : -1}
              disabled={!showImage.word2}
              style={{ 
                opacity: showImage.word2 ? 1 : 0,
                animation: highlightImage.word2 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            >
              <img 
                src={images.alligator} 
                alt="" 
                className="w-[15vw] h-[24vh] transition-opacity duration-500 pointer-events-none" 
                style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                role="presentation"
              />
            </button>
            <button
              ref={appleRef}
              onClick={() => handleIconClick(2)}
              onKeyDown={(e) => handleKeyDown(e, 2)}
              className="focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse hover:cursor-pointer disabled:cursor-default transition-transform duration-150 active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
              aria-label="Apple icon, starts with A"
              tabIndex={showImage.word3 ? 10 : -1}
              disabled={!showImage.word3}
              style={{ 
                opacity: showImage.word3 ? 1 : 0,
                animation: highlightImage.word3 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            >
              <img 
                src={images.apple} 
                alt="" 
                className="w-[15vw] h-[24vh] transition-opacity duration-500 pointer-events-none" 
                style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                role="presentation"
              />
            </button>
            <button
              ref={actorRef}
              onClick={() => handleIconClick(3)}
              onKeyDown={(e) => handleKeyDown(e, 3)}
              className="focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 bg-transparent border-none p-0 focus-visible:animate-pulse hover:cursor-pointer disabled:cursor-default transition-transform duration-150 active:scale-90 active:translate-x-1 active:translate-y-1 disabled:active:scale-100 disabled:active:translate-x-0 disabled:active:translate-y-0"
              aria-label="Actor icon, starts with A"
              tabIndex={showImage.word4 ? 11 : -1}
              disabled={!showImage.word4}
              style={{ 
                opacity: showImage.word4 ? 1 : 0,
                animation: highlightImage.word4 ? 'highlight 1s ease-in-out infinite' : 'none'
              }}
            >
              <img 
                src={images.actor2} 
                alt="" 
                className="w-[15vw] h-[18vh] transition-opacity duration-500 pointer-events-none" 
                style={{ filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))' }}
                role="presentation"
              />
            </button>
        </div>
      </div>

      {success && <SuccessAnimation />}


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