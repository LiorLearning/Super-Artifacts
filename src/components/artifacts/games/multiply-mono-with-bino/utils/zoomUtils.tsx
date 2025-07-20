import { useEffect, useRef } from 'react';

// Detect browser zoom and ensure scrollable content
const detectBrowserZoom = () => {
  const visualViewport = (window as any).visualViewport;
  if (visualViewport) {
    // If visual viewport is smaller than window, zoom is active
    const zoomLevel = window.innerWidth / visualViewport.width;
    return zoomLevel > 1.5; // Increased threshold to be less aggressive
  }
  
  // Fallback: detect via devicePixelRatio
  return (window.devicePixelRatio || 1) > 1.7; // Increased threshold to be less aggressive
};

// Custom hook for zoom-aware responsive scaling
export const useZoomAwareScaling = (
  containerRef: React.RefObject<HTMLDivElement>,
  baseWidth: number,
  baseHeight: number
) => {
  const isZoomedRef = useRef(false);

  useEffect(() => {
    const scaleContent = () => {
      const container = containerRef.current;
      if (!container) return;

      const isBrowserZoomed = detectBrowserZoom();
      
      if (isBrowserZoomed) {
        // ZOOM MODE: Let browser handle zoom, just ensure scrollability
        container.style.transform = 'none';
        container.style.width = `${baseWidth}px`;
        container.style.height = `${baseHeight}px`;
        container.style.minWidth = `${baseWidth}px`;
        container.style.minHeight = `${baseHeight}px`;
        container.style.overflow = 'visible';
        
        // Ensure parent can scroll
        const parent = container.parentElement;
        if (parent) {
          parent.style.overflow = 'auto';
          parent.style.alignItems = 'flex-start';
          parent.style.justifyContent = 'flex-start';
        }
        
        isZoomedRef.current = true;
      } else {
        // NORMAL MODE: Responsive scaling with margin consideration
        const scaleX = (window.innerWidth - 40) / baseWidth; // 40px margin
        const scaleY = (window.innerHeight - 40) / baseHeight; // 40px margin
        const scale = Math.min(scaleX, scaleY, 1);
        
        container.style.transform = `scale(${scale})`;
        container.style.width = `${baseWidth}px`;
        container.style.height = `${baseHeight}px`;
        container.style.transformOrigin = 'center center';
        
        // Reset parent
        const parent = container.parentElement;
        if (parent) {
          parent.style.overflow = 'hidden';
          parent.style.alignItems = 'center';
          parent.style.justifyContent = 'center';
        }
        
        isZoomedRef.current = false;
      }
    };

    scaleContent();
    
    // Listen for events that might indicate zoom
    window.addEventListener('resize', scaleContent);
    
    const visualViewport = (window as any).visualViewport;
    if (visualViewport) {
      visualViewport.addEventListener('resize', scaleContent);
    }
    
    // Listen for zoom gestures
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        setTimeout(scaleContent, 50);
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    
    return () => {
      window.removeEventListener('resize', scaleContent);
      window.removeEventListener('wheel', handleWheel);
      if (visualViewport) {
        visualViewport.removeEventListener('resize', scaleContent);
      }
    };
  }, [containerRef, baseWidth, baseHeight]);

  return isZoomedRef.current;
}; 