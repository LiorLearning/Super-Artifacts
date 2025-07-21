import { StarPosition } from '../types/gameTypes';
import { STAR_GRID_OFFSET_X, STAR_GRID_OFFSET_Y } from '../constants/gameConfig';

/**
 * Apply grid offset to a star position
 */
export function getOffsetStarPosition(pos: StarPosition): StarPosition {
  const topPercent = parseFloat(pos.top);
  const leftPercent = parseFloat(pos.left);
  const offsetXPercent = parseFloat(STAR_GRID_OFFSET_X);
  const offsetYPercent = parseFloat(STAR_GRID_OFFSET_Y);
  
  return {
    top: `${topPercent + offsetYPercent}%`,
    left: `${leftPercent + offsetXPercent}%`,
  };
}

/**
 * Calculate pixel position of a star given container size
 */
export function getStarCenterPx(pos: StarPosition, container: DOMRect | null): { x: number; y: number } {
  if (!container) return { x: 0, y: 0 };
  const topPercent = parseFloat(pos.top) / 100;
  const leftPercent = parseFloat(pos.left) / 100;
  return {
    x: container.width * leftPercent,
    y: container.height * topPercent,
  };
}

/**
 * Pick a random unconnected star from the available stars
 */
export function pickRandomUnconnected(connected: number[], totalStars: number = 8): number | null {
  const all = Array.from({ length: totalStars }, (_, i) => i);
  const available = all.filter(i => !connected.includes(i));
  return available.length > 0 ? available[Math.floor(Math.random() * available.length)] : null;
} 