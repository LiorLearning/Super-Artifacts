import { PointerPosition } from '../types/gameTypes';
import { POINTER_WIDTH, POINTER_HEIGHT, POINTER_TIP_OFFSET_X, POINTER_TIP_OFFSET_Y } from '../constants/styleConstants';

/**
 * Calculate pointer position based on target coordinates
 */
export function calculatePointerPosition(targetX: number, targetY: number): PointerPosition {
  return {
    x: targetX - (POINTER_WIDTH * POINTER_TIP_OFFSET_X),
    y: targetY - (POINTER_HEIGHT * POINTER_TIP_OFFSET_Y)
  };
}

/**
 * Create a debug version of sendAdminMessage with fallback behavior
 */
export function createDebugSendAdminMessage(
  sendAdminMessage?: (role: string, content: string, onComplete?: () => void) => any
) {
  return (role: string, content: string, onComplete?: () => void) => {
    console.log('COUNTING STARS: Calling sendAdminMessage with:', { role, content });
    
    if (!sendAdminMessage) {
      console.error('COUNTING STARS: sendAdminMessage is not provided!');
      // Fallback: just call onComplete after a delay
      setTimeout(() => {
        console.log('COUNTING STARS: Using fallback for sendAdminMessage - calling onComplete');
        onComplete?.();
      }, 100);
      return;
    }
    
    try {
      const result = sendAdminMessage(role, content, () => {
        console.log('COUNTING STARS: sendAdminMessage onComplete called for:', content.substring(0, 50) + '...');
        onComplete?.();
      });
      
      if (result && result.catch) {
        result.catch((error: any) => {
          console.error('COUNTING STARS: sendAdminMessage failed:', error);
          // Fallback: call onComplete anyway
          setTimeout(() => {
            console.log('COUNTING STARS: Calling onComplete after sendAdminMessage error');
            onComplete?.();
          }, 100);
        });
      }
    } catch (error) {
      console.error('COUNTING STARS: Error calling sendAdminMessage:', error);
      // Fallback: call onComplete anyway
      setTimeout(() => {
        console.log('COUNTING STARS: Calling onComplete after sendAdminMessage exception');
        onComplete?.();
      }, 100);
    }
  };
}

/**
 * Delay execution by specified milliseconds
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Trigger mouse events on an element to simulate button press
 */
export function simulateButtonPress(element: HTMLElement, pressDuration: number = 300): void {
  const mouseDownEvent = new MouseEvent('mousedown', { bubbles: true });
  element.dispatchEvent(mouseDownEvent);
  
  setTimeout(() => {
    const mouseUpEvent = new MouseEvent('mouseup', { bubbles: true });
    element.dispatchEvent(mouseUpEvent);
  }, pressDuration);
} 