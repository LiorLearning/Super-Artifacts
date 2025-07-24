import React, { useEffect, useState, useRef } from 'react';
import { AssertiveLiveRegion, PoliteLiveRegion } from './LiveRegion';
import {
  GameStateSnapshot,
  getCountingAnnouncementText,
  getPatternCompletionAnnouncement,
  getQuestionModeAnnouncement,
  getSavedPatternAnnouncement,
  getFinalDecisionAnnouncement,
  getPatternProgressDescription
} from '../../utils/accessibility';

export interface AccessibilityAnnouncerProps {
  // Read-only props from existing game state
  selectedStars: number[];
  nextStar: number | null;
  isPatternCompleted: boolean;
  countingAnimationActive: boolean;
  currentCountingIndex: number;
  showQuestionPanel: boolean;
  showFinalDecision: boolean;
  savedPatterns: number[][];
  suggestedStartStar: number | null;
  startPointerVisible: boolean;
  selectedAnswer: number | null;
  showValidation: boolean;
}

/**
 * AccessibilityAnnouncer - Pure observer component that watches game state 
 * and makes appropriate announcements to screen readers.
 * 
 * This component NEVER modifies game state - it only reads and announces.
 */
export function AccessibilityAnnouncer({
  selectedStars,
  nextStar,
  isPatternCompleted,
  countingAnimationActive,
  currentCountingIndex,
  showQuestionPanel,
  showFinalDecision,
  savedPatterns,
  suggestedStartStar,
  startPointerVisible,
  selectedAnswer,
  showValidation
}: AccessibilityAnnouncerProps) {
  // State for managing announcements
  const [urgentAnnouncement, setUrgentAnnouncement] = useState('');
  const [informationalAnnouncement, setInformationalAnnouncement] = useState('');
  
  // Refs to track previous values to detect changes
  const prevSelectedStarsLength = useRef(selectedStars.length);
  const prevCountingIndex = useRef(currentCountingIndex);
  const prevShowQuestionPanel = useRef(showQuestionPanel);
  const prevShowFinalDecision = useRef(showFinalDecision);
  const prevSavedPatternsLength = useRef(savedPatterns.length);
  const prevIsPatternCompleted = useRef(isPatternCompleted);
  const prevSelectedAnswer = useRef(selectedAnswer);
  const prevShowValidation = useRef(showValidation);

  // Watch for star selection changes
  useEffect(() => {
    const currentLength = selectedStars.length;
    const prevLength = prevSelectedStarsLength.current;
    
    if (currentLength > prevLength && currentLength > 0) {
      // New star was selected
      const progressDesc = getPatternProgressDescription({
        selectedStars,
        nextStar,
        isPatternCompleted,
        countingAnimationActive,
        currentCountingIndex,
        showQuestionPanel,
        showFinalDecision,
        savedPatterns,
        suggestedStartStar,
        startPointerVisible
      });
      
      if (currentLength === 1) {
        setInformationalAnnouncement(`Star 1 selected`);
      } else if (currentLength === 8) {
        setInformationalAnnouncement(`Star 8 selected. Pattern complete`);
      } else {
        setInformationalAnnouncement(`Star ${currentLength} selected`);
      }
    }
    
    prevSelectedStarsLength.current = currentLength;
  }, [selectedStars.length]);

  // Watch for pattern completion
  useEffect(() => {
    if (isPatternCompleted && !prevIsPatternCompleted.current && selectedStars.length === 8) {
      setUrgentAnnouncement(getPatternCompletionAnnouncement(selectedStars.length));
    }
    prevIsPatternCompleted.current = isPatternCompleted;
  }, [isPatternCompleted, selectedStars.length]);

  // Watch for counting animation changes
  useEffect(() => {
    if (countingAnimationActive && currentCountingIndex > 0) {
      const prevIndex = prevCountingIndex.current;
      
      if (currentCountingIndex !== prevIndex) {
        const announcement = getCountingAnnouncementText(currentCountingIndex);
        setInformationalAnnouncement(announcement);
      }
    }
    
    prevCountingIndex.current = currentCountingIndex;
  }, [countingAnimationActive, currentCountingIndex]);

  // Watch for question panel appearance
  useEffect(() => {
    if (showQuestionPanel && !prevShowQuestionPanel.current) {
      setUrgentAnnouncement(getQuestionModeAnnouncement());
    }
    prevShowQuestionPanel.current = showQuestionPanel;
  }, [showQuestionPanel]);

  // Watch for final decision mode
  useEffect(() => {
    if (showFinalDecision && !prevShowFinalDecision.current) {
      setUrgentAnnouncement(getFinalDecisionAnnouncement());
    }
    prevShowFinalDecision.current = showFinalDecision;
  }, [showFinalDecision]);

  // Watch for saved patterns
  useEffect(() => {
    const currentSavedLength = savedPatterns.length;
    const prevSavedLength = prevSavedPatternsLength.current;
    
    if (currentSavedLength > prevSavedLength) {
      const announcement = getSavedPatternAnnouncement(currentSavedLength);
      setUrgentAnnouncement(announcement);
    }
    
    prevSavedPatternsLength.current = currentSavedLength;
  }, [savedPatterns.length]);

  // Watch for answer selection in question panel
  useEffect(() => {
    if (showQuestionPanel && selectedAnswer !== null && selectedAnswer !== prevSelectedAnswer.current) {
      setInformationalAnnouncement(`${selectedAnswer} selected`);
    }
    prevSelectedAnswer.current = selectedAnswer;
  }, [selectedAnswer, showQuestionPanel]);

  // Watch for answer validation
  useEffect(() => {
    if (showValidation && !prevShowValidation.current && selectedAnswer !== null) {
      const isCorrect = selectedAnswer === 8;
      const announcement = isCorrect 
        ? `Correct! ${selectedAnswer}`
        : `Incorrect. Try again`;
      setUrgentAnnouncement(announcement);
    }
    prevShowValidation.current = showValidation;
  }, [showValidation, selectedAnswer]);

  // Clear announcements after they're made
  useEffect(() => {
    if (urgentAnnouncement) {
      const timer = setTimeout(() => setUrgentAnnouncement(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [urgentAnnouncement]);

  useEffect(() => {
    if (informationalAnnouncement) {
      const timer = setTimeout(() => setInformationalAnnouncement(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [informationalAnnouncement]);

  return (
    <>
      {/* Urgent announcements that interrupt current speech */}
      {urgentAnnouncement && (
        <AssertiveLiveRegion 
          message={urgentAnnouncement}
          id="counting-stars-urgent-announcements"
        />
      )}
      
      {/* Informational announcements that wait for current speech to finish */}
      {informationalAnnouncement && (
        <PoliteLiveRegion 
          message={informationalAnnouncement}
          id="counting-stars-info-announcements"
        />
      )}
    </>
  );
} 