import { useState, useCallback } from 'react';
import { sounds } from '../utils/sound';

interface UseValidationStateProps {
  narration: any;
  sendAdminMessage: any;
  setShowCaption: (show: boolean) => void;
  setCaptionMessage: (message: string | null) => void;
  onCorrectAnswer: () => void;
  onIncorrectAnswer: () => void;
}

export const useValidationState = ({
  narration,
  sendAdminMessage,
  setShowCaption,
  setCaptionMessage,
  onCorrectAnswer,
  onIncorrectAnswer
}: UseValidationStateProps) => {
  const [showQuestionPanel, setShowQuestionPanel] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showValidation, setShowValidation] = useState(false);

  const handleOk = useCallback(() => {
    if (selectedAnswer === null) return;
    
    sounds.click();
    setShowValidation(true);
    
    if (selectedAnswer === 8) {
      // Correct answer
      sounds.correct();
      setTimeout(() => {
        setShowValidation(false);
        
        const message = narration.CorrectAnswerFeedback.content;
        setShowCaption(true);
        sendAdminMessage(narration.CorrectAnswerFeedback.role, message, () => {
          setShowCaption(false);
          onCorrectAnswer();
        });
        setCaptionMessage(message);
      }, 1500);
    } else {
      // Wrong answer
      setTimeout(() => {
        setShowValidation(false);
        
        const message = narration.IncorrectAnswerFeedback.content;
        setShowCaption(true);
        sendAdminMessage(narration.IncorrectAnswerFeedback.role, message, () => {
          setShowCaption(false);
          onIncorrectAnswer();
        });
        setCaptionMessage(message);
      }, 1500);
    }
  }, [selectedAnswer, narration, sendAdminMessage, setShowCaption, setCaptionMessage, onCorrectAnswer, onIncorrectAnswer]);

  const showQuestionPanelWithNarration = useCallback(() => {
    setShowQuestionPanel(true);
    
    const message = narration.QuestionPrompt.content;
    setShowCaption(true);
    sendAdminMessage(narration.QuestionPrompt.role, message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);
  }, [narration, sendAdminMessage, setShowCaption, setCaptionMessage]);

  const resetValidationState = useCallback(() => {
    setShowQuestionPanel(false);
    setSelectedAnswer(null);
    setShowValidation(false);
  }, []);

  return {
    showQuestionPanel,
    setShowQuestionPanel,
    selectedAnswer,
    setSelectedAnswer,
    showValidation,
    setShowValidation,
    handleOk,
    showQuestionPanelWithNarration,
    resetValidationState
  };
}; 