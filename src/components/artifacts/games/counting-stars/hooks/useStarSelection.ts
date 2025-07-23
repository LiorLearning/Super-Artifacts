import { useState, useCallback } from 'react';
import { sounds } from '../utils/sound';
import { getOffsetStarPosition } from '../utils/starCalculations';
import { calculateArrowPathPx } from '../utils/arrowUtils';
import { 
  getNextStarInPattern,
  isValidStarForPattern,
  TOTAL_STARS,
  STAR_POSITIONS
} from '../constants';
import type { ArrowSegment } from '../types';
import type { FixedPattern } from '../constants';

interface UseStarSelectionProps {
  containerRect: DOMRect | null;
  currentPattern: FixedPattern;
  narration: any;
  sendAdminMessage: any;
  setShowCaption: (show: boolean) => void;
  setCaptionMessage: (message: string | null) => void;
}

export const useStarSelection = ({
  containerRect,
  currentPattern,
  narration,
  sendAdminMessage,
  setShowCaption,
  setCaptionMessage
}: UseStarSelectionProps) => {
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [arrows, setArrows] = useState<ArrowSegment[]>([]);
  const [animatingArrow, setAnimatingArrow] = useState<string | null>(null);
  const [nextStar, setNextStar] = useState<number | null>(null);
  const [firstStar, setFirstStar] = useState<number | null>(null);
  const [isPatternCompleted, setIsPatternCompleted] = useState(false);

  const handleStarClick = useCallback((starIndex: number) => {
    sounds.click();
    
    // If no stars selected, this is the first pick
    if (selectedStars.length === 0) {
      setFirstStar(starIndex);
      setSelectedStars([starIndex]);
      
      // Play first star click narration with captions
      const message = narration.StarClickOne.content;
      setShowCaption(true);
      sendAdminMessage(narration.StarClickOne.role, message, () => {
        setShowCaption(false);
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
        sounds.path();
        setTimeout(() => setAnimatingArrow(null), 800);
      }
      return;
    }

    // Only allow clicking the star that follows the current pattern
    if (!isValidStarForPattern(currentPattern, selectedStars, starIndex)) return;
    
    const newSelectedStars = [...selectedStars, starIndex];
    setSelectedStars(newSelectedStars);
    
    // Play star click narration based on count with captions
    const starCount = newSelectedStars.length;
    const narrationKey = `StarClick${starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
    const message = narration[narrationKey].content;
    setShowCaption(true);
    sendAdminMessage(narration[narrationKey].role, message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);

    // If this is the last unconnected star, close the loop
    if (newSelectedStars.length === TOTAL_STARS && firstStar !== null && containerRect) {
      const path = calculateArrowPathPx(
        getOffsetStarPosition(STAR_POSITIONS[starIndex]),
        getOffsetStarPosition(STAR_POSITIONS[firstStar]),
        containerRect
      );
      const closingArrow: ArrowSegment = {
        id: `arrow-${starIndex}-${firstStar}`,
        fromStar: starIndex,
        toStar: firstStar,
        isActive: true,
        isCompleted: false,
        path,
      };
      setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })).concat([closingArrow]));
      setAnimatingArrow(closingArrow.id);
      sounds.path();
      setNextStar(null);
      setTimeout(() => {
        setAnimatingArrow(null);
        setArrows(prev => prev.map(a => ({ ...a, isActive: false, isCompleted: true })));
        setIsPatternCompleted(true);
        sounds.complete();
        
        // Play pattern completion narration
        const message = narration.PatternComplete.content;
        setShowCaption(true);
        sendAdminMessage(narration.PatternComplete.role, message, () => {
          setShowCaption(false);
        });
        setCaptionMessage(message);
      }, 800);
      return;
    }

    // Otherwise, get next star from current pattern
    const next = getNextStarInPattern(currentPattern, newSelectedStars);
    setNextStar(next);
    if (next !== null && containerRect) {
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
      sounds.path();
      setTimeout(() => setAnimatingArrow(null), 800);
    }
  }, [selectedStars, currentPattern, containerRect, narration, sendAdminMessage, setShowCaption, setCaptionMessage, firstStar]);

  const resetStarPattern = useCallback(() => {
    setSelectedStars([]);
    setArrows([]);
    setAnimatingArrow(null);
    setNextStar(null);
    setFirstStar(null);
    setIsPatternCompleted(false);
  }, []);

  return {
    selectedStars,
    setSelectedStars,
    arrows,
    setArrows,
    animatingArrow,
    setAnimatingArrow,
    nextStar,
    setNextStar,
    firstStar,
    setFirstStar,
    isPatternCompleted,
    setIsPatternCompleted,
    handleStarClick,
    resetStarPattern
  };
}; 