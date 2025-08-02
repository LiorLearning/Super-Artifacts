import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  getOffsetStarPosition,
  getStarCenterPx,
  calculateArrowPathPx,
  createDebugSendAdminMessage,
  delay
} from '../utils';
import { STAR_POSITIONS, TOTAL_STARS, ARROW_ANIMATION_DURATION, type FixedPattern } from '../constants';
import { 
  COUNTING_STAR_PAUSE, 
  COUNTING_BETWEEN_STARS,
  DEMO_COUNTING_STAR_PAUSE,
  DEMO_COUNTING_BETWEEN_STARS,
  DEMO_START_DELAY,
  DEMO_STEP_DELAY,
  DEMO_POINTER_MOVEMENT_DELAY,
  DEMO_CLICK_DELAY,
  DEMO_OK_BUTTON_DELAY,
  DEMO_POINTER_MOVE_DURATION,
  DEMO_PATTERN_TO_QUESTION_DELAY,
  DEMO_QUESTION_TO_ANSWER_DELAY
} from '../constants/animationSettings';
import type { ArrowSegment } from '../types';
import { sounds } from '../utils/sound';

interface UseDemoModeProps {
  sendAdminMessage: any;
  narration: any;
  containerRect: DOMRect | null;
  selectedStars: number[];
  setSelectedStars: (stars: number[]) => void;
  arrows: ArrowSegment[];
  setArrows: (arrows: ArrowSegment[] | ((prev: ArrowSegment[]) => ArrowSegment[])) => void;
  setAnimatingArrow: (id: string | null) => void;
  setFirstStar: (star: number | null) => void;
  setNextStar: (star: number | null) => void;
  setIsPatternCompleted: (completed: boolean) => void;
  setShowQuestionPanel: (show: boolean) => void;
  setSelectedAnswer: (answer: number | null) => void;
  setShowValidation: (show: boolean) => void;
  setCountingAnimationActive: (active: boolean) => void;
  setCurrentCountingIndex: (index: number) => void;
  setCountingStarZoomIndex: (index: number | null) => void;
  setPointerVisible: (visible: boolean) => void;
  setPointerPosition: (pos: { x: number; y: number }) => void;
  currentPattern: FixedPattern;
  savedPatterns: number[][];
  setSavedPatterns: (patterns: number[][] | ((prev: number[][]) => number[][])) => void;
  showPatternStartingStar: () => void;
  // Add transition effect parameters
  setPatternFading: (fading: boolean) => void;
  setNewlyAddedPatternIndex: (index: number | null) => void;
  setPanelGlowing: (glowing: boolean) => void;
  // Add recount arrows parameter
  setRecountArrows: (arrows: ArrowSegment[] | ((prev: ArrowSegment[]) => ArrowSegment[])) => void;
  // Add captions state
  setShowCaption: (show: boolean) => void;
  setCaptionMessage: (message: string | null) => void;
}

export const useDemoMode = ({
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
  // Add transition effect parameters
  setPatternFading,
  setNewlyAddedPatternIndex,
  setPanelGlowing,
  // Add recount arrows parameter
  setRecountArrows,
  // Add captions state
  setShowCaption,
  setCaptionMessage
}: UseDemoModeProps) => {
  // Demo mode state variables
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [demoStep, setDemoStep] = useState(0);
  const [demoPointerVisible, setDemoPointerVisible] = useState(false);
  const [demoPointerPosition, setDemoPointerPosition] = useState({ x: 0, y: 0 });
  const [demoSequence, setDemoSequence] = useState<number[]>([]);
  const [demoPointerClicking, setDemoPointerClicking] = useState(false);
  const [firstDemoClickMade, setFirstDemoClickMade] = useState(false);
  const [skipUsed, setSkipUsed] = useState(false);
  const [demoProgressedBeyondPatternCreation, setDemoProgressedBeyondPatternCreation] = useState(false);

  // Add ref to track and cancel counting animation
  const countingAnimationRef = useRef<{ cancelled: boolean }>({ cancelled: false });
  
  // Add ref to prevent pattern completion when skipping
  const skipInProgressRef = useRef<boolean>(false);
  
  // Add ref to track all scheduled timeouts for cancellation
  const scheduledTimeoutsRef = useRef<(NodeJS.Timeout | number)[]>([]);

  // Use imported debug helper function
  const debugSendAdminMessage = createDebugSendAdminMessage(sendAdminMessage);

  // Helper function to schedule timeouts and track them for cancellation
  const scheduleTimeout = (callback: () => void, delay: number): NodeJS.Timeout | number => {
    const timeoutId = setTimeout(callback, delay);
    scheduledTimeoutsRef.current.push(timeoutId);
    return timeoutId;
  };

  // Helper function to clear all scheduled timeouts
  const clearAllScheduledTimeouts = () => {
    scheduledTimeoutsRef.current.forEach(timeoutId => {
      clearTimeout(timeoutId);
    });
    scheduledTimeoutsRef.current = [];
  };

  const startDemoAnimation = () => {
    console.log('DEMO: startDemoAnimation called', { containerRect: !!containerRect });
    if (!containerRect) {
      console.error('DEMO: No containerRect available');
      return;
    }
    
    // Reset counting animation cancelled flag
    countingAnimationRef.current.cancelled = false;
    
    // Play demo start narration with captions
    console.log('DEMO: Calling sendAdminMessage for DemoStart narration');
    const startMessage = narration.DemoStart.content;
    setShowCaption(true);
    debugSendAdminMessage(narration.DemoStart.role, startMessage, () => {
      setShowCaption(false);
      console.log('DEMO: DemoStart narration onComplete callback triggered');
      // Use a simple demo sequence that's completely different from user patterns
      // Demo uses simple sequential order: 0,1,2,3,4,5,6,7 for clarity
      const sequence = [0, 1, 2, 3, 4, 5, 6, 7]; // Simple left-to-right, top-to-bottom order
      console.log('DEMO: Generated sequence:', sequence);
      
      // Reset all demo state
      setDemoSequence(sequence);
      setDemoStep(0);
      setDemoPointerVisible(true);
      setFirstDemoClickMade(false); // Reset first click tracking
      setSelectedStars([]);
      setArrows([]);
      setFirstStar(null);
      setNextStar(null);
      setIsPatternCompleted(false);
      
      console.log('DEMO: Starting with first star:', sequence[0]);
      
      // Play pattern creation narration with captions
      console.log('DEMO: Calling sendAdminMessage for DemoPatternCreation narration');
      const patternMessage = narration.DemoPatternCreation.content;
      setShowCaption(true);
      debugSendAdminMessage(narration.DemoPatternCreation.role, patternMessage, () => {
        setShowCaption(false);
        console.log('DEMO: DemoPatternCreation narration onComplete callback triggered');
        // Start with first star
        animateDemoStep(sequence, 0, []);
      });
      setCaptionMessage(patternMessage);
    });
    setCaptionMessage(startMessage);
  };

  const animateDemoStep = (sequence: number[], stepIndex: number, currentSelectedStars: number[]) => {
    console.log(`DEMO: animateDemoStep called - step ${stepIndex}, star ${sequence[stepIndex]}, selected: [${currentSelectedStars.join(',')}]`);
    
    if (!containerRect || stepIndex >= sequence.length) {
      console.error('DEMO: Invalid step or no containerRect', { containerRect: !!containerRect, stepIndex, sequenceLength: sequence.length });
      return;
    }
    
    const starIndex = sequence[stepIndex];
    const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
    const px = getStarCenterPx(starPos, containerRect);
    
    console.log(`DEMO: Moving pointer to star ${starIndex} at position (${px.x}, ${px.y})`);
    
    // Calculate pointer position
    const POINTER_WIDTH = 80;
    const POINTER_HEIGHT = 80;
    const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
    const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
    
    // Move pointer to star instantly for ultra-fast demo mode
    setDemoPointerPosition({
      x: px.x - TIP_OFFSET_X,
      y: px.y - TIP_OFFSET_Y
    });
    
    // Wait for pointer movement to complete, then simulate click
    scheduleTimeout(() => {
      console.log(`DEMO: About to simulate click on star ${starIndex}`);
      triggerPointerClick(); // Add click animation
      sounds.click(); // Play click sound
      simulateDemoClick(starIndex, sequence, stepIndex, currentSelectedStars);
    }, DEMO_CLICK_DELAY); // Synchronized with pointer movement duration for smooth demo flow
  };

  const simulateDemoClick = (starIndex: number, sequence: number[], stepIndex: number, currentSelectedStars: number[]) => {
    // Simulate the star click logic
    let newSelectedStars: number[];
    
    console.log(`Demo click: star ${starIndex}, step ${stepIndex}/${sequence.length - 1}, sequence:`, sequence);
    
    if (stepIndex === 0) {
      // First star - enable skip demo button
      setFirstDemoClickMade(true);
      setFirstStar(starIndex);
      newSelectedStars = [starIndex];
      setSelectedStars(newSelectedStars);
      
      // Play individual star count narration with captions
      const message = narration.DemoStarClickOne.content;
      setShowCaption(true);
      sendAdminMessage(narration.DemoStarClickOne.role, message, () => {
        setShowCaption(false);
      });
      setCaptionMessage(message);
      
      if (sequence.length > 1) {
        const next = sequence[1];
        setNextStar(next);
        
        // Draw arrow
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
        scheduleTimeout(() => setAnimatingArrow(null), ARROW_ANIMATION_DURATION);
      }
    } else {
      // Subsequent stars
      newSelectedStars = [...currentSelectedStars, starIndex];
      setSelectedStars(newSelectedStars);
      
      // Play individual star count narration based on count with captions
      const starCount = newSelectedStars.length;
      const narrationKey = `DemoStarClick${starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      const message = narration[narrationKey].content;
      setShowCaption(true);
      
      // Check if this is the last star (all stars selected)
      if (newSelectedStars.length === 8) {
        console.log('DEMO: Last star reached! Pattern completed without closing loop...', { 
          starIndex, 
          newSelectedStars: newSelectedStars.length,
          sequence: sequence
        });
        
        // Last star - mark pattern as completed without closing the loop
        setNextStar(null);
        
        // Wait for "Eight!" narration to complete before proceeding to pattern completion
        sendAdminMessage(narration[narrationKey].role, message, () => {
          setShowCaption(false);
          
          // Now proceed with pattern completion after "Eight!" narration completes
          scheduleTimeout(() => {
            console.log('DEMO: Setting pattern completed!');
            setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })));
            setIsPatternCompleted(true);
            setDemoPointerVisible(false);
            
            // Mark that demo has progressed beyond pattern creation phase
            setDemoProgressedBeyondPatternCreation(true);
            
            // Play pattern completion sound
            sounds.complete();
          }, 300); // Small buffer after "Eight!" narration completes
        });
        setCaptionMessage(message);
        return; // Don't continue to next step for last star
      } else {
        // For non-final stars, use the original callback logic
        sendAdminMessage(narration[narrationKey].role, message, () => {
          setShowCaption(false);
        });
        setCaptionMessage(message);
        
        // More stars to go
        const next = sequence[stepIndex + 1];
        setNextStar(next);
        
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
        scheduleTimeout(() => setAnimatingArrow(null), 800);
      }
    }
    
    // Continue to next step (only if not the last star)
    if (newSelectedStars.length < TOTAL_STARS) {
      scheduleTimeout(() => {
        setDemoStep(stepIndex + 1);
        animateDemoStep(sequence, stepIndex + 1, newSelectedStars);
      }, DEMO_STEP_DELAY); // Increased from 1200ms to 2000ms to allow narration to complete
    }
  };

  const moveDemoPointerToAnswer8 = () => {
    console.log('DEMO: Moving pointer to answer 8...');
    
    // Wait a bit for the question panel to fully render
    setTimeout(() => {
      // Find the "8" button in the DOM with multiple fallback strategies
      const button8 = Array.from(document.querySelectorAll('button')).find(btn => {
        const text = btn.textContent?.trim();
        const ariaLabel = btn.getAttribute('aria-label');
        const dataAttr = btn.getAttribute('data-number-button');
        
        return (text === '8' && ariaLabel?.includes('Answer 8')) ||
               (text === '8' && dataAttr === '8') ||
               (text === '8' && btn.closest('[style*="zIndex: 1"]')); // Question panel button
      }) as HTMLButtonElement;
      
      if (button8) {
        const rect = button8.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        console.log('DEMO: Found button 8 at position:', { centerX, centerY, rect });
        
        // Position demo pointer at button 8
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80;
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
        
        setDemoPointerVisible(true);
        setDemoPointerPosition({
          x: centerX - TIP_OFFSET_X,
          y: centerY - TIP_OFFSET_Y
        });
        
        console.log('DEMO: Pointer positioned at button 8:', { 
          x: centerX - TIP_OFFSET_X, 
          y: centerY - TIP_OFFSET_Y,
          visible: true,
          buttonRect: rect
        });
        
        // After pointer movement completes, simulate clicking the "8" button
        setTimeout(() => {
          console.log('DEMO: Clicking button 8');
          triggerPointerClick(); // Add click animation
          sounds.click(); // Play click sound
          setSelectedAnswer(8);
          
          // Play correct answer narration with captions
          const message = narration.DemoCorrectAnswer.content;
          setShowCaption(true);
          sendAdminMessage(narration.DemoCorrectAnswer.role, message, () => {
            setShowCaption(false);
            // Immediate transition to OK button for smooth flow
            setTimeout(() => {
              // Play OK button prompt narration before moving pointer with captions
              const promptMessage = narration.DemoOkButtonPrompt.content;
              setShowCaption(true);
              sendAdminMessage(narration.DemoOkButtonPrompt.role, promptMessage, () => {
                setShowCaption(false);
                moveDemoPointerToOkButton();
              });
            }, DEMO_OK_BUTTON_DELAY); // Minimized delay for smooth demo flow
          });
          setCaptionMessage(message);
        }, DEMO_POINTER_MOVE_DURATION + 50); // Wait for pointer movement + small buffer
      } else {
        console.error('DEMO: Could not find button 8 in DOM');
        // Fallback to just selecting the answer without pointer movement
        triggerPointerClick(); // Add click animation even in fallback
        sounds.click(); // Play click sound
        setSelectedAnswer(8);
        
        // Play correct answer narration with captions
        const message = narration.DemoCorrectAnswer.content;
        setShowCaption(true);
        sendAdminMessage(narration.DemoCorrectAnswer.role, message, () => {
          setShowCaption(false);
          setTimeout(() => {
            // Play OK button prompt narration before moving pointer with captions
            const promptMessage = narration.DemoOkButtonPrompt.content;
            setShowCaption(true);
            sendAdminMessage(narration.DemoOkButtonPrompt.role, promptMessage, () => {
              setShowCaption(false);
              moveDemoPointerToOkButton();
            });
          }, DEMO_OK_BUTTON_DELAY); // Minimized delay for smooth demo flow
        });
        setCaptionMessage(message);
      }
    }, DEMO_START_DELAY); // Wait for panel to render
  };

  const moveDemoPointerToOkButton = () => {
    console.log('DEMO: Moving pointer to OK button...');
    
    // Wait a bit for the selection to take effect
    setTimeout(() => {
      // Find the OK button in the DOM
      const okButton = Array.from(document.querySelectorAll('button')).find(btn => {
        const img = btn.querySelector('img');
        return img && img.alt === 'OK';
      }) as HTMLButtonElement;
      
      if (okButton) {
        const rect = okButton.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        console.log('DEMO: Found OK button at position:', { centerX, centerY, rect });
        
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80;
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4;
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4;
        
        setDemoPointerPosition({
          x: centerX - TIP_OFFSET_X,
          y: centerY - TIP_OFFSET_Y
        });
        
        console.log('DEMO: Pointer positioned at OK button:', { x: centerX - TIP_OFFSET_X, y: centerY - TIP_OFFSET_Y });
        
        // After pointer movement, simulate clicking OK with visual press effect
        setTimeout(() => {
          console.log('DEMO: Pressing OK button');
          triggerPointerClick(); // Add click animation
          
          // Simulate mousedown to show button press effect
          const mouseDownEvent = new MouseEvent('mousedown', { bubbles: true });
          okButton.dispatchEvent(mouseDownEvent);
          
          // Wait a bit to show the pressed state, then release and click
          setTimeout(() => {
            console.log('DEMO: Releasing and clicking OK button');
            const mouseUpEvent = new MouseEvent('mouseup', { bubbles: true });
            okButton.dispatchEvent(mouseUpEvent);
            
            // Actually trigger the demo OK handler
            sounds.click(); // Play click sound
            handleDemoOk();
          }, 300); // Show pressed state for 300ms
        }, DEMO_POINTER_MOVE_DURATION + 50); // Wait for pointer movement + small buffer
      } else {
        console.error('DEMO: Could not find OK button in DOM');
        // Fallback to just clicking OK without pointer movement
        sounds.click(); // Play click sound
        handleDemoOk();
      }
    }, DEMO_START_DELAY); // Wait for selection to take effect
  };

  // Helper function to trigger pointer click animation
  const triggerPointerClick = () => {
    setDemoPointerClicking(true);
          setTimeout(() => setDemoPointerClicking(false), DEMO_CLICK_DELAY);
  };

  // Skip demo function - instantly transition to "first pattern saved" state
  const skipDemo = () => {
    if (!isDemoMode || skipUsed) return;
    
    console.log('DEMO: Skipping demo...');
    
    // CRITICAL: Mark skip as used to prevent reuse
    setSkipUsed(true);
    
    // CRITICAL: Clear all scheduled timeouts to stop animations immediately
    clearAllScheduledTimeouts();
    
    // CRITICAL: Set skip flag to prevent pattern completion logic
    skipInProgressRef.current = true;
    
    // CRITICAL: Cancel any running counting animation
    countingAnimationRef.current.cancelled = true;
    
    // CRITICAL: Reset ALL demo state variables to stop animation completely
    setDemoStep(0);
    setDemoSequence([]);
    setDemoPointerVisible(false);
    setDemoPointerClicking(false);
    setDemoPointerPosition({ x: 0, y: 0 });
    setFirstDemoClickMade(false); // Reset first click tracking
    
    // IMPORTANT: Exit demo mode FIRST to prevent any demo continuations
    setIsDemoMode(false);
    
    // Set up the demo pattern completion state
    const demoSequence = [0, 1, 2, 3, 4, 5, 6, 7]; // Simple sequential order used in demo
    setSelectedStars(demoSequence);
    
    // Set up completed pattern arrows (all completed, no active ones)
    if (containerRect) {
      const completedArrows: ArrowSegment[] = [];
      
      // Create arrows for the demo sequence
      for (let i = 0; i < demoSequence.length; i++) {
        const fromStar = demoSequence[i];
        const toStar = demoSequence[(i + 1) % demoSequence.length]; // Connect last to first
        
        const path = calculateArrowPathPx(
          getOffsetStarPosition(STAR_POSITIONS[fromStar]),
          getOffsetStarPosition(STAR_POSITIONS[toStar]),
          containerRect
        );
        
        completedArrows.push({
          id: `skip-arrow-${fromStar}-${toStar}`,
          fromStar,
          toStar,
          isActive: false,
          isCompleted: true,
          path,
        });
      }
      
      setArrows(completedArrows);
    }
    
    // Set star pattern state without triggering pattern completion
    setFirstStar(demoSequence[0]);
    setNextStar(null);
    setAnimatingArrow(null);
    
    // Ensure no question/validation states are active
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
    setCountingAnimationActive(false);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(false);
    
    // CRITICAL: Do NOT set isPatternCompleted(true) - bypass the question flow entirely
    
    // Save the demo pattern directly (this is the core of savePatternAndReset logic)
    const newSavedPatterns = [...savedPatterns, demoSequence];
    setSavedPatterns(newSavedPatterns);
    
    // Start pattern fade animation immediately
    setPatternFading(true);
    
    // Play step complete sound and trigger visual effects
    sounds.stepComplete();
    const newPatternIndex = newSavedPatterns.length - 1;
    setNewlyAddedPatternIndex(newPatternIndex);
    setPanelGlowing(true);
    
    // Play the demo-specific "first pattern saved" narration
    const narrationText = "Great work! First pattern saved. Now you can try on your own!";
    
    // Play narration and wait for it to complete before resetting with captions
    const progressMessage = narrationText;
    setShowCaption(true);
    sendAdminMessage(narration.ProgressUpdate.role, progressMessage, () => {
      setShowCaption(false);
      // Narration completed - now proceed with demo reset
      proceedWithDemoReset();
    });
    setCaptionMessage(progressMessage);
  };

  const handleDemoOk = () => {
    // Hide demo pointer and show validation
    setDemoPointerVisible(false);
    setShowValidation(true);
    
    setTimeout(() => {
      setShowValidation(false);
      
      // Play recounting start narration, then count, then end demo with captions
      const recountMessage = narration.DemoRecountingStart.content;
      setShowCaption(true);
      sendAdminMessage(narration.DemoRecountingStart.role, recountMessage, () => {
        setShowCaption(false);
        // Start counting animation and wait for it to complete
        startDemoCountingAnimation(() => {
          // Counting animation completed, now play demo end narration with captions
          const endMessage = narration.DemoEnd.content;
          setShowCaption(true);
          sendAdminMessage(narration.DemoEnd.role, endMessage, () => {
            setShowCaption(false);
            // Apply transition effects like normal mode
            setIsPatternCompleted(false);
            setShowQuestionPanel(false);
            setSelectedAnswer(null);
            setShowValidation(false);
            
            // Save the demo pattern with transition effects
            const newSavedPatterns = [...savedPatterns, selectedStars];
            setSavedPatterns(newSavedPatterns);
            
            // Start pattern fade animation immediately
            setPatternFading(true);
            
            // Play step complete sound and trigger visual effects
            sounds.stepComplete();
            const newPatternIndex = newSavedPatterns.length - 1;
            setNewlyAddedPatternIndex(newPatternIndex);
            setPanelGlowing(true);
            
            // Play step completion narration
            let narrationText = "Great work! First pattern saved. Now you can try on your own!";
            
            // Play narration and wait for it to complete before resetting with captions
            const progressMessage = narrationText;
            setShowCaption(true);
            sendAdminMessage(narration.ProgressUpdate.role, progressMessage, () => {
              setShowCaption(false);
              // Narration completed - now proceed with demo reset
              proceedWithDemoReset();
            });
            setCaptionMessage(progressMessage);
            
            // Trigger visual effects cleanup (independent of narration)
            triggerDemoVisualEffectsCleanup();
          });
        });
      });
    }, 1500);
  };

  // Helper function to handle demo reset after narration completes
  const proceedWithDemoReset = () => {
    // Clear pattern fade state
    setPatternFading(false);
    
    setTimeout(() => {
      // Reset for normal gameplay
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
      
      // Exit demo mode
      setIsDemoMode(false);
      setFirstDemoClickMade(false); // Reset first click tracking
      
      // CRITICAL: Reset skip flag so normal pattern completion works
      skipInProgressRef.current = false;
      
      // Start normal gameplay
      setTimeout(() => {
        showPatternStartingStar();
      }, 1000);
    }, 500); // Small delay to let fade complete
  };

  // Trigger visual effects cleanup for demo (called alongside proceedWithDemoReset)
  const triggerDemoVisualEffectsCleanup = () => {
    // Clear visual effects after animations complete
    setTimeout(() => {
      setPanelGlowing(false);
    }, 1000); // Panel glow duration
    
    setTimeout(() => {
      setNewlyAddedPatternIndex(null);
    }, 3000); // Pulse animation duration
  };

  // Function to start the sequential star counting animation with individual demo recount narrations
  const startDemoCountingAnimation = (onComplete?: () => void) => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    
    // Clear recount arrows at the start
    setRecountArrows([]);
    
    // Start with the first star immediately (no pre-recorded sentence)
    const animateNextStar = (index: number) => {
      if (countingAnimationRef.current.cancelled) {
        console.log('DEMO: Counting animation cancelled.');
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        setRecountArrows([]);
        if (onComplete) {
          onComplete();
        }
        return;
      }

      if (index >= selectedStars.length) {
        // Animation complete
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        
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
        
        // Calibration constants - adjust these to match your pointer image
        const POINTER_WIDTH = 80;
        const POINTER_HEIGHT = 80; // Estimate based on aspect ratio
        const TIP_OFFSET_X = POINTER_WIDTH * 0.4; // Where the tip is horizontally (80% from left)
        const TIP_OFFSET_Y = POINTER_HEIGHT * 0.4; // Where the tip is vertically (90% from top)
        
        setPointerPosition({ 
          x: px.x - TIP_OFFSET_X, // Position so tip points to star center
          y: px.y - TIP_OFFSET_Y  // Position so tip points to star center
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
            id: `demo-hook-recount-arrow-${fromStarIndex}-${toStarIndex}`,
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
        scheduleTimeout(() => {
          setCountingStarZoomIndex(null);
          scheduleTimeout(() => animateNextStar(index + 1), DEMO_COUNTING_BETWEEN_STARS); // Brief pause between stars
        }, DEMO_COUNTING_STAR_PAUSE); // Small delay after narration completes - demo speed
      });
      setCaptionMessage(message);
    };
    
    animateNextStar(0);
  };

  // Add ref to prevent multiple demo starts
  const hasStartedDemoRef = useRef(false);

  // Start demo animation when component is ready
  useEffect(() => {
    if (isDemoMode && containerRect && selectedStars.length === 0 && !demoPointerVisible && !hasStartedDemoRef.current) {
      hasStartedDemoRef.current = true;
      console.log('DEMO: Starting demo animation...');
      setTimeout(() => {
        startDemoAnimation();
      }, DEMO_START_DELAY); // Give some time for everything to load
    }
  }, [isDemoMode, containerRect, selectedStars.length, demoPointerVisible]);

  // Reset demo start ref when demo mode changes
  useEffect(() => {
    hasStartedDemoRef.current = false;
  }, [isDemoMode]);

  return {
    isDemoMode,
    demoPointerVisible,
    demoPointerPosition,
    demoPointerClicking,
    demoSequence,
    demoStep,
    moveDemoPointerToAnswer8,
    setIsDemoMode,
    skipDemo,
    skipInProgress: skipInProgressRef.current,
    firstDemoClickMade,
    skipUsed,
    demoProgressedBeyondPatternCreation
  };
}; 