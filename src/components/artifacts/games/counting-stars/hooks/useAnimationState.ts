import { useCallback, useState } from 'react';
import { ArrowSegment } from '../types';
import { STAR_POSITIONS, TOTAL_STARS, POINTER_WIDTH, POINTER_HEIGHT, POINTER_TIP_OFFSET_X, POINTER_TIP_OFFSET_Y } from '../constants';
import { COUNTING_ARROW_DELAY } from '../constants/animationSettings';
import { calculateArrowPathPx } from '../utils/arrowUtils';
import { getOffsetStarPosition, getStarCenterPx } from '../utils/starCalculations';

interface UseAnimationStateProps {
  containerRect: DOMRect | null;
  selectedStars: number[];
  narration: any;
  sendAdminMessage: any;
  setShowCaption: (show: boolean) => void;
  setCaptionMessage: (message: string | null) => void;
}

export const useAnimationState = ({
  containerRect,
  selectedStars,
  narration,
  sendAdminMessage,
  setShowCaption,
  setCaptionMessage
}: UseAnimationStateProps) => {
  // Counting animation states
  const [countingAnimationActive, setCountingAnimationActive] = useState(false);
  const [currentCountingIndex, setCurrentCountingIndex] = useState(0);
  const [countingStarZoomIndex, setCountingStarZoomIndex] = useState<number | null>(null);
  
  // Progressive arrow drawing during recount
  const [recountArrows, setRecountArrows] = useState<ArrowSegment[]>([]);
  
  // Pointer animation states
  const [pointerVisible, setPointerVisible] = useState(false);
  const [pointerPosition, setPointerPosition] = useState({ x: 0, y: 0 });

  // Pattern management states
  const [suggestedStartStar, setSuggestedStartStar] = useState<number | null>(null);
  const [startPointerVisible, setStartPointerVisible] = useState(false);
  const [startPointerPosition, setStartPointerPosition] = useState({ x: 0, y: 0 });

  // Visual effects states
  const [newlyAddedPatternIndex, setNewlyAddedPatternIndex] = useState<number | null>(null);
  const [panelGlowing, setPanelGlowing] = useState(false);
  const [patternFading, setPatternFading] = useState(false);

  const startCountingAnimation = useCallback((onComplete?: () => void) => {
    setCountingAnimationActive(true);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(true);
    setRecountArrows([]);
    
    const animateNextStar = (index: number) => {
      if (index >= selectedStars.length) {
        setCountingAnimationActive(false);
        setCountingStarZoomIndex(null);
        setPointerVisible(false);
        setRecountArrows([]);
        
        if (onComplete) {
          onComplete();
        }
        return;
      }
      
      const starIndex = selectedStars[index];
      setCurrentCountingIndex(index + 1);
      setCountingStarZoomIndex(starIndex);
      
      // Calculate pointer position for current star
      if (containerRect) {
        const starPos = getOffsetStarPosition(STAR_POSITIONS[starIndex]);
        const px = getStarCenterPx(starPos, containerRect);
        
        const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
        const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
        
        setPointerPosition({ 
          x: px.x - tipOffsetX,
          y: px.y - tipOffsetY
        });
      }
      
      // Create arrow from previous star to current star (if not the first star)
      if (index > 0 && containerRect) {
        const fromStarIndex = selectedStars[index - 1];
        const toStarIndex = selectedStars[index];
        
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
        
        setTimeout(() => {
          setRecountArrows(prev => [...prev, newArrow]);
        }, index * COUNTING_ARROW_DELAY);
      }
      
      // Play individual recount narration
      const starCount = index + 1;
      const narrationKey = `DemoRecount${starCount === 1 ? 'One' : starCount === 2 ? 'Two' : starCount === 3 ? 'Three' : starCount === 4 ? 'Four' : starCount === 5 ? 'Five' : starCount === 6 ? 'Six' : starCount === 7 ? 'Seven' : 'Eight'}` as keyof typeof narration;
      
      const message = narration[narrationKey].content;
      setShowCaption(true);
      sendAdminMessage(narration[narrationKey].role, message, () => {
        setShowCaption(false);
        setTimeout(() => {
          setCountingStarZoomIndex(null);
          setTimeout(() => animateNextStar(index + 1), 200);
        }, 300);
      });
      setCaptionMessage(message);
    };
    
    animateNextStar(0);
  }, [selectedStars, containerRect, narration, sendAdminMessage, setShowCaption, setCaptionMessage]);

  const showPatternStartingStar = useCallback((startStarIndex: number, narrationToUse: any) => {
    if (!containerRect) {
      setTimeout(() => {
        showPatternStartingStar(startStarIndex, narrationToUse);
      }, 100);
      return;
    }
    
    const starPos = getOffsetStarPosition(STAR_POSITIONS[startStarIndex]);
    const px = getStarCenterPx(starPos, containerRect);
    
    const tipOffsetX = POINTER_WIDTH * POINTER_TIP_OFFSET_X;
    const tipOffsetY = POINTER_HEIGHT * POINTER_TIP_OFFSET_Y;
    
    setSuggestedStartStar(startStarIndex);
    setStartPointerPosition({ 
      x: px.x - tipOffsetX,
      y: px.y - tipOffsetY
    });
    setStartPointerVisible(true);
    
    const message = narrationToUse.content;
    setShowCaption(true);
    sendAdminMessage(narrationToUse.role, message, () => {
      setShowCaption(false);
    });
    setCaptionMessage(message);
  }, [containerRect, narration, sendAdminMessage, setShowCaption, setCaptionMessage]);

  const resetAnimationStates = useCallback(() => {
    setCountingAnimationActive(false);
    setCurrentCountingIndex(0);
    setCountingStarZoomIndex(null);
    setPointerVisible(false);
    setSuggestedStartStar(null);
    setStartPointerVisible(false);
    setRecountArrows([]);
  }, []);

  return {
    // Counting animation states
    countingAnimationActive,
    setCountingAnimationActive,
    currentCountingIndex,
    setCurrentCountingIndex,
    countingStarZoomIndex,
    setCountingStarZoomIndex,
    
    // Arrow states
    recountArrows,
    setRecountArrows,
    
    // Pointer states
    pointerVisible,
    setPointerVisible,
    pointerPosition,
    setPointerPosition,
    
    // Pattern management states
    suggestedStartStar,
    setSuggestedStartStar,
    startPointerVisible,
    setStartPointerVisible,
    startPointerPosition,
    setStartPointerPosition,
    
    // Visual effects states
    newlyAddedPatternIndex,
    setNewlyAddedPatternIndex,
    panelGlowing,
    setPanelGlowing,
    patternFading,
    setPatternFading,
    
    // Methods
    startCountingAnimation,
    showPatternStartingStar,
    resetAnimationStates
  };
}; 