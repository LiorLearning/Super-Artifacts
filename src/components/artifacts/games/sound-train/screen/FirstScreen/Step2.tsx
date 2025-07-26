import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import Background from '../../components/background';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import { Coach2 } from '../../components/Coach';
import { sounds } from '../../utils/sound';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { useTimingManager } from '../../utils/timing';
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen1Step2Props extends BaseProps {

}

export default function Screen1Step2({ sendAdminMessage }: Screen1Step2Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const successAnnouncementRef = useRef<HTMLDivElement>(null);
  const transitionAnnouncementRef = useRef<HTMLDivElement>(null);
  const completionAnnouncementRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const word2Ref = useRef<HTMLButtonElement>(null);
  const word3Ref = useRef<HTMLButtonElement>(null);
  const words = gameStateRef.current.state1.words;
  const [start, setStart] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [end, setEnd] = useState(false);
  const [currentWord, setCurrentWord] = useState(0); // 0, 1, 2 for words[1], words[2], words[3]
  const [success, setSuccess] = useState(false);
  const [highlightIcon, setHighlightIcon] = useState({
    word1: false,
    word2: false,
    word3: false,
  });
  const [iconDone, setIconDone] = useState({
    word1: false,
    word2: false,
    word3: false,
  });
  const [iconAnimation, setIconAnimation] = useState({
    word1: false,
    word2: false,
    word3: false,
  });
  const [highlightStation, setHighlightStation] = useState(false);
  const [iconClicked, setIconClicked] = useState(true);

  // Destructure timing settings so React can detect changes
  const { isPaused, speed } = gameStateRef.current.timingSettings;
  const timingSettings = { isPaused, speed };
  
  // Initialize timing manager with current timing settings
  const timingManager = useTimingManager(timingSettings);
  const timeoutRefs = useRef<string[]>([]);

  // Add useEffect to monitor timing settings changes
  useEffect(() => {
    console.log('Step2 - Timing settings changed:', timingSettings);
    console.log('Step2 - Has active callbacks:', timingManager.hasActiveCallbacks());
  }, [isPaused, speed]);

  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    console.log('Step2 COMPONENT MOUNTED');
    
    // ALWAYS reset the ref to false when component mounts - this fixes the remounting issue
    hasGameStartedRef.current = false;
    
    console.log('Step2 - Initializing (reset ref to false)');
    hasGameStartedRef.current = true;
    
    console.log('Step2 starting with timing settings:', timingSettings);
    console.log('Timing manager hasActiveCallbacks:', timingManager.hasActiveCallbacks());

    // Use timing manager for pause/play functionality
    console.log('Step2 - About to create timing manager timeout');
    const timeout1 = timingManager.setTimeout(() => {
      console.log('Step2 - Setting start to true');
      setStart(true);

      setShowCaption(true);
      setMessage("Let's find more words that start with the /æ/ sound.")
      sounds.trainwhistle();
      sounds.Step2();
      setTimeout(() => {
        setMessage(null);
        setShowCaption(false);
      }, 2500);
      
      const timeout2 = timingManager.setTimeout(() => {
        console.log('Step2 - Playing astronaut sound');

        setShowCaption(true);
        setMessage("Astronaut, it starts with the /æ/. Repeat after me, Astronaut.")
        sounds.astronaut();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 5000)
        
        const timeout3 = timingManager.setTimeout(() => {
          console.log('Step2 - Setting highlight icon word1 to true');
          setHighlightIcon(prev => ({ ...prev, word1: true }));
          setIconClicked(false);
        }, 7000, 'step2-highlight-word1');
        
        timeoutRefs.current.push(timeout3);
      }, 5000, 'step2-astronaut-sound');
      
      timeoutRefs.current.push(timeout2);
    }, 1000, 'step2-start');
    
    console.log('Step2 - Created timing manager timeout with ID:', timeout1);
    timeoutRefs.current.push(timeout1);
  }, []);

  // Cleanup function that only runs on unmount
  useEffect(() => {
    return () => {
      console.log('Step2 COMPONENT UNMOUNTING - cleanup running');
      // Clean up timing manager timeouts
      timeoutRefs.current.forEach(timeoutId => {
        timingManager.clearTimeout(timeoutId);
      });
      timeoutRefs.current = [];
    };
  }, []);

  const handleWordClick = (wordIndex: number) => {
    setIconClicked(true);
    const wordKey = `word${wordIndex + 1}` as keyof typeof iconAnimation;

    sounds.click();
    
    // Focus the hidden success announcement element for clean VoiceOver announcement
    setTimeout(() => {
      successAnnouncementRef.current?.focus();
    }, 100);

    // Set move animation for current word
    setIconAnimation(prev => ({ ...prev, [wordKey]: true }));
    setIconDone(prev => ({ ...prev, [wordKey]: true }));
    
    const timeout1 = timingManager.setTimeout(() => {
      setIconAnimation(prev => ({ ...prev, [wordKey]: false }));
      sounds.icondrop();
    }, 3000, `step2-icon-animation-${wordIndex}`);
    
    timeoutRefs.current.push(timeout1);

    const timeout2 = timingManager.setTimeout(() => {
      setHighlightStation(true);
      
      const timeout3 = timingManager.setTimeout(() => {
        setHighlightStation(false);
      }, 1000, `step2-highlight-station-off-${wordIndex}`);
      
      timeoutRefs.current.push(timeout3);
    }, 3000, `step2-highlight-station-${wordIndex}`);
    
    timeoutRefs.current.push(timeout2);

    // Turn off the clicked word's highlight after a brief delay instead of immediately
    setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));

    const timeout4 = timingManager.setTimeout(() => {
      setCurrentWord(wordIndex + 1);
      sounds.trainwhistle();

      if (wordIndex < 2) {
        // Move to next word
        const nextWordKey = `word${wordIndex + 2}` as keyof typeof highlightIcon;

        // Transition announcement before next word
        const timeout5 = timingManager.setTimeout(() => {
          // Focus transition element to explain what's happening
          setTimeout(() => {
            transitionAnnouncementRef.current?.focus();
          }, 100);
        }, 1500, `step2-transition-announcement-${wordIndex}`);
        
        timeoutRefs.current.push(timeout5);

        // Send narration for next word
        const timeout6 = timingManager.setTimeout(() => {
          const nextMessageIndex = wordIndex + 2; // 2 for second word, 3 for third word
          if (nextMessageIndex === 2) {

            setShowCaption(true)
            setMessage("Alligator, it starts with the /æ/. Repeat after me, Alligator.")
            sounds.alligator();
            setTimeout(() => {
              setMessage(null);
              setShowCaption(false);
            }, 5000)
          } else if (nextMessageIndex === 3) {
            setShowCaption(true)
            setMessage("Actor, it starts with the /æ/. Repeat after me, Actor.")
            sounds.actor();
            setTimeout(() => {
              setMessage(null);
              setShowCaption(false);
            }, 6000)
          }
          
          const timeout7 = timingManager.setTimeout(() => {
            setHighlightIcon(prev => ({ ...prev, [nextWordKey]: true }));
            setIconClicked(false);
            
            // Focus the next word for intuitive VoiceOver navigation
            setTimeout(() => {
              if (wordIndex === 0 && word2Ref.current) {
                word2Ref.current.focus();
              } else if (wordIndex === 1 && word3Ref.current) {
                word3Ref.current.focus();
              }
            }, 500); // Small delay to ensure the element is ready
          }, 4000, `step2-highlight-next-word-${wordIndex}`);
          
          timeoutRefs.current.push(timeout7);
        }, 3000, `step2-next-word-narration-${wordIndex}`);
        
        timeoutRefs.current.push(timeout6);
      } else {
        // All words completed, move to end
        setEnd(true);
        setSuccess(true);
        sounds.nextstep();
        
        // Announce completion
        setTimeout(() => {
          completionAnnouncementRef.current?.focus();
        }, 1000);
        
        const timeout7 = timingManager.setTimeout(() => {
          setShowNext(true);
          
          // Focus Next button when it becomes visible
          setTimeout(() => {
            nextButtonRef.current?.focus();
          }, 100);
        }, 3000, 'step2-show-next');
        
        timeoutRefs.current.push(timeout7);
      }
    }, 3000, `step2-word-transition-${wordIndex}`);
    
    timeoutRefs.current.push(timeout4);
  };

  // Custom animation styles with three center positions
  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(100%)'; // Move to right end
    } else if (start) {
      // Three center positions c1, c2, c3 based on current word
      const centerPositions = ['translateX(-6%)', 'translateX(15%)', 'translateX(36.5%)'];
      transform = centerPositions[currentWord];
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <>
      {/* Hidden success announcement element - outside main landmarks */}
      <div 
        ref={successAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="Word successfully dropped at the station, good job."
        role="status"
      ></div>

      {/* Hidden transition announcement element - outside main landmarks */}
      <div 
        ref={transitionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="Next word arriving in train, please wait..."
        role="status"
      ></div>

      {/* Hidden completion announcement element - outside main landmarks */}
      <div 
        ref={completionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="All words completed! Great job learning the A sound."
        role="status"
      ></div>

      <div className="mx-auto overflow-hidden relative h-full select-none">

      {showNext && <NextButton ref={nextButtonRef} onClick={() => {
        goToStep('first', setGameStateRef, 3);
        sounds.click();
      }} tabIndex={11} />}

      {(iconAnimation.word1 || iconAnimation.word2 || iconAnimation.word3) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={iconAnimation.word1 ? images.astronaut : iconAnimation.word2 ? images.alligator : images.actor2}
            alt="icon"
            style={{ 
              animation: 'moveicon 3s ease-in-out 1',
              filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.5))'
            }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[19vh] w-[11vw] z-40"

          />
        </div>
      )}

      <Background highlightStation={highlightStation} />

      {showCaption && captionsEnabled && <CaptionDisplay message={message} />}


      {/* Train */}
      <div
        className="absolute w-max bottom-0 flex flex-row justify-center items-center -space-x-[2vw]"
        style={getTrainStyles()}>

        {/* Third Coach - Actor */}
        <Coach2
          ref={word3Ref}
          word={words[3]}
          iconSrc={images.actor2}
          iconAlt="actor"
          onWordClick={() => handleWordClick(2)}
          highlightIcon={highlightIcon.word3}
          currentWord={currentWord === 2}
          iconDone={iconDone.word3}
          iconClicked={iconClicked}
          clickAnimation={highlightIcon.word3}
          tabIndex={10}
          ariaLabel="3rd coach is carrying an actor. Since Actor starts with an A, click to drop it at the station."
        />


        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />

        {/* Second Coach - Aligator */}
        <Coach2
          ref={word2Ref}
          word={words[2]}
          iconSrc={images.alligator}
          iconAlt="alligator"
          onWordClick={() => handleWordClick(1)}
          highlightIcon={highlightIcon.word2}
          currentWord={currentWord === 1}
          iconDone={iconDone.word2}
          iconClicked={iconClicked}
          clickAnimation={highlightIcon.word2}
          tabIndex={9}
          ariaLabel="2nd coach is carrying an alligator. Since Alligator starts with an A, click to drop it at the station."
        />

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />


        {/* First Coach - Astronaut */}
        <Coach2
          word={words[1]}
          iconSrc={images.astronaut}
          iconAlt="astronaut"
          onWordClick={() => handleWordClick(0)}
          highlightIcon={highlightIcon.word1}
          currentWord={currentWord === 0}
          iconDone={iconDone.word1}
          iconClicked={iconClicked}
          clickAnimation={highlightIcon.word1}
          tabIndex={8}
          ariaLabel="A train has arrived with three coaches. 1st coach is carrying an astronaut. Since Astronaut starts with an A, click to drop it at the station."
        />


        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20.2vh] z-[1] rotate-[-2deg]" />


        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[10vh]" />
      </div>

      {success && <SuccessAnimation />}

      <style jsx>{`
        .highlight {
          filter: drop-shadow(0 0 10px yellow) drop-shadow(0 0 20px yellow);
          animation: highlight 1.5s ease-in-out infinite;
        }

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
    </>
  );
}