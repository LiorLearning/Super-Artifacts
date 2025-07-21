import React from 'react';
import { MuteButtonProps } from '../../types';
import { sounds } from '../../utils/sound';

export default function MuteButton({ isBgmMuted, onMuteToggle }: MuteButtonProps) {
  const handleMuteToggle = () => {
    sounds.click(); // Play click sound (this will still work even when muted since it's not BGM)
    onMuteToggle();
  };

  return (
    <button
      onClick={handleMuteToggle}
      style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(139, 69, 194, 0.9) 0%, rgba(91, 33, 182, 0.9) 100%)',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3), 0 0 20px rgba(139, 69, 194, 0.4)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 15,
        transition: 'all 0.3s ease',
        transform: 'scale(1)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = isBgmMuted
          ? '6px 6px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.15)'
          : '8px 8px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = isBgmMuted
          ? '4px 4px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.1)'
          : '6px 6px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.2)';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'scale(0.95)';
        e.currentTarget.style.boxShadow = isBgmMuted
          ? '2px 2px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.05)'
          : '3px 3px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.1)';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = isBgmMuted
          ? '6px 6px 0px #581C87, inset 0 2px 8px rgba(255,255,255,0.15)'
          : '8px 8px 0px #6B21A8, inset 0 2px 8px rgba(255,255,255,0.25)';
      }}
      title={isBgmMuted ? 'Unmute BGM' : 'Mute BGM'}
    >
      {/* Music Icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
        }}
      >
        {isBgmMuted ? (
          // Muted icon with X
          <>
            <path
              d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm-2.5-8.77c-1.42.64-2.5 2.01-2.5 3.77 0 .72.2 1.39.54 1.96L14.5 6.5c0-.94-.2-1.82-.5-2.27zM20 12c0 .94-.2 1.82-.54 2.64l1.51 1.51C21.58 14.83 22 13.45 22 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71z"
              fill="#FFFFFF"
              opacity="0.3"
            />
            <line x1="23" y1="9" x2="17" y2="15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
            <line x1="17" y1="9" x2="23" y2="15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
          </>
        ) : (
          // Unmuted icon
          <path
            d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
            fill="#FFFFFF"
          />
        )}
      </svg>
    </button>
  );
} 