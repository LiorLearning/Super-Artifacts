import { useEffect, useState } from 'react';

interface CaptionDisplayProps {
  isVisible: boolean;
  currentText: string;
  onTextChange?: (text: string) => void;
}

export default function CaptionDisplay({ isVisible, currentText, onTextChange }: CaptionDisplayProps) {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (currentText && isVisible) {
      setIsAnimating(true);
      setDisplayText(currentText);
      
      // Auto-hide after 8 seconds if no new text comes
      const hideTimer = setTimeout(() => {
        setIsAnimating(false);
        setTimeout(() => setDisplayText(''), 300);
      }, 8000);

      return () => clearTimeout(hideTimer);
    } else if (!isVisible) {
      // Clear display when captions are disabled
      setIsAnimating(false);
      setDisplayText('');
    }
  }, [currentText, isVisible]);

  // Clean SSML markup for display
  const cleanText = (text: string) => {
    if (!text) return '';
    
    return text
      // Remove phoneme tags and keep just the content
      .replace(/<phoneme[^>]*>(.*?)<\/phoneme>/g, '$1')
      // Remove break tags (self-closing)
      .replace(/<break[^>]*\/>/g, '')
      // Remove any other SSML tags
      .replace(/<[^>]*>/g, '')
      // Clean up extra whitespace
      .replace(/\s+/g, ' ')
      .trim();
  };

  if (!isVisible || !displayText) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 max-w-4xl w-full px-4">
      <div 
        className={`
          caption-display bg-black/80 text-white px-6 py-4 rounded-lg shadow-2xl
          transition-all duration-300 ease-in-out
          ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
        `}
      >
        <p className="text-lg font-medium text-center leading-relaxed font-balsamiq">
          {cleanText(displayText)}
        </p>
      </div>
    </div>
  );
} 