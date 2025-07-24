import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToScreen } from '../../utils/helper';
import Background from '../../components/background';
import { Coach2 } from '../../components/Coach';
import { images } from '../../utils/image';
import NextButton from '../../components/NextButton';
import SuccessAnimation from '@/components/artifacts/utils/success-animate';
import { sounds } from '../../utils/sound';
import CaptionDisplay from '../../components/CaptionDisplay';

interface Screen2Step0Props extends BaseProps {

}

export default function Screen2Step0({ sendAdminMessage }: Screen2Step0Props) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const successAnnouncementRef = useRef<HTMLDivElement>(null);
  const transitionAnnouncementRef = useRef<HTMLDivElement>(null);
  const completionAnnouncementRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const currentWordRef = useRef<HTMLButtonElement>(null);
  const incorrectAnnouncementRef = useRef<HTMLDivElement>(null);
  const words = gameStateRef.current.state2.words;
  const letter = gameStateRef.current.state2.letter;
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [iconAnimation, setIconAnimation] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false,
    word6: false,
    word7: false,
    word8: false,
    word9: false,
    word10: false,
    word11: false,
    word12: false,
    word13: false,
    word14: false,
    word15: false,
    word16: false,
    word17: false,
    word18: false,
    word19: false,
    word20: false,
    word21: false,
    word22: false,
    word23: false,
    word24: false,
    word25: false,
    word26: false,
    word27: false,
    word28: false,
    word29: false,
    word30: false
  });
  const [highlightIcon, setHighlightIcon] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false,
    word6: false,
    word7: false,
    word8: false,
    word9: false,
    word10: false,
    word11: false,
    word12: false,
    word13: false,
    word14: false,
    word15: false,
    word16: false,
    word17: false,
    word18: false,
    word19: false,
    word20: false,
    word21: false,
    word22: false,
    word23: false,
    word24: false,
    word25: false,
    word26: false,
    word27: false,
    word28: false,
    word29: false,
    word30: false
  });
  const [wrongIconClick, setWrongIconClick] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false,
    word6: false,
    word7: false,
    word8: false,
    word9: false,
    word10: false,
    word11: false,
    word12: false,
    word13: false,
    word14: false,
    word15: false,
    word16: false,
    word17: false,
    word18: false,
    word19: false,
    word20: false,
    word21: false,
    word22: false,
    word23: false,
    word24: false,
    word25: false,
    word26: false,
    word27: false,
    word28: false,
    word29: false,
    word30: false
  });
  const [iconDone, setIconDone] = useState({
    word1: false,
    word2: false,
    word3: false,
    word4: false,
    word5: false,
    word6: false,
    word7: false,
    word8: false,
    word9: false,
    word10: false,
    word11: false,
    word12: false,
    word13: false,
    word14: false,
    word15: false,
    word16: false,
    word17: false,
    word18: false,
    word19: false,
    word20: false,
    word21: false,
    word22: false,
    word23: false,
    word24: false,
    word25: false,
    word26: false,
    word27: false,
    word28: false,
    word29: false,
    word30: false
  });
  const [highlightStation, setHighlightStation] = useState(false);
  const [light, setLight] = useState(true); // Default to green light
  const [highlighSkip, setHighlighSkip] = useState(false);
  const [incorrectFeedback, setIncorrectFeedback] = useState('');
  const [isWordReady, setIsWordReady] = useState(true); // Track if current word is ready for interaction
  
  const [buttonClick, setButtonClick] = useState({
    icon: false,
    skip: false
  });

  // Calculate progress based on completed words
  const getProgress = () => {
    return (currentWord / 30) * 100;
  };

  const captionsEnabled = gameStateRef.current.captionsEnabled;
  const [showCaption, setShowCaption] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {

        setShowCaption(true);
        setMessage("Okay, Conductor, pick the words that start with /æ/ and skip the rest. Best of luck!");
        sounds.Step4();

        setTimeout(() => {
          setShowCaption(false);
          setMessage(null);
        }, 6000)

        setTimeout(() => {

          setStart(true);
          sounds.trainwhistle();

          setTimeout(() => {
            setShowSkip(true);
          }, 3000);
  
        }, 6000);

        

      }, 1000);
    }
  }, []);

  const wordStartsWithLetter = (wordIndex: number) => {
    const word = words[wordIndex];
    return word && word.toLowerCase().startsWith(letter.toLowerCase());
  };

  const handleWordClick = (wordIndex: number) => {

    sounds.click();
    setButtonClick(prev => ({ ...prev, icon: true }));
    const wordKey = `word${wordIndex + 1}` as keyof typeof iconAnimation;
    const word = words[wordIndex];

    setHighlighSkip(false);
    setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
    
    // Focus the hidden success announcement element for clean VoiceOver announcement
    setTimeout(() => {
      successAnnouncementRef.current?.focus();
    }, 100);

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

      const correctFeedbacks = [
        "That's correct!",
        "Perfect pick!",
        "Great job!",
        "Well done!"
      ];
      const randomFeedback = correctFeedbacks[Math.floor(Math.random() * correctFeedbacks.length)];
      
      setShowCaption(true);
      setMessage("A"+word.slice(1) + " " + randomFeedback);
      
      sendAdminMessage('agent', ` ${word} <break time=\"1.0s\" /> ${randomFeedback} `);
      
      setTimeout(() => {
        setShowCaption(false);
        setMessage(null);
      }, 3000);

      // Transition announcement before next word (if not last word)
      if (wordIndex < 29) {
        setTimeout(() => {
          transitionAnnouncementRef.current?.focus();
        }, 1500);
      }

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

      // Set incorrect feedback for clicking when should skip
      const incorrectClickFeedback = `${word.charAt(0).toUpperCase() + word.slice(1)} starts with ${word.charAt(0).toUpperCase()}, not A. Go ahead and press tab to skip this word.`;
      setIncorrectFeedback(incorrectClickFeedback);
      
      // Focus the incorrect announcement element
      setTimeout(() => {
        incorrectAnnouncementRef.current?.focus();
      }, 100);

      if (word == 'book') {
        setMessage("Book doesn't start with the /æ/, so we won't drop it. Let's tap the skip button.")
        sounds.book_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 8000)
      } else if (word == 'sun') {
        setShowCaption(true);
        setMessage("Sun doesn't start with the /æ/, so we won't drop it. Let's tap the skip button.");
        sounds.sun_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 6000)
      }

      setButtonClick(prev => ({ ...prev, skip: true }));

      setTimeout(() => {
        setButtonClick(prev => ({ ...prev, skip: false }));
        setHighlighSkip(true);
        
        // Wait longer for button to be fully re-enabled and re-rendered before focusing
        setTimeout(() => {
          const skipButton = document.querySelector('.focus-skip') as HTMLButtonElement;
          skipButton?.focus();
        }, 300);
      }, 5000);
    }
  };

  const handleSkipClick = (wordIndex: number) => {
    sounds.click();
    setButtonClick(prev => ({ ...prev, skip: true }));
   
    const wordKey = `word${wordIndex + 1}` as keyof typeof iconDone;
    const word = words[wordIndex];

    setHighlighSkip(false);
    
    // Focus the hidden success announcement element for clean VoiceOver announcement
    setTimeout(() => {
      successAnnouncementRef.current?.focus();
    }, 100);

    if (!wordStartsWithLetter(wordIndex)) {

      setLight(true);

      setHighlightIcon(prev => ({ ...prev, [wordKey]: false }));
      setLight(true);

      const correctFeedbacks = [
        "That's Correct!",
        "Perfect pick!",
        "Great job",
        "Well done!"
      ];
      
      const randomFeedback = correctFeedbacks[Math.floor(Math.random() * correctFeedbacks.length)];
      setShowCaption(true);
      setMessage(randomFeedback);
      sendAdminMessage('agent', ` ${randomFeedback} `);
      setTimeout(() => {
        setShowCaption(false);
        setMessage(null);
      }, 1000);

      // Transition announcement before next word (if not last word)
      if (wordIndex < 29) {
        setTimeout(() => {
          transitionAnnouncementRef.current?.focus();
        }, 1500);
      }

      setTimeout(() => {
        proceedToNextWord(wordIndex);
      }, 3000)

    } else {

      sounds.wrongclicked();
      setLight(false);

      // Set incorrect feedback for skipping when should click
      const incorrectSkipFeedback = `${word.charAt(0).toUpperCase() + word.slice(1)} starts with A. Go ahead and click the ${word} to drop it at the station.`;
      setIncorrectFeedback(incorrectSkipFeedback);
      
      // Focus the incorrect announcement element
      setTimeout(() => {
        incorrectAnnouncementRef.current?.focus();
      }, 100);

      if (word == 'apple') {
        setShowCaption(true);
        setMessage("Oops! Apple starts with /æ/. Let's click and drop it.");
        sounds.apple_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 5000)
      } else if (word == 'astronaut') {

        setShowCaption(true);
        setMessage("Oops! Astronaut starts with /æ/. Let's click and drop it.");
        sounds.astronaut_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 5000)
      } else if (word == 'alligator') {
        setShowCaption(true);
        setMessage("Oops! Alligator starts with /æ/. Let's click and drop it.");
        sounds.alligator_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 5000)
      } else if (word == 'actor') {
        setShowCaption(true);
        setMessage("Oops! Actor starts with /æ/. Let's click and drop it.");
        sounds.actor_wrong();
        setTimeout(() => {
          setMessage(null);
          setShowCaption(false);
        }, 5000)
      }

      setButtonClick(prev => ({ ...prev, icon: true }));

      setTimeout(() => {
        setHighlightIcon(prev => ({ ...prev, [wordKey]: true }));
        setButtonClick(prev => ({ ...prev, icon: false }));
        
        // Wait longer for button to be fully re-enabled and re-rendered before focusing
        setTimeout(() => {
          currentWordRef.current?.focus();
        }, 300);
      }, 5000);
    }
  };

  const proceedToNextWord = (wordIndex: number) => {
   
    setButtonClick(prev => ({ ...prev, icon: false, skip: false }));
    setIsWordReady(false); // Disable interaction during transition
    setCurrentWord(wordIndex + 1);
    sounds.trainwhistle();
    if (wordIndex >= 29) {
      setEnd(true);
      setShowSkip(false);
      sounds.nextstep();
      setShowSuccess(true);
      
      // Announce completion
      setTimeout(() => {
        completionAnnouncementRef.current?.focus();
      }, 1000);
      
      setTimeout(() => {
        setShowNext(true);
        
        // Focus Next button when it becomes visible
        setTimeout(() => {
          nextButtonRef.current?.focus();
        }, 100);
      }, 3000);
    } else {
      // Re-enable interaction and focus the next word when it becomes active
      setTimeout(() => {
        setIsWordReady(true); // Word is now ready for interaction
        currentWordRef.current?.focus();
      }, 2000); // Reduced from 2500ms to match even faster train movement
    }
  };

  const getTrainStyles = () => {
    let transform = 'translateX(-100%)';

    if (end) {
      transform = 'translateX(15%)';
    } else if (start) {
      const centerPositions = [
        'translateX(-86.1%)',
        'translateX(-82.9%)',
        'translateX(-79.75%)',
        'translateX(-76.58%)',
        'translateX(-73.43%)',
        'translateX(-70.28%)',
        'translateX(-67.13%)',
        'translateX(-63.98%)',
        'translateX(-60.83%)',
        'translateX(-57.68%)',
        'translateX(-54.53%)',
        'translateX(-51.38%)',
        'translateX(-48.23%)',
        'translateX(-45.08%)',
        'translateX(-41.93%)',
        'translateX(-38.72%)',
        'translateX(-35.57%)',
        'translateX(-32.42%)',
        'translateX(-29.27%)',
        'translateX(-26.12%)',
        'translateX(-22.97%)',
        'translateX(-19.82%)',
        'translateX(-16.67%)',
        'translateX(-13.52%)',
        'translateX(-10.37%)',
        'translateX(-7.22%)',
        'translateX(-4.07%)',
        'translateX(-0.92%)',
        'translateX(2.23%)',
        'translateX(5.38%)',
      ];
      transform = centerPositions[currentWord];
    }

    return {
      transition: `transform ${currentWord === 0 ? 3000 : 1500}ms ease-in-out`,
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
        aria-label="Good choice! Moving to next practice word."
        role="status"
      ></div>

      {/* Hidden transition announcement element - outside main landmarks */}
      <div 
        ref={transitionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="Next practice word arriving in train, please wait..."
        role="status"
      ></div>

      {/* Hidden completion announcement element - outside main landmarks */}
      <div 
        ref={completionAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label="Practice complete! Great job identifying A sounds."
        role="status"
      ></div>

      {/* Hidden incorrect feedback announcement element - outside main landmarks */}
      <div 
        ref={incorrectAnnouncementRef}
        className="sr-only"
        tabIndex={-1}
        aria-label={incorrectFeedback}
        role="status"
      ></div>

      {/* Progress Section - moved outside main container to avoid overflow-hidden */}
      <div 
        role="region" 
        className="absolute top-[3vh] left-1/2 transform -translate-x-1/2 z-[250] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80"
        tabIndex={1}
        aria-label={`Practice progress: you're currently on word ${currentWord + 1} of 30`}
      >
        
        {/* Progress Bar */}
        <div className="w-[35vw] h-[2.5vh] bg-gray-300 rounded-full border-2 border-white border-opacity-50 shadow-lg backdrop-blur-sm">
          <div 
            className="h-full bg-[#99c95f] rounded-full flex items-end transition-all duration-500 ease-out shadow-inner"
            style={{ width: `${getProgress()}%` }}
          >
            <div className="h-[0.7vh] mb-[0.8vh] w-full mx-[0.7vw] mr-[0.9vw] shadow-lg bg-[#a8d870] rounded-full"></div>
          </div>
          <img src={images.train} style={{ marginLeft: `${getProgress()}%`, animation: 'smalltrain 2s ease-in-out infinite' }} alt="Progress indicator: train showing completion of word identification task" className="h-[5vh] w-auto brightness-110 translate-y-[-4.2vh] translate-x-[-0.6vw] transition-all duration-500 ease-out"/>
        </div>
        </div>

      <div className="mx-auto overflow-hidden relative h-full select-none">

      {(showCaption && captionsEnabled) && <CaptionDisplay message={message} />}

      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img src={images.master} alt="Game master character guiding the learning experience" className="h-[25vh] w-auto " />
        <button
          ref={nextButtonRef}
          onClick={() => {
            sounds.click();
            goToScreen('third', setGameStateRef)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              sounds.click();
              goToScreen('third', setGameStateRef);
            }
          }}
          className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#08746c] focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 focus:scale-[1.05] focus-visible:animate-pulse"
          aria-label="Continue to next step"
          tabIndex={10}
        >
          <img src={images.next} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>
      </div>}

      {showSkip && (
        <button
          onClick={() => (buttonClick.skip || !isWordReady) ? undefined : handleSkipClick(currentWord)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (!buttonClick.skip && isWordReady) {
                handleSkipClick(currentWord);
              }
            }
          }}
          className={`focus-skip absolute z-20 bottom-[4vh] rounded-lg translate-x-[42vw] h-[6vh] w-[8vw] transition duration-300 bg-transparent border-none p-0 focus-visible:animate-pulse focus:outline-none focus:ring-6 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-black/80 ${
            buttonClick.skip || !isWordReady 
              ? 'opacity-50 cursor-not-allowed shadow-[0vh_0.25vh_0_0_#acd6ff]' 
              : 'opacity-100 cursor-pointer hover:shadow-[0.5vh_0.7vh_0_0_#acd6ff] hover:scale-[1.05] shadow-[0vh_0.5vh_0_0_#acd6ff]'
          }`}
          style={{
            animation: highlighSkip ? 'highlight 1.5s ease-in-out infinite' : 'none'
          }}
          aria-label="Skip button. Press enter to skip this word if it does not start with an A sound."
          tabIndex={9}
          disabled={buttonClick.skip || !isWordReady}
        >
          <img src={images.skip} alt="" className="h-full w-full pointer-events-none" role="presentation" />
        </button>
      )}

      {Object.values(iconAnimation).some(value => value) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={(() => {
              // Find which word is currently animating
              const animatingWordKey = Object.keys(iconAnimation).find(key => 
                iconAnimation[key as keyof typeof iconAnimation]
              );
              if (animatingWordKey) {
                const wordIndex = parseInt(animatingWordKey.replace('word', '')) - 1;
                const word = words[wordIndex];
                
                // Map word to corresponding icon
                const wordToIcon = {
                  'astronaut': images.astronaut,
                  'alligator': images.alligator,
                  'book': images.book,
                  'actor': images.actor2,
                  'sun': images.sun,
                  'apple': images.apple
                };
                
                return wordToIcon[word as keyof typeof wordToIcon] || images.apple;
              }
              return images.apple;
            })()}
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

        {/* Coaches - iterate from last to first */}
        {words.slice().reverse().map((word, reverseIndex) => {
          const originalIndex = words.length - 1 - reverseIndex;
          const wordKey = `word${originalIndex + 1}` as keyof typeof highlightIcon;

          // Map word to corresponding icon
          const wordToIcon = {
            'astronaut': { src: images.astronaut, alt: 'astronaut' },
            'alligator': { src: images.alligator, alt: 'alligator' },
            'book': { src: images.book, alt: 'book' },
            'actor': { src: images.actor2, alt: 'actor' },
            'sun': { src: images.sun, alt: 'sun' },
            'apple': { src: images.apple, alt: 'apple' }
          };

          const icon = wordToIcon[word as keyof typeof wordToIcon];

          return (
            <div key={originalIndex} className='flex flex-row justify-center items-center -space-x-[2vw]'>
              <Coach2
                ref={currentWord === originalIndex ? currentWordRef : undefined}
                word={word}
                iconSrc={icon.src}
                iconAlt={icon.alt}
                onWordClick={() => handleWordClick(originalIndex)}
                highlightIcon={highlightIcon[wordKey]}
                currentWord={currentWord === originalIndex}
                wrongIconClick={wrongIconClick[wordKey]}
                iconDone={iconDone[wordKey]}
                clickAnimation={false}
                iconClicked={buttonClick.icon}
                tabIndex={currentWord === originalIndex ? 8 : -1}
                ariaLabel={`${word}. Listen carefully and decide: does this word start with an A sound? Click the word if yes, or press tab to skip if no.`}
              />
              {originalIndex !== 0 && <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] z-10 -mb-[20.7vh]" />}
            </div>
          );
        })}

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

        @keyframes smalltrain {
          0% {
            rotate: -2deg;
          }


          50% {
            rotate: 2deg;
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