import React, { useState, useEffect, useRef } from 'react';

interface CaptionSettings {
  enabled: boolean;
  size: number; // 50 to 150 (percentage)
  color: 'white' | 'red' | 'yellow';
}

interface CaptionDisplayProps {
  message: string | null;
  settings?: CaptionSettings;
}

export default function CaptionDisplay({ message, settings = { enabled: true, size: 100, color: 'white' } }: CaptionDisplayProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const dragRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (message && message !== currentMessage) {
      setCurrentMessage(message);
      setIsVisible(true);
    }
  }, [message, currentMessage]);

  // Drag functionality
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const touch = e.touches[0];
    setDragStart({
      x: touch.clientX - position.x,
      y: touch.clientY - position.y
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      
      // Keep within viewport bounds
      const maxX = window.innerWidth - (dragRef.current?.offsetWidth || 0);
      const maxY = window.innerHeight - (dragRef.current?.offsetHeight || 0);
      
      setPosition({
        x: Math.max(-maxX/2, Math.min(maxX/2, newX)),
        y: Math.max(-maxY/2, Math.min(maxY/2, newY))
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      
      const touch = e.touches[0];
      const newX = touch.clientX - dragStart.x;
      const newY = touch.clientY - dragStart.y;
      
      // Keep within viewport bounds
      const maxX = window.innerWidth - (dragRef.current?.offsetWidth || 0);
      const maxY = window.innerHeight - (dragRef.current?.offsetHeight || 0);
      
      setPosition({
        x: Math.max(-maxX/2, Math.min(maxX/2, newX)),
        y: Math.max(-maxY/2, Math.min(maxY/2, newY))
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, dragStart, position]);

  const getSizeStyle = (size: number) => {
    // Convert percentage to scale factor (100% = 1.0, 50% = 0.5, 150% = 1.5)
    const scale = size / 100;
    return {
      fontSize: `${scale}rem`,
      lineHeight: '1.5'
    };
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'white': return 'text-white';
      case 'red': return 'text-red-500';
      case 'yellow': return 'text-yellow-400';
      default: return 'text-white';
    }
  };

  if (!settings.enabled || !isVisible || !currentMessage) {
    return null;
  }

  return (
    <div 
      ref={dragRef}
      className={`fixed z-50 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} select-none`}
      style={{
        left: '50%',
        bottom: '2rem',
        transform: `translate(calc(-50% + ${position.x}px), ${position.y}px)`,
        userSelect: 'none'
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div className="bg-black bg-opacity-80 px-6 py-3 rounded-lg shadow-lg max-w-md text-center hover:bg-opacity-90 transition-all duration-200">
        <p 
          className={`${getColorClasses(settings.color)} font-medium`}
          style={{ 
            fontFamily: 'Work Sans, Arial, Helvetica, sans-serif',
            ...getSizeStyle(settings.size)
          }}
        >
          {currentMessage}
        </p>
      </div>
    </div>
  );
}

export type { CaptionSettings }; 