import { useState, useCallback } from 'react';
import { sounds } from '../utils/sound';
import { getPatternForIteration } from '../constants';
import type { FixedPattern } from '../constants';

interface UseGameProgressProps {
  narration: any;
  sendAdminMessage: any;
  setShowCaption: (show: boolean) => void;
  setCaptionMessage: (message: string | null) => void;
  setGameState: (state: any) => void;
}

export const useGameProgress = ({
  narration,
  sendAdminMessage,
  setShowCaption,
  setCaptionMessage,
  setGameState
}: UseGameProgressProps) => {
  const [savedPatterns, setSavedPatterns] = useState<number[][]>([]);
  const [currentPattern, setCurrentPattern] = useState<FixedPattern>(getPatternForIteration(0));
  
  // Final decision mode states
  const [showFinalDecision, setShowFinalDecision] = useState(false);
  const [animatingPatterns, setAnimatingPatterns] = useState(false);
  
  // Final celebration states
  const [showThumbsUp, setShowThumbsUp] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showBlackFilm, setShowBlackFilm] = useState(false);
  const [correctImagePhase, setCorrectImagePhase] = useState<'hidden' | 'appearing' | 'visible' | 'disappearing'>('hidden');
  const [yesButtonPressed, setYesButtonPressed] = useState(false);
  const [noButtonPressed, setNoButtonPressed] = useState(false);

  const savePatternAndReset = useCallback((selectedStars: number[], onComplete: () => void) => {
    const newSavedPatterns = [...savedPatterns, selectedStars];
    setSavedPatterns(newSavedPatterns);
    
    // Play step completion narration based on progress
    const patternCount = newSavedPatterns.length;
    let narrationText = "";
    if (patternCount === 1) {
      narrationText = "Great work! Pattern saved. Let's create another one!";
    } else if (patternCount === 2) {
      narrationText = "Excellent! Two patterns saved. One more to go!";
    } else if (patternCount === 3) {
      narrationText = "Perfect! All three patterns saved!";
    }
    
    const message = narrationText;
    setShowCaption(true);
    sendAdminMessage(narration.ProgressUpdate.role, message, () => {
      setShowCaption(false);
      onComplete();
    });
    setCaptionMessage(message);
  }, [savedPatterns, narration, sendAdminMessage, setShowCaption, setCaptionMessage]);

  const proceedWithPatternReset = useCallback((newSavedPatterns: number[][], onReset: () => void) => {
    // Check if we've completed 3 patterns
    if (newSavedPatterns.length >= 3) {
      // Start the final decision flow
      setTimeout(() => {
        onReset();
        setAnimatingPatterns(true);
        setTimeout(() => {
          setShowFinalDecision(true);
          
          // Play final intro narration, then final prompt narration
          const introMessage = narration.FinalIntro.content;
          setShowCaption(true);
          sendAdminMessage(narration.FinalIntro.role, introMessage, () => {
            setShowCaption(false);
            // Wait for intro to complete, then play final prompt narration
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
        }, 2000);
      }, 500);
    } else {
      // Advance to next pattern and reset
      const nextPattern = getPatternForIteration(newSavedPatterns.length);
      setCurrentPattern(nextPattern);
      
      setTimeout(() => {
        onReset();
      }, 500);
    }
  }, [narration, sendAdminMessage, setShowCaption, setCaptionMessage]);

  const handleFinalDecision = useCallback((choice: 'yes' | 'no') => {
    sounds.click();
    
    if (choice === 'yes') {
      sounds.correct();
      setYesButtonPressed(true);
      setTimeout(() => setYesButtonPressed(false), 200);
      
      setShowBlackFilm(true);
      setShowThumbsUp(true);
      setShowConfetti(true);
      
      const message = narration.FinalCorrectFeedback.content;
      setShowCaption(true);
      sendAdminMessage(narration.FinalCorrectFeedback.role, message, () => {
        setShowCaption(false);
        setGameState({ screen: 'first' });
      });
      setCaptionMessage(message);
    } else {
      setNoButtonPressed(true);
      setTimeout(() => setNoButtonPressed(false), 200);
      
      const message = narration.FinalIncorrectFeedback.content;
      setShowCaption(true);
      sendAdminMessage(narration.FinalIncorrectFeedback.role, message, () => {
        setShowCaption(false);
        setGameState({ screen: 'first' });
      });
      setCaptionMessage(message);
    }
  }, [narration, sendAdminMessage, setShowCaption, setCaptionMessage, setGameState]);

  const handleConfettiComplete = useCallback(() => {
    setShowThumbsUp(false);
    setShowConfetti(false);
    setShowBlackFilm(false);
  }, []);

  const handleThumbsUpComplete = useCallback(() => {
    setShowThumbsUp(false);
  }, []);

  const resetGameProgress = useCallback(() => {
    setSavedPatterns([]);
    setCurrentPattern(getPatternForIteration(0));
    setShowFinalDecision(false);
    setAnimatingPatterns(false);
    setShowThumbsUp(false);
    setShowConfetti(false);
    setShowBlackFilm(false);
    setCorrectImagePhase('hidden');
    setYesButtonPressed(false);
    setNoButtonPressed(false);
  }, []);

  return {
    // Pattern management
    savedPatterns,
    setSavedPatterns,
    currentPattern,
    setCurrentPattern,
    
    // Final decision states
    showFinalDecision,
    setShowFinalDecision,
    animatingPatterns,
    setAnimatingPatterns,
    
    // Celebration states
    showThumbsUp,
    setShowThumbsUp,
    showConfetti,
    setShowConfetti,
    showBlackFilm,
    setShowBlackFilm,
    correctImagePhase,
    setCorrectImagePhase,
    yesButtonPressed,
    setYesButtonPressed,
    noButtonPressed,
    setNoButtonPressed,
    
    // Methods
    savePatternAndReset,
    proceedWithPatternReset,
    handleFinalDecision,
    handleConfettiComplete,
    handleThumbsUpComplete,
    resetGameProgress
  };
}; 