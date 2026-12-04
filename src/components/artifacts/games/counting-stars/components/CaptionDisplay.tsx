import React, { useState, useEffect } from 'react';

interface CaptionDisplayProps {
  message: string | null;
  duration?: number;
  isZoomMode?: boolean;
}

export default function CaptionDisplay({ message, duration = 5000, isZoomMode = false }: CaptionDisplayProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [styleUpdate, setStyleUpdate] = useState(0); // Force re-render when styles change

  // Get global caption controls
  const getGlobalCaptionControls = () => {
    if (typeof window !== 'undefined' && (window as any).globalCaptionControls) {
      return (window as any).globalCaptionControls;
    }
    return null;
  };

  useEffect(() => {
    if (message && message !== currentMessage) {
      setCurrentMessage(message);
      setIsVisible(true);
      
      // Auto-hide after duration
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, duration, currentMessage]);

  // Listen for global caption control changes
  useEffect(() => {
    const handleCaptionStyleChange = () => {
      setStyleUpdate(prev => prev + 1);
    };

    // Set up a global event listener for caption style changes
    if (typeof window !== 'undefined') {
      (window as any).captionStyleChangeListeners = (window as any).captionStyleChangeListeners || [];
      (window as any).captionStyleChangeListeners.push(handleCaptionStyleChange);

      return () => {
        if ((window as any).captionStyleChangeListeners) {
          const index = (window as any).captionStyleChangeListeners.indexOf(handleCaptionStyleChange);
          if (index > -1) {
            (window as any).captionStyleChangeListeners.splice(index, 1);
          }
        }
      };
    }
  }, []);

  // Apply initial styles when component mounts
  useEffect(() => {
    if (isVisible && currentMessage) {
      // Trigger a small delay to ensure DOM is ready
      setTimeout(() => {
        const captionElement = document.querySelector('[data-caption="true"]');
        if (captionElement) {
          const controls = getGlobalCaptionControls();
          if (controls) {
            const element = captionElement as HTMLElement;
            element.style.setProperty('font-size', `${controls.getTextSize() * 16}px`, 'important');
            element.style.setProperty('color', controls.getTextColor(), 'important');
            element.style.setProperty('opacity', controls.getOpacity().toString(), 'important');
          }
        }
      }, 10);
    }
  }, [isVisible, currentMessage]);

  if (!isVisible || !currentMessage) {
    return null;
  }

  // Get current caption settings (styleUpdate forces re-evaluation)
  const controls = getGlobalCaptionControls();
  const textSize = controls ? controls.getTextSize() : 1.0;
  const textColor = controls ? controls.getTextColor() : 'white';
  const opacity = controls ? controls.getOpacity() : 0.9;

  // Calculate text shadow based on color for better readability
  const getTextShadow = (color: string) => {
    switch (color) {
      case 'white':
        return '2px 2px 4px rgba(0,0,0,0.8)';
      case 'yellow':
        return '2px 2px 4px rgba(0,0,0,0.6)';
      case 'red':
        return '2px 2px 4px rgba(0,0,0,0.7)';
      default:
        return '2px 2px 4px rgba(0,0,0,0.8)';
    }
  };

  return (
    <div 
      className={`fixed z-50 ${
        isZoomMode 
          ? 'bottom-[-12px] left-1/2 transform -translate-x-1/2' 
          : 'bottom-8 left-1/2 transform -translate-x-1/2'
      }`}
    >
      <div className="bg-black bg-opacity-80 px-6 py-3 rounded-lg shadow-lg max-w-md text-center">
        <p 
          className="caption-text text-sm sm:text-base font-medium leading-relaxed" 
          data-caption="true"
          style={{ 
            fontFamily: 'Work Sans, Arial, Helvetica, sans-serif',
            fontSize: `${textSize * 16}px`, // Base 16px, scaled by textSize
            color: textColor,
            opacity: opacity,
            textShadow: getTextShadow(textColor)
          }}
        >
          {currentMessage}
        </p>
      </div>
    </div>
  );
} 