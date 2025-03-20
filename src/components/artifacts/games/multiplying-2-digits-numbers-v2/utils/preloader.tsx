import { images } from './image';
import { soundFiles } from './sound';

export const preloadAssets = () => {
  if (typeof window !== 'undefined') {
    // Only preload images on the client side
    Object.values(images).forEach((url) => {
      const img = new Image();
      img.src = url;
    });

    // Only preload sounds on the client side
    Object.values(soundFiles).forEach((url) => {
      const audio = new Audio();
      audio.src = url;
    });
  }
};
