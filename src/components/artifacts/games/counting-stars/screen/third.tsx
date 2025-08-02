import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

// Asset imports
import backgroundImage from '../counting-stars-assets/image/background.png';

export default function ThirdScreen({ sendAdminMessage }: BaseProps) {
  const { setGameState } = useGameState();
  const [dropdownState, setDropdownState] = useState(false); // Force re-render when dropdowns change

  // Listen for dropdown state changes to update tabIndex
  useEffect(() => {
    const updateDropdownState = () => {
      setDropdownState(prev => !prev); // Toggle to force re-render
    };

    // Add listener
    if (typeof window !== 'undefined') {
      if (!(window as any).dropdownChangeListeners) {
        (window as any).dropdownChangeListeners = [];
      }
      (window as any).dropdownChangeListeners.push(updateDropdownState);
    }

    // Cleanup on unmount
    return () => {
      if (typeof window !== 'undefined' && (window as any).dropdownChangeListeners) {
        const index = (window as any).dropdownChangeListeners.indexOf(updateDropdownState);
        if (index > -1) {
          (window as any).dropdownChangeListeners.splice(index, 1);
        }
      }
    };
  }, []);

  const handleFirstScreen = () => {
    setGameState({ screen: 'first' });
  };

  return (
    <div 
      className="mx-auto flex flex-col justify-center items-center h-screen gap-8"
      style={{
        backgroundImage: `url(${backgroundImage.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden'
      }}
    >
      <div className="text-2xl font-bold">
        MOVE TO FIRST SCREEN
      </div>
      <Button 
        onClick={handleFirstScreen} 
        className="text-lg px-8 py-4"
        tabIndex={(() => {
          if (typeof window === 'undefined') return 3;
          const controls = (window as any).globalDropdownControls;
          if (!controls) return 3;
          if (controls.isOpen('caption')) return 3 + 6; // Caption dropdown has 6 elements
          if (controls.isOpen('audio')) return 3 + 3; // Audio dropdown has 3 elements
          return 3;
        })()}
        aria-label="Navigate to first screen to start playing the counting stars game"
      >
        Go to First Screen
      </Button>
    </div>
  );
}