import React from 'react';

interface SoundTrainBackgroundProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const backgroundStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  backgroundImage: `url('/sound-train-bg.png')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

export default function SoundTrainBackground({ children, style }: SoundTrainBackgroundProps) {
  return (
    <div style={{ ...backgroundStyle, ...style }}>
      {children}
    </div>
  );
} 