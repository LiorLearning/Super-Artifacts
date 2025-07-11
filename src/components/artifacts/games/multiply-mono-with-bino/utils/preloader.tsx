import { images } from './image';
import { soundFiles } from './sound';

interface PreloaderProps {
  onComplete: () => void;
}

export const preloadAssets = ({ onComplete }: PreloaderProps) => {
  if (typeof window === 'undefined') return;

  const imageUrls = Object.values(images);
  const soundUrls = Object.values(soundFiles);
  const totalAssets = imageUrls.length + soundUrls.length;
  let loadedAssets = 0;

  const updateProgress = () => {
    loadedAssets++;
    if (loadedAssets === totalAssets) {
      onComplete();
    }
  };

  // Preload images
  imageUrls.forEach((url) => {
    const img = new Image();
    img.onload = updateProgress;
    img.onerror = updateProgress; // Count errors as loaded to avoid hanging
    img.src = url as string;
  });

  // Preload sounds
  soundUrls.forEach((url) => {
    const audio = new Audio();
    audio.addEventListener('canplaythrough', updateProgress, { once: true });
    audio.addEventListener('error', updateProgress, { once: true });
    audio.src = url as string;
  });
}; 