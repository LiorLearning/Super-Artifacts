import React from 'react';

export interface LiveRegionProps {
  /** The message to announce to screen readers */
  message: string;
  /** Priority of the announcement. 'polite' waits for current speech to finish, 'assertive' interrupts */
  priority?: 'polite' | 'assertive';
  /** Optional ID for the region */
  id?: string;
  /** Additional CSS classes (should typically include sr-only) */
  className?: string;
}

/**
 * LiveRegion component for making announcements to screen readers
 * This component is invisible but provides critical accessibility information
 * 
 * Usage:
 * - Use 'polite' for informational updates that don't need immediate attention
 * - Use 'assertive' for important state changes that should interrupt current speech
 */
export function LiveRegion({ 
  message, 
  priority = 'polite', 
  id,
  className = 'sr-only'
}: LiveRegionProps) {
  return (
    <div
      id={id}
      className={className}
      aria-live={priority}
      aria-atomic="true"
      role="status"
    >
      {message}
    </div>
  );
}

/**
 * AssertiveLiveRegion - Forces immediate announcement that interrupts current speech
 */
export function AssertiveLiveRegion({ 
  message, 
  id,
  className = 'sr-only'
}: Omit<LiveRegionProps, 'priority'>) {
  return (
    <div
      id={id}
      className={className}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      style={{
        position: 'absolute',
        left: '-10000px',
        width: '1px',
        height: '1px',
        overflow: 'hidden'
      }}
    >
      {message}
    </div>
  );
}

/**
 * PoliteLiveRegion - Waits for current speech to finish before announcing
 */
export function PoliteLiveRegion({ 
  message, 
  id,
  className = 'sr-only'
}: Omit<LiveRegionProps, 'priority'>) {
  return (
    <div
      id={id}
      className={className}
      aria-live="polite"
      aria-atomic="true"
      role="status"
      style={{
        position: 'absolute',
        left: '-10000px',
        width: '1px',
        height: '1px',
        overflow: 'hidden'
      }}
    >
      {message}
    </div>
  );
}

/**
 * AlertRegion - Most aggressive announcement that should interrupt everything
 * Use for critical game events that users must hear immediately
 */
export function AlertRegion({ 
  message, 
  id = 'game-alert-region'
}: { message: string; id?: string }) {
  return (
    <>
      {/* Multiple announcement strategies for maximum compatibility */}
      <div
        id={id}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        aria-relevant="all"
        style={{
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap'
        }}
      >
        {message}
      </div>
      
      {/* Backup announcement */}
      <div
        role="status"
        aria-live="assertive"
        aria-atomic="true"
        style={{
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden'
        }}
      >
        {message}
      </div>
    </>
  );
} 