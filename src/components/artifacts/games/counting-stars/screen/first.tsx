import { useGameState, useNarrations } from '../state-utils';
import { BaseProps } from '../utils/types';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import QuestionPanel from '../components/QuestionPanel';
import SavedPatternsPanel from '../components/SavedPatternsPanel';
import { sounds } from '../utils/sound';
import PatternCompletionAnimation from '../components/PatternCompletionAnimation';
import ConfettiAnimation from '../components/ConfettiAnimation';
import { useDemoMode } from '../hooks/useDemoMode';

// Import visual effects
import { BackgroundEffects } from '../components/effects';

// Import UI components
import { MoonCounter, GamePointer } from '../components/ui';
import { default as ArrowSegmentComponent } from '../components/ui/ArrowSegment';

// Import game components
import { InteractiveStarsGrid, GameSurface, CelebrationOverlay } from '../components/game';

// Import screen components
import { FinalDecisionScreen } from '../components/screens';
import CaptionDisplay from '../components/CaptionDisplay';

// Import from our organized structure
import {
  STAR_POSITIONS,
  STAR_ROTATIONS,
  GLOW_STAR_POSITIONS,
  SHINING_STARS,
  STAR_GRID_OFFSET_X,
  STAR_GRID_OFFSET_Y,
  STAR_SHADOW_OPACITY,
  STAR_SHADOW_BLUR,
  STAR_SHADOW_SPREAD,
  GLOW_STAR_SIZE,
  GLOW_STAR_MIN,
  GLOW_STAR_MAX,
  GLOW_STAR_BLUR,
  GLOW_STAR_OPACITY,
  SURFACE_TOP,
  SURFACE_LEFT,
  SURFACE_ZINDEX,
  SURFACE_SCALE,
  SURFACE_HEIGHT,
  SHELBY_SCALE,
  SHELBY_LEFT_DIST,
  SHELBY_BOTTOM_DIST,
  MOON_SIZE,
  MOON_MIN_SIZE,
  MOON_MAX_SIZE,
  MOON_LEFT,
  MOON_TOP,
  MOON_ZINDEX,
  BACKGROUND_ZOOM_DURATION,
  BACKGROUND_ZOOM_SCALE,
  TOTAL_STARS,
  POINTER_WIDTH,
  POINTER_HEIGHT,
  POINTER_TIP_OFFSET_X,
  POINTER_TIP_OFFSET_Y,
  COUNTING_ANIMATION_STAR_DURATION,
  COUNTING_ANIMATION_BUFFER,
  PATTERN_COMPLETION_DELAY,
  DEMO_STEP_DELAY,
  DEMO_POINTER_MOVEMENT_DELAY,
  ARROW_ANIMATION_DURATION,
  VALIDATION_DISPLAY_DURATION,
  DEMO_CLICK_DELAY,
  DEMO_OK_BUTTON_DELAY,
  SHOOTING_STAR_MIN_INTERVAL,
  SHOOTING_STAR_MAX_INTERVAL,
  SHOOTING_STAR_FIRST_DELAY_MIN,
  SHOOTING_STAR_FIRST_DELAY_MAX,
  COUNTING_STAR_PAUSE,
  COUNTING_BETWEEN_STARS,
  COUNTING_ARROW_DELAY,
  DEMO_COUNTING_STAR_PAUSE,
  DEMO_COUNTING_BETWEEN_STARS,
  DEMO_COUNTING_ARROW_DELAY,
  DEMO_START_DELAY,
  DEMO_POINTER_MOVE_DURATION,
  DEMO_PATTERN_TO_QUESTION_DELAY,
  DEMO_QUESTION_TO_ANSWER_DELAY,
  FIXED_PATTERNS,
  getPatternForIteration,
  getNextStarInPattern,
  isValidStarForPattern
} from '../constants';
import {
  StarPosition,
  PointerPosition,
  CorrectImagePhase,
  GameDecision
} from '../types';
import type { ArrowSegment } from '../types';
import {
  getOffsetStarPosition,
  getStarCenterPx,
  pickRandomUnconnected,
  calculateArrowPathPx,
  generateArrowId,
  generateDemoSequence,
  findElementByText,
  findOkButton,
  calculatePointerPosition,
  createDebugSendAdminMessage,
  delay,
  simulateButtonPress
} from '../utils';

// Asset imports
import correctImage from '../counting-stars-assets/image/correct.png';

  // Accessibility imports
  import { AccessibilityAnnouncer } from '../components/accessibility/AccessibilityAnnouncer';









export default function FirstScreen({ sendAdminMessage, captionsEnabled, setIsDemoMode, setOnSkipDemo }: BaseProps) {
  // Use imported debug helper function
  const debugSendAdminMessage = createDebugSendAdminMessage(sendAdminMessage);

  const { setGameState } = useGameState();
  const narration = useNarrations();
  const [selectedStars, setSelectedStars] = useState<number[]>([]); // order of selection
  const [arrows, setArrows] = useState<ArrowSegment[]>([]);
  const [animatingArrow, setAnimatingArrow] = useState<string | null>(null);
  const [nextStar, setNextStar] = useState<number | null>(null); // which star is clickable
  const [firstStar, setFirstStar] = useState<number | null>(null); // for closing loop
  const [isPatternCompleted, setIsPatternCompleted] = useState(false); // New state for pattern completion
  const [showQuestionPanel, setShowQuestionPanel] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showValidation, setShowValidation] = useState(false); // Show validation colors
  const [savedPatterns, setSavedPatterns] = useState<number[][]>([]); // Save previous patterns locally
  
  // Input control state - prevents rushing through counting
  const [inputDisabled, setInputDisabled] = useState(false);
  
  // New state for final decision mode  
  const [showFinalDecision, setShowFinalDecision] = useState(false);
  const [animatingPatterns, setAnimatingPatterns] = useState(false);
  
  // New state variables for counting animation
  const [countingAnimationActive, setCountingAnimationActive] = useState(false);
  const [currentCountingIndex, setCurrentCountingIndex] = useState(0);
  const [countingStarZoomIndex, setCountingStarZoomIndex] = useState<number | null>(null);
  
  // New state for progressive arrow drawing during recount
  const [recountArrows, setRecountArrows] = useState<ArrowSegment[]>([]);
  
  // New state variables for pointer animation
  const [pointerVisible, setPointerVisible] = useState(false);
  const [pointerPosition, setPointerPosition] = useState({ x: 0, y: 0 });

  // New state variables for pattern management
  const [currentPattern, setCurrentPattern] = useState(getPatternForIteration(0));
  const [suggestedStartStar, setSuggestedStartStar] = useState<number | null>(null);
  const [startPointerVisible, setStartPointerVisible] = useState(false);
  const [startPointerPosition, setStartPointerPosition] = useState({ x: 0, y: 0 });
  
  // Final celebration state variables
  const [showThumbsUp, setShowThumbsUp] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showBlackFilm, setShowBlackFilm] = useState(false);
  const [correctImagePhase, setCorrectImagePhase] = useState<'hidden' | 'appearing' | 'visible' | 'disappearing'>('hidden');
  const [yesButtonPressed, setYesButtonPressed] = useState(false);
  const [noButtonPressed, setNoButtonPressed] = useState(false);
  
  // Mute button state

  
  // Visual effects state for saved patterns
  const [newlyAddedPatternIndex, setNewlyAddedPatternIndex] = useState<number | null>(null);
  const [panelGlowing, setPanelGlowing] = useState(false);
  
  // Pattern reset transition state
  const [patternFading, setPatternFading] = useState(false);
  
  // Captions state
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);
  
  // Focus state for independent selection circle
  const [focusedStarIndex, setFocusedStarIndex] = useState<number | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerRect, setContainerRect] = useState<DOMRect | null>(null);

  // Function to show the starting star pointer for the current pattern
  const showPatternStartingStar = () => {
    // Only proceed if containerRect is available
    if (!containerRect) {
      // If containerRect is not available, try again after a short delay
      setTimeout(() => {
        showPatternStartingStar();
      }, 100);
      return;
    }
    
    // Use the current pattern's predetermined start star
    const startStarIndex = currentPattern.startStar;
    let narrationToUse: any;
    
    // Check if this is the third pattern for different narration
    if (savedPatterns.length === 2) {
      narrationToUse = narration.ThirdPatternStart;
    } else {
      narrationToUse = narration.NewPatternStart;
    }
    
    const starPos = getOffsetStarPosition(STAR_POSITIONS[startStarIndex]);
    const px = getStarCenterPx(starPos, containerRect);
    
    // Use same calibration constants as the counting pointer
    const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
    const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
    
    // Set all states together immediately to avoid timing issues
    setSuggestedStartStar(startStarIndex);
    setStartPointerPosition({ 
      x: px.x - tipOffsetX,
      y: px.y - tipOffsetY
    });
    setStartPointerVisible(true);
    
    // Play appropriate pattern start narration after everything is set with captions
    const message = narrationToUse.content;
    setShowCaption(true);
    sendAdminMessage(narrationToUse.role, message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);
  };

  // Demo mode integration
  const demo = useDemoMode({
    sendAdminMessage,
    narration,
    containerRect,
    selectedStars,
    setSelectedStars,
    arrows,
    setArrows,
    setAnimatingArrow,
    setFirstStar,
    setNextStar,
    setIsPatternCompleted,
    setShowQuestionPanel,
    setSelectedAnswer,
    setShowValidation,
    setCountingAnimationActive,
    setCurrentCountingIndex,
    setCountingStarZoomIndex,
    setPointerVisible,
    setPointerPosition,
    currentPattern,
    savedPatterns,
    setSavedPatterns,
    showPatternStartingStar,
    setPatternFading,
    setNewlyAddedPatternIndex,
    setPanelGlowing,
    setRecountArrows,
    setShowCaption,
    setCaptionMessage
  });

  // Communicate demo mode state to parent component
  useEffect(() => {
    if (setIsDemoMode) {
      setIsDemoMode(demo.isDemoMode);
    }
  }, [demo.isDemoMode, setIsDemoMode]);

  // Communicate skip demo function to parent component
  useEffect(() => {
    if (setOnSkipDemo && demo.skipDemo && demo.firstDemoClickMade && !demo.demoProgressedBeyondPatternCreation && !demo.skipUsed) {
      setOnSkipDemo(() => demo.skipDemo);
    } else if (setOnSkipDemo && (!demo.firstDemoClickMade || demo.demoProgressedBeyondPatternCreation || demo.skipUsed)) {
      setOnSkipDemo(null); // Disable skip button until first click, after demo progresses beyond pattern creation, or after skip is used
    }
  }, [demo.skipDemo, demo.firstDemoClickMade, demo.demoProgressedBeyondPatternCreation, demo.skipUsed, setOnSkipDemo]);
  


  useEffect(() => {
    if (containerRef.current) {
      setContainerRect(containerRef.current.getBoundingClientRect());
    }
    const handleResize = () => {
      if (containerRef.current) {
        setContainerRect(containerRef.current.getBoundingClientRect());
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // (Utility functions now imported from ../utils)









  const handleStarClick = useCallback((starIndex: number) => {
    // Prevent input during counting sequences or demo mode
    if (inputDisabled || demo.isDemoMode || countingAnimationActive) return;
    
    sounds.click();
    
    // If no stars selected, this is the first pick
    if (selectedStars.length === 0) {
      setFirstStar(starIndex);
      setSelectedStars([starIndex]);
      
      // Disable input during first star narration + buffer
      setInputDisabled(true);
      
      // Play first star click narration with captions
      const message = narration.StarClickOne.content;
      setShowCaption(true);
      sendAdminMessage(narration.StarClickOne.role, message, () => {
        setShowCaption(false);
        // Re-enable input after narration + buffer
        setTimeout(() => {
          setInputDisabled(false);
        }, 10); // 10ms buffer to encourage not rushing
      });
      setCaptionMessage(message);
      
      // Get next star from current pattern
      const next = getNextStarInPattern(currentPattern, [starIndex]);
      setNextStar(next);
      if (next !== null && containerRect) {
        // Draw arrow from first to next
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[next]),
          containerRect
        );
        const newArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${next}`,
          fromStar: starIndex,
          toStar: next,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows([newArrow]);
        setAnimatingArrow(newArrow.id);
        sounds.path(); // Play path sound when drawing arrow
        setTimeout(() => setAnimatingArrow(null), ARROW_ANIMATION_DURATION);
        
        // Move starting pointer to next star position (only during pattern creation, not counting)
        if (startPointerVisible && !countingAnimationActive) {
          const starPos = getOffsetStarPosition(STAR_POSITIONS[next]);
          const px = getStarCenterPx(starPos, containerRect);
          const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
          const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
          setStartPointerPosition({ 
            x: px.x - tipOffsetX,
            y: px.y - tipOffsetY
          });
        }
      }
      return;
    }
    
    // Check if this star is valid for the current pattern
    if (!isValidStarForPattern(currentPattern, selectedStars, starIndex)) return;
    
    // Disable input during counting sequence
    setInputDisabled(true);
    
    // Update selected stars
    const newSelectedStars = [...selectedStars, starIndex];
    setSelectedStars(newSelectedStars);
    
    // Play star click narration based on count with captions
    const starCount = newSelectedStars.length;
    const narrationKey = `StarClick${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : starCount === 8 ? 'Eight' : 'Eight'}` as keyof typeof narration;
    const message = narration[narrationKey].content;
    setShowCaption(true);
    sendAdminMessage(narration[narrationKey].role, message, () => {
      setShowCaption(false);
      
      // If this is the last star, mark pattern as completed after the narration completes
      if (newSelectedStars.length === TOTAL_STARS) {
        setTimeout(() => {
          setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })));
          
          // CRITICAL: Don't set pattern completion if skip is in progress
          if (!demo.skipInProgress) {
            setIsPatternCompleted(true); // Mark pattern as completed
          }
          
          // Play pattern completion sound
          sounds.complete();
          
          // Play pattern completion narration and wait for it to complete with captions
          const patternMessage = narration.PatternComplete.content;
          setShowCaption(true);
          sendAdminMessage(narration.PatternComplete.role, patternMessage, () => {
            setShowCaption(false);
          });
          setCaptionMessage(patternMessage);
        }, 300);
      } else {
        // Re-enable input after narration + buffer for non-final stars
        setTimeout(() => {
          setInputDisabled(false);
        }, 1); // 10ms buffer to encourage deliberate pacing
      }
    });
    setCaptionMessage(message);

    // Early return for final star - pattern completion is now handled in the narration callback above
    if (newSelectedStars.length === TOTAL_STARS) {
      setNextStar(null);
      return;
    }
    
    // Otherwise, get next star from current pattern
    const next = getNextStarInPattern(currentPattern, newSelectedStars);
    setNextStar(next);
    if (next !== null) {
      if (containerRect) {
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[starIndex]),
          getOffsetStarPosition(STAR_POSITIONS[next]),
          containerRect
        );
        const newArrow: ArrowSegment = {
          id: `arrow-${starIndex}-${next}`,
          fromStar: starIndex,
          toStar: next,
          isActive: true,
          isCompleted: false,
          path,
        };
        setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([newArrow]));
        setAnimatingArrow(newArrow.id);
        sounds.path(); // Play path sound when drawing arrow
        setTimeout(() => setAnimatingArrow(null), ARROW_ANIMATION_DURATION);
        
        // Move starting pointer to next star position (only during pattern creation, not counting)
        if (startPointerVisible && !countingAnimationActive) {
          const starPos = getOffsetStarPosition(STAR_POSITIONS[next]);
          const px = getStarCenterPx(starPos, containerRect);
          const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
          const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
          setStartPointerPosition({ 
            x: px.x - tipOffsetX,
            y: px.y - tipOffsetY
          });
        }
      }
    }
  }, [selectedStars, currentPattern, containerRect, narration, sendAdminMessage, setShowCaption, setCaptionMessage, firstStar, inputDisabled, demo.isDemoMode, demo.skipInProgress, countingAnimationActive]);

  // Function to start the sequential star counting animation with individual demo recount narrations
  const startDemoCountingAnimation = (onComplete?: () => void) => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    
    // Hide starting pointer during counting animation to avoid conflicts
    setStartPointerVisible(false);
    
    // Clear recount arrows at the start
    setRecountArrows([]);
    
    // Start with the first star immediately (no pre-recorded sentence)
    const animateNextStar = (index: number) => {
      if (index >= selectedStars.length) {
        // Animation complete
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        
        // Restore starting pointer if pattern is not yet complete (demo mode)
        if (selectedStars.length < TOTAL_STARS && selectedStars.length > 0 && !demo.isDemoMode) {
          setStartPointerVisible(true);
        }
        
        // Clear recount arrows when animation completes
        setRecountArrows([]);
        
        // Call completion callback if provided
        if (onComplete) {
          onComplete();
        }
        return;
      }
      
      const starIndex = selectedStars[index];
      setCurrentCountingIndex(index + 1); // Moon counter shows 1-8, not 0-7
      setCountingStarZoomIndex(starIndex);
      
      // Calculate pointer position for current star
      if (containerRect) {
        const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
        const px = getStarCenterPx(starPos, containerRect);
        
        // Use imported calibration constants
        const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
        const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
        
        setPointerPosition({ 
          x: px.x - tipOffsetX, // Position so tip points to star center
          y: px.y - tipOffsetY  // Position so tip points to star center
        });
      }
      
      // Create arrow from previous star to current star (if not the first star)
      if (index > 0) {
        const fromStarIndex = selectedStars[index - 1];
        const toStarIndex = selectedStars[index];
        
        if (containerRect) {
          const path = calculateArrowPathPx(
            getOffsetStarPosition(STAR_POSITIONS[fromStarIndex]),
            getOffsetStarPosition(STAR_POSITIONS[toStarIndex]),
            containerRect
          );
          
          const newArrow: ArrowSegment = {
            id: `demo-recount-arrow-${fromStarIndex}-${toStarIndex}`,
            fromStar: fromStarIndex,
            toStar: toStarIndex,
            isActive: false,
            isCompleted: true,
            path,
          };
          
          setRecountArrows(prev => [...prev, newArrow]);
        }
      }
      
      // Note: No closing arrow for recount - we don't connect last star back to first star
      
      // Play individual recount narration immediately when star is highlighted
      const starCount = index + 1;
      const narrationKey = `DemoRecount${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      
      // Use callback to ensure each counting narration completes before the next with captions
      const message = narration[narrationKey].content;
      setShowCaption(true);
      sendAdminMessage(narration[narrationKey].role, message, () => {
        setShowCaption(false);
        // Narration completed, now proceed to next star
        setTimeout(() => {
          setCountingStarZoomIndex(null);
          setTimeout(() => animateNextStar(index + 1), COUNTING_BETWEEN_STARS); // Brief pause between stars
        }, COUNTING_STAR_PAUSE); // Small delay after narration completes
      });
      setCaptionMessage(message);
    };
    
    animateNextStar(0);
  };

  // Function to start the sequential star counting animation
  const startCountingAnimation = (onComplete?: () => void) => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    
    // Hide starting pointer during counting animation to avoid conflicts
    setStartPointerVisible(false);
    
    // Clear recount arrows at the start
    setRecountArrows([]);
    
    // Start with the first star immediately (no pre-recorded sentence)
    const animateNextStar = (index: number) => {
      if (index >= selectedStars.length) {
        // Animation complete
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        
        // Restore starting pointer if pattern is not yet complete
        if (selectedStars.length < TOTAL_STARS && selectedStars.length > 0) {
          setStartPointerVisible(true);
        }
        
        // Clear recount arrows when animation completes
        setRecountArrows([]);
        
        // Call completion callback if provided
        if (onComplete) {
          onComplete();
        }
        return;
      }
      
      const starIndex = selectedStars[index];
      setCurrentCountingIndex(index + 1); // Moon counter shows 1-8, not 0-7
      setCountingStarZoomIndex(starIndex);
      
      // Calculate pointer position for current star
      if (containerRect) {
        const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
        const px = getStarCenterPx(starPos, containerRect);
        
        // Use imported calibration constants
        const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
        const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
        
        setPointerPosition({ 
          x: px.x - tipOffsetX, // Position so tip points to star center
          y: px.y - tipOffsetY  // Position so tip points to star center
        });
      }
      
      // Create arrow from previous star to current star (if not the first star)
      if (index > 0) {
        const fromStarIndex = selectedStars[index - 1];
        const toStarIndex = selectedStars[index];
        
        if (containerRect) {
          const path = calculateArrowPathPx(
            getOffsetStarPosition(STAR_POSITIONS[fromStarIndex]),
            getOffsetStarPosition(STAR_POSITIONS[toStarIndex]),
            containerRect
          );
          
          const newArrow: ArrowSegment = {
            id: `recount-arrow-${fromStarIndex}-${toStarIndex}`,
            fromStar: fromStarIndex,
            toStar: toStarIndex,
            isActive: false,
            isCompleted: true,
            path,
          };
          
          // Add a delay to make the progressive drawing more visible
          setTimeout(() => {
            setRecountArrows(prev => [...prev, newArrow]);
          }, index * COUNTING_ARROW_DELAY); // Faster delay between each arrow
        }
      }
      
      // Note: Removed closing arrow for recount - we don't connect last star back to first star
      
      // Play individual recount narration immediately when star is highlighted
      const starCount = index + 1;
      const narrationKey = `DemoRecount${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      
      // Use callback to ensure each counting narration completes before the next with captions
      const message = narration[narrationKey].content;
      setShowCaption(true);
      sendAdminMessage(narration[narrationKey].role, message, () => {
        setShowCaption(false);
        // Narration completed, now proceed to next star
        setTimeout(() => {
          setCountingStarZoomIndex(null);
          setTimeout(() => animateNextStar(index + 1), COUNTING_BETWEEN_STARS); // Brief pause between stars
        }, COUNTING_STAR_PAUSE); // Small delay after narration completes
      });
      setCaptionMessage(message);
    };
    
    animateNextStar(0);
  };

  // Function to reset the star pattern to initial state
  const resetStarPattern = () => {
    setSelectedStars([]);
    setArrows([]);
    setAnimatingArrow(null);
    setNextStar(null);
    setFirstStar(null);
    setIsPatternCompleted(false);
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
    setCountingAnimationActive(false);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(false);
    setSuggestedStartStar(null);
    setStartPointerVisible(false);
    setInputDisabled(false); // Reset input state when pattern resets
    
    // Clear recount arrows
    setRecountArrows([]);
    
    // Note: The useEffect will handle showing the starting star when conditions are met
  };

  // Function to save current pattern and reset
  const savePatternAndReset = () => {
    // Immediately reset critical states to prevent race condition with useEffect
    setIsPatternCompleted(false);
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
    
    // Save the current pattern locally
    const newSavedPatterns = [...savedPatterns, selectedStars];
    setSavedPatterns(newSavedPatterns);
    
    // Start pattern fade animation immediately
    setPatternFading(true);
    
    // Play step complete sound and trigger visual effects
    sounds.stepComplete();
    const newPatternIndex = newSavedPatterns.length - 1;
    setNewlyAddedPatternIndex(newPatternIndex);
    setPanelGlowing(true);
    
            // Play step completion narration based on progress and wait for completion
        const patternCount = newSavedPatterns.length;
        let narrationText = "";
        if (patternCount === 1) {
          narrationText = "Great work! Pattern saved. Let's create another one!";
        } else if (patternCount === 2) {
          narrationText = "Excellent! Two patterns saved. One more to go!";
        } else if (patternCount === 3) {
          narrationText = "Perfect! All three patterns saved!";
        }
        
        // Play narration and wait for it to complete before resetting with captions
        const message = narrationText;
        setShowCaption(true);
        sendAdminMessage(narration.ProgressUpdate.role, message, () => {
          setShowCaption(false);
          // Narration completed - now proceed with pattern reset
          proceedWithPatternReset(newSavedPatterns);
        });
        setCaptionMessage(message);
    
    // Trigger visual effects cleanup immediately (independent of narration)
    triggerVisualEffectsCleanup();
  };

  // Helper function to handle pattern reset after narration completes
  const proceedWithPatternReset = (newSavedPatterns: number[][]) => {
    // Clear pattern fade state
    setPatternFading(false);
    
    // Check if we've completed 3 patterns
    if (newSavedPatterns.length >= 3) {
      // Start the final decision flow
      setTimeout(() => {
        resetStarPattern();
        // First show the patterns and start animation
        setAnimatingPatterns(true);
        setTimeout(() => {
          setShowFinalDecision(true);
          
          // Play final intro narration, then final prompt narration
          // Play final intro narration with captions
          const introMessage = narration.FinalIntro.content;
          setShowCaption(true);
          sendAdminMessage(narration.FinalIntro.role, introMessage, () => {
            setShowCaption(false);
            // Wait for intro to complete, then play final prompt narration with captions
            const promptMessage = narration.FinalPrompt.content;
            setShowCaption(true);
            sendAdminMessage(narration.FinalPrompt.role, promptMessage, () => {
              setShowCaption(false);
            });
            setCaptionMessage(promptMessage);
          });
          setCaptionMessage(introMessage);
          
          setTimeout(() => {
            setAnimatingPatterns(false);
          }, 100);
        }, 2000); // Wait for animation to complete
      }, 500); // Small delay to let fade complete
    } else {
      // Advance to next pattern and reset
      const nextPattern = getPatternForIteration(newSavedPatterns.length);
      setCurrentPattern(nextPattern);
      
      setTimeout(() => {
        resetStarPattern();
      }, 500); // Small delay to let fade complete
    }
  };

  // Trigger visual effects cleanup (called alongside proceedWithPatternReset)
  const triggerVisualEffectsCleanup = () => {
    // Clear visual effects after animations complete
    setTimeout(() => {
      setPanelGlowing(false);
    }, 1000); // Panel glow duration
    
    setTimeout(() => {
      setNewlyAddedPatternIndex(null);
    }, 3000); // Pulse animation duration
  };

  // Show question panel after pattern is completed
  // Add ref to prevent multiple calls to moveDemoPointerToAnswer8
  const hasTriggeredDemoQuestionRef = useRef(false);

  useEffect(() => {
    if (isPatternCompleted && savedPatterns.length < 3 && selectedStars.length === TOTAL_STARS) {
      if (demo.isDemoMode && !hasTriggeredDemoQuestionRef.current) {
        hasTriggeredDemoQuestionRef.current = true;
        // For demo mode, streamlined timing for better flow
        setTimeout(() => {
          setShowQuestionPanel(true);
          
          // Play question narration with captions
          const message = narration.DemoQuestionPhase.content;
          setShowCaption(true);
          sendAdminMessage(narration.DemoQuestionPhase.role, message, () => {
            setShowCaption(false);
            // Move demo pointer to the "8" button immediately after narration
            setTimeout(() => {
              demo.moveDemoPointerToAnswer8();
            }, DEMO_QUESTION_TO_ANSWER_DELAY); // Much faster transition to answer selection
          });
          setCaptionMessage(message);
        }, DEMO_PATTERN_TO_QUESTION_DELAY); // Dramatically reduced delay for smooth demo flow
      } else if (!demo.isDemoMode) {
        // For normal mode, wait for pattern completion narration to finish
        setTimeout(() => {
          setShowQuestionPanel(true);
          
          // Play question narration  
          // Play question prompt narration with captions
          const message = narration.QuestionPrompt.content;
          setShowCaption(true);
          sendAdminMessage(narration.QuestionPrompt.role, message, () => {
            setShowCaption(false);
          });
          setCaptionMessage(message);
        }, 3000); // Increased from 1200ms to 3000ms to wait for "You've connected all the stars!" narration
      }
    }
  }, [isPatternCompleted, savedPatterns.length, selectedStars.length, demo.isDemoMode]);

  // Reset the demo question trigger when demo mode changes
  useEffect(() => {
    hasTriggeredDemoQuestionRef.current = false;
  }, [demo.isDemoMode]);

  // Trigger initial pattern starting star selection when game loads (only for normal mode)
  useEffect(() => {
    if (containerRect && selectedStars.length === 0 && savedPatterns.length < 3 && !showFinalDecision && !demo.isDemoMode) {
      // Only show starting star pointer if no pattern is in progress, with a delay for better UX
      setTimeout(() => {
        showPatternStartingStar();
      }, 1000); // Initial delay when game first loads
    }
  }, [containerRect, selectedStars.length, savedPatterns.length, showFinalDecision, demo.isDemoMode]);



  // Handler for OK button
  const handleOk = () => {
    if (selectedAnswer === null) return;
    
    sounds.click(); // Play click sound
    
    // Show validation colors
    setShowValidation(true);
    
    if (selectedAnswer === 8) {
      // Correct answer - play correct sound and show green validation, then start counting animation
      sounds.correct(); // Play correct answer sound
      setTimeout(() => {
        setShowValidation(false);
        
        // Play correct answer feedback, then start counting, then save pattern with captions
        const message = narration.CorrectAnswerFeedback.content;
        setShowCaption(true);
        sendAdminMessage(narration.CorrectAnswerFeedback.role, message, () => {
          setShowCaption(false);
          // Start counting animation and wait for it to complete
          startCountingAnimation(() => {
            // Counting animation completed, now save pattern and reset
            savePatternAndReset();
          });
        });
        setCaptionMessage(message);
      }, 1500);
    } else {
      // Wrong answer - show red validation, then start counting animation
      setTimeout(() => {
        setShowValidation(false);
        
        // Play incorrect answer feedback, then start counting, then save pattern with captions
        const message = narration.IncorrectAnswerFeedback.content;
        setShowCaption(true);
        sendAdminMessage(narration.IncorrectAnswerFeedback.role, message, () => {
          setShowCaption(false);
          // Start counting animation and wait for it to complete
          startCountingAnimation(() => {
            // Counting animation completed, now save pattern and reset
            savePatternAndReset();
          });
        });
        setCaptionMessage(message);
      }, 1500);
    }
  };

  // Handler for final decision buttons
  const handleFinalDecision = (choice: 'yes' | 'no') => {
    // Handle the final decision here
    
    sounds.click(); // Play click sound
    
    if (choice === 'yes') {
      // YES: Play correct sound, show black film, correct image, and confetti immediately, play narration during confetti
      sounds.correct(); // Play correct answer sound
      setYesButtonPressed(true);
      setTimeout(() => setYesButtonPressed(false), DEMO_CLICK_DELAY); // Reset button press effect - faster
      
      setShowBlackFilm(true);
      setShowThumbsUp(true);
      setShowConfetti(true); // Show confetti immediately with the correct image
      console.log('CONFETTI: Setting showConfetti to true');
      
      // Play correct feedback narration during confetti, then go to intro when narration ends with captions
      const message = narration.FinalCorrectFeedback.content;
      setShowCaption(true);
      sendAdminMessage(narration.FinalCorrectFeedback.role, message, () => {
        setShowCaption(false);
        // After correct feedback narration completes, go to intro screen
        setGameState({ screen: 'first' });
      });
      setCaptionMessage(message);
    } else {
      // NO: Play narration without confetti
      setNoButtonPressed(true);
      setTimeout(() => setNoButtonPressed(false), DEMO_CLICK_DELAY); // Reset button press effect - faster
      
      // Play incorrect feedback narration, then go to intro when narration ends with captions
      const message = narration.FinalIncorrectFeedback.content;
      setShowCaption(true);
      sendAdminMessage(narration.FinalIncorrectFeedback.role, message, () => {
        setShowCaption(false);
        // After incorrect feedback narration completes, go to intro screen
        setGameState({ screen: 'first' });
      });
      setCaptionMessage(message);
    }
  };

  // Handle confetti completion (module completion)
  const handleConfettiComplete = () => {
    console.log('CONFETTI: Animation completed');
    // Reset all animation states (transition handled by narration callback)
    setShowThumbsUp(false);
    setShowConfetti(false);
    setShowBlackFilm(false);
  };

  // Handle thumbs up completion
  const handleThumbsUpComplete = () => {
    setShowThumbsUp(false);
  };

  // Handle correct image animation
  useEffect(() => {
    if (showThumbsUp && correctImagePhase === 'hidden') {
      setCorrectImagePhase('appearing');
      
      // Animation sequence
      setTimeout(() => {
        setCorrectImagePhase('visible');
      }, 100);
      
      // Complete after 3 seconds
      setTimeout(() => {
        setCorrectImagePhase('disappearing');
        setTimeout(() => {
          setCorrectImagePhase('hidden');
          handleThumbsUpComplete();
        }, 500);
      }, 3000);
    }
  }, [showThumbsUp, correctImagePhase]);

  // Debug confetti state
  useEffect(() => {
    console.log('CONFETTI: showConfetti changed to:', showConfetti);
  }, [showConfetti]);





  return (
    <main
      ref={containerRef}
      className="mx-auto flex justify-center items-center h-screen relative"
      role="main"
      aria-label="Counting Stars Game - Main Playing Area"
      style={{
        overflow: 'hidden',
        padding: '0 1rem 1rem 1rem', // Remove top padding, keep sides and bottom
      }}
    >
      {/* All visual background effects */}
      <BackgroundEffects />
      

      
      {/* Moon/Asteroid counter showing current star count */}
      <MoonCounter count={countingAnimationActive ? currentCountingIndex : selectedStars.length} />
      
      {/* All game pointers (counting, starting, demo) */}
      <GamePointer
        pointerVisible={pointerVisible}
        pointerPosition={pointerPosition}
        startPointerVisible={startPointerVisible}
        startPointerPosition={startPointerPosition}
        demoPointerVisible={demo.demoPointerVisible}
        demoPointerPosition={demo.demoPointerPosition}
        demoPointerClicking={demo.demoPointerClicking}
      />
        
        {/* Render arrows */}
        {(() => {
          return (countingAnimationActive ? recountArrows : arrows).map(arrow => (
                      <ArrowSegmentComponent
              key={arrow.id}
              segment={arrow}
              isAnimating={animatingArrow === arrow.id}
              container={containerRect}
              countingAnimationActive={countingAnimationActive}
              patternFading={patternFading}
            />
          ));
        })()}
        {/* Interactive stars with click handlers and state-based styling */}
        <InteractiveStarsGrid
          selectedStars={selectedStars}
          showFinalDecision={showFinalDecision}
          savedPatterns={savedPatterns}
          isDemoMode={demo.isDemoMode}
          startPointerVisible={startPointerVisible}
          suggestedStartStar={suggestedStartStar}
          nextStar={nextStar}
          isPatternCompleted={isPatternCompleted}
          countingStarZoomIndex={countingStarZoomIndex}
          demoSequence={demo.demoSequence}
          demoStep={demo.demoStep}
          countingAnimationActive={countingAnimationActive}
          currentCountingIndex={currentCountingIndex}
          containerRect={containerRect}
          patternFading={patternFading}
          inputDisabled={inputDisabled}
          focusedStarIndex={focusedStarIndex}
          setFocusedStarIndex={setFocusedStarIndex}
          onStarClick={handleStarClick}
        />
      {/* Game surface with surface and Shelby astronaut */}
      <GameSurface />
      

      

      
      {/* Pattern completion animation overlay */}
      <PatternCompletionAnimation
        arrows={countingAnimationActive ? [] : arrows}
        container={containerRect}
        isVisible={isPatternCompleted && !countingAnimationActive}
      />
      
      {/* Question panel - only show if not in final decision mode and pattern is actually completed */}
      {!showFinalDecision && selectedStars.length === TOTAL_STARS && isPatternCompleted && (
        <QuestionPanel
          visible={showQuestionPanel}
          onSelect={setSelectedAnswer}
          selected={selectedAnswer}
          onOk={demo.isDemoMode ? () => {} : handleOk}
          disabled={false}
          attemptedWrongAnswers={[]} // Remove wrong answer tracking
          showValidation={showValidation}
          isDemoMode={demo.isDemoMode}
        />
      )}
      
      {/* Saved patterns panel - hide when in final decision mode */}
      {!showFinalDecision && (
        <SavedPatternsPanel
          savedPatterns={savedPatterns}
          starPositions={STAR_POSITIONS}
          containerRect={containerRect}
          newlyAddedPatternIndex={newlyAddedPatternIndex}
          panelGlowing={panelGlowing}
        />
      )}
      
      {/* Final Decision Screen Component */}
      <FinalDecisionScreen
        showFinalDecision={showFinalDecision}
        animatingPatterns={animatingPatterns}
        savedPatterns={savedPatterns}
        yesButtonPressed={yesButtonPressed}
        noButtonPressed={noButtonPressed}
        onFinalDecision={handleFinalDecision}
        onReplayQuestion={() => debugSendAdminMessage(narration.FinalPrompt.role, narration.FinalPrompt.content)}
        debugSendAdminMessage={debugSendAdminMessage}
      />
      
      <style>{`
        @keyframes correctImageAppear {
          0% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.8);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 1;
          }
        }
        
        @keyframes correctImageBounce {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1.3);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.4);
          }
        }
        
        @keyframes correctImageDisappear {
          0% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
      
      {/* Black film overlay for final celebration */}
      {showBlackFilm && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            zIndex: 17,
            pointerEvents: 'none',
          }}
        />
      )}
      
      {/* Correct Image Animation */}
      {correctImagePhase !== 'hidden' && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            zIndex: 19,
            pointerEvents: 'none',
            transform: 'translate(-50%, -50%)',
            animation: correctImagePhase === 'appearing' 
              ? 'correctImageAppear 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)' 
              : correctImagePhase === 'visible' 
              ? 'correctImageBounce 1.5s ease-in-out infinite'
              : 'correctImageDisappear 0.5s ease-in-out',
          }}
        >
          <img
            src={correctImage.src}
            alt="Correct"
            style={{
              width: '200px',
              height: 'auto',
              filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 40px rgba(255, 215, 0, 0.4))',
            }}
          />
        </div>
      )}
      
      {/* Confetti Animation */}
      <ConfettiAnimation 
        visible={showConfetti} 
        onComplete={handleConfettiComplete}
      />

      {/* Caption Display */}
      {(showCaption && captionsEnabled) && <CaptionDisplay message={captionMessage} />}
      
      {/* Accessibility Announcer - Pure observer layer for screen readers */}
      <AccessibilityAnnouncer
        selectedStars={selectedStars}
        nextStar={nextStar}
        isPatternCompleted={isPatternCompleted}
        countingAnimationActive={countingAnimationActive}
        currentCountingIndex={currentCountingIndex}
        showQuestionPanel={showQuestionPanel}
        showFinalDecision={showFinalDecision}
        savedPatterns={savedPatterns}
        suggestedStartStar={suggestedStartStar}
        startPointerVisible={startPointerVisible}
        selectedAnswer={selectedAnswer}
        showValidation={showValidation}
        animatingArrow={animatingArrow}
        arrows={countingAnimationActive ? recountArrows : arrows}
        firstStar={firstStar}
      />
    </main>
  );
}