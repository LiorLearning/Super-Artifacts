import { useState, useEffect, useRef } from 'react';
import { Info } from 'lucide-react';

interface InfoButtonProps {
  text: string;
  ariaLabel?: string;
  tabIndex?: number;
  dropdownPosition?: 'left' | 'right';
}

export default function InfoButton({ text, ariaLabel, tabIndex = 0, dropdownPosition = 'left' }: InfoButtonProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative" ref={menuRef} style={{ fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
      {/* Info Button */}
      <button
        onClick={toggleMenu}
        tabIndex={tabIndex}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
          }
        }}
        className="hover:opacity-80 rounded-lg p-[0.5vh] transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 border-2 min-w-[24px] min-h-[24px] flex items-center justify-center border-gray-300 bg-white"
        aria-label={ariaLabel || "Information"}
      >
        <Info size={15} className="text-gray-600" />
      </button>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className={`absolute top-full mt-2 w-80 bg-[#fcfdfd] border-2 border-gray-200 rounded-lg p-4 z-50 ${
          dropdownPosition === 'right' ? 'right-0' : 'left-0'
        }`}>
          <div className="text-sm text-gray-700 leading-relaxed">
            {text}
          </div>
        </div>
      )}
    </div>
  );
}