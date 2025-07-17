import React from 'react';
import Train from './Train';

interface TrainWithTracksProps {
  trainPosition?: { left: number; top: number };
  trackPosition?: { left: number; top: number };
  trackWidth?: number;
  trainScale?: number;
  trackScale?: number;
}

export default function TrainWithTracks({
  trainPosition,
  trackPosition,
  trackWidth = 340,
  trainScale = 3,
  trackScale = 2,
}: TrainWithTracksProps) {
  return (
    <>
      <img
        src="/tracks.png"
        alt="Track"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 0,
          width: trackWidth,
          zIndex: 0,
          pointerEvents: 'none',
          transform: `translateX(-50%) scale(${trackScale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '20%',
          bottom: 180,
          transform: `translateX(-50%) scale(${trainScale})`,
        }}
      >
        <Train />
      </div>
    </>
  );
} 