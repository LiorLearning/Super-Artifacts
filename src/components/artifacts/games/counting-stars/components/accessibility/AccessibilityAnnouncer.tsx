import React, { useEffect, useState, useRef } from 'react';
import { AssertiveLiveRegion, AlertRegion } from './LiveRegion';
import {
  GameStateSnapshot,
  getCountingAnnouncementText,
  getPatternCompletionAnnouncement,
  getQuestionModeAnnouncement,
  getSavedPatternAnnouncement,
  getFinalDecisionAnnouncement,
  getPatternProgressDescription,
  getArrowDrawingAnnouncement,
  getCountingStartAnnouncement,
  getCountingEndAnnouncement,
  getNewPatternStartAnnouncement,
  getAnswerValidationAnnouncement,
  getPatternSaveProgressAnnouncement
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
  // New props for tracking animations
  animatingArrow: string | null;
  arrows: any[];
  firstStar: number | null;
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
  showValidation,
  animatingArrow,
  arrows,
  firstStar
}: AccessibilityAnnouncerProps) {
  // State for managing different types of announcements
  const [urgentAnnouncement, setUrgentAnnouncement] = useState('');
  const [criticalAlert, setCriticalAlert] = useState('');
  
  // Refs to track previous values to detect changes
  const prevSelectedStarsLength = useRef(selectedStars.length);
  const prevCountingIndex = useRef(currentCountingIndex);
  const prevCountingAnimationActive = useRef(countingAnimationActive);
  const prevShowQuestionPanel = useRef(showQuestionPanel);
  const prevShowFinalDecision = useRef(showFinalDecision);
  const prevSavedPatternsLength = useRef(savedPatterns.length);
  const prevIsPatternCompleted = useRef(isPatternCompleted);
  const prevSelectedAnswer = useRef(selectedAnswer);
  const prevShowValidation = useRef(showValidation);
  const prevAnimatingArrow = useRef(animatingArrow);
  const prevStartPointerVisible = useRef(startPointerVisible);

  // Watch for star selection changes
  useEffect(() => {
    const currentLength = selectedStars.length;
    const prevLength = prevSelectedStarsLength.current;
    
    if (currentLength > prevLength && currentLength > 0) {
      if (currentLength === 1) {
        setUrgentAnnouncement(`Star 1 selected`);
      } else if (currentLength === 8) {
        setUrgentAnnouncement(`Star 8 selected`);
      } else {
        setUrgentAnnouncement(`Star ${currentLength} selected`);
      }
    }
    
    prevSelectedStarsLength.current = currentLength;
  }, [selectedStars.length]);

  // Watch for pattern completion - use critical alert
  useEffect(() => {
    if (isPatternCompleted && !prevIsPatternCompleted.current && selectedStars.length === 8) {
      const announcement = getPatternCompletionAnnouncement(selectedStars.length);
      console.log('🔊 CRITICAL ALERT: Pattern completed -', announcement);
      setCriticalAlert(announcement);
    }
    prevIsPatternCompleted.current = isPatternCompleted;
  }, [isPatternCompleted, selectedStars.length]);

  // Watch for arrow drawing animations
  useEffect(() => {
    if (animatingArrow && animatingArrow !== prevAnimatingArrow.current) {
      // Parse arrow ID to get from/to stars
      const match = animatingArrow.match(/arrow-(\d+)-(\d+)/);
      if (match) {
        const fromStar = parseInt(match[1]);
        const toStar = parseInt(match[2]);
        setUrgentAnnouncement(getArrowDrawingAnnouncement(fromStar, toStar));
      }
    }
    prevAnimatingArrow.current = animatingArrow;
  }, [animatingArrow]);

  // Watch for counting animation start/end
  useEffect(() => {
    const wasActive = prevCountingAnimationActive.current;
    const isActive = countingAnimationActive;
    
    if (isActive && !wasActive) {
      // Counting started
      setCriticalAlert(getCountingStartAnnouncement());
    } else if (!isActive && wasActive) {
      // Counting ended
      setCriticalAlert(getCountingEndAnnouncement(selectedStars.length));
    }
    
    prevCountingAnimationActive.current = isActive;
  }, [countingAnimationActive, selectedStars.length]);

  // Watch for counting animation progress
  useEffect(() => {
    if (countingAnimationActive && currentCountingIndex > 0) {
      const prevIndex = prevCountingIndex.current;
      
      if (currentCountingIndex !== prevIndex) {
        const announcement = getCountingAnnouncementText(currentCountingIndex);
        setUrgentAnnouncement(announcement);
      }
    }
    
    prevCountingIndex.current = currentCountingIndex;
  }, [countingAnimationActive, currentCountingIndex]);

  // Watch for question panel appearance - use critical alert
  useEffect(() => {
    if (showQuestionPanel && !prevShowQuestionPanel.current) {
      const announcement = getQuestionModeAnnouncement();
      console.log('🔊 CRITICAL ALERT: Question panel appeared -', announcement);
      setCriticalAlert(announcement);
    }
    prevShowQuestionPanel.current = showQuestionPanel;
  }, [showQuestionPanel]);

  // Watch for final decision mode - use critical alert
  useEffect(() => {
    if (showFinalDecision && !prevShowFinalDecision.current) {
      setCriticalAlert(getFinalDecisionAnnouncement());
    }
    prevShowFinalDecision.current = showFinalDecision;
  }, [showFinalDecision]);

  // Watch for saved patterns with enhanced progress - use critical alert
  useEffect(() => {
    const currentSavedLength = savedPatterns.length;
    const prevSavedLength = prevSavedPatternsLength.current;
    
    if (currentSavedLength > prevSavedLength) {
      const progressAnnouncement = getPatternSaveProgressAnnouncement(currentSavedLength, 3);
      setCriticalAlert(progressAnnouncement);
    }
    
    prevSavedPatternsLength.current = currentSavedLength;
  }, [savedPatterns.length]);

  // Watch for new pattern starting - use critical alert
  useEffect(() => {
    const wasVisible = prevStartPointerVisible.current;
    const isVisible = startPointerVisible;
    
    if (isVisible && !wasVisible && selectedStars.length === 0) {
      // New pattern starting
      const patternNumber = savedPatterns.length + 1;
      setCriticalAlert(getNewPatternStartAnnouncement(patternNumber));
    }
    
    prevStartPointerVisible.current = isVisible;
  }, [startPointerVisible, selectedStars.length, savedPatterns.length]);

  // Watch for answer selection in question panel
  useEffect(() => {
    if (showQuestionPanel && selectedAnswer !== null && selectedAnswer !== prevSelectedAnswer.current) {
      const announcement = `${selectedAnswer} selected`;
      console.log('🔊 CRITICAL ALERT: Answer selected -', announcement);
      setCriticalAlert(announcement);
    }
    prevSelectedAnswer.current = selectedAnswer;
  }, [selectedAnswer, showQuestionPanel]);

  // Watch for answer validation - use critical alert
  useEffect(() => {
    if (showValidation && !prevShowValidation.current && selectedAnswer !== null) {
      const isCorrect = selectedAnswer === 8;
      const announcement = getAnswerValidationAnnouncement(selectedAnswer, isCorrect);
      setCriticalAlert(announcement);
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
    if (criticalAlert) {
      const timer = setTimeout(() => setCriticalAlert(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [criticalAlert]);

  return (
    <>
      {/* Critical alerts that should interrupt everything */}
      {criticalAlert && (
        <AlertRegion 
          message={criticalAlert}
          id="counting-stars-critical-alerts"
        />
      )}
      
      {/* Urgent announcements that interrupt current speech */}
      {urgentAnnouncement && (
        <AssertiveLiveRegion 
          message={urgentAnnouncement}
          id="counting-stars-urgent-announcements"
        />
      )}
    </>
  );
} 