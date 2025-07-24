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
 * AssertiveLiveRegion - For urgent announcements that should interrupt current speech
 */
export function AssertiveLiveRegion({ message, id, className = 'sr-only' }: Omit<LiveRegionProps, 'priority'>) {
  return (
    <LiveRegion 
      message={message} 
      priority="assertive" 
      id={id} 
      className={className} 
    />
  );
}

/**
 * PoliteLiveRegion - For informational announcements that wait for current speech to finish
 */
export function PoliteLiveRegion({ message, id, className = 'sr-only' }: Omit<LiveRegionProps, 'priority'>) {
  return (
    <LiveRegion 
      message={message} 
      priority="polite" 
      id={id} 
      className={className} 
    />
  );
} 