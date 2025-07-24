import React, { useState, useEffect } from 'react';

interface CaptionDisplayProps {
  message: string | null;
  duration?: number;
  isZoomMode?: boolean;
}

export default function CaptionDisplay({ message, duration = 5000, isZoomMode = false }: CaptionDisplayProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);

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

  if (!isVisible || !currentMessage) {
    return null;
  }

  return (
    <div 
      className={`fixed z-50 ${
        isZoomMode 
          ? 'bottom-[-12px] left-1/2 transform -translate-x-1/2' 
          : 'bottom-8 left-1/2 transform -translate-x-1/2'
      }`}
    >
      <div className="bg-black bg-opacity-80 text-white px-6 py-3 rounded-lg shadow-lg max-w-md text-center">
        <p className="text-sm sm:text-base font-medium leading-relaxed" style={{ fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
          {currentMessage}
        </p>
      </div>
    </div>
  );
} 