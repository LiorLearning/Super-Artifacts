import { StarPosition } from '../types/gameTypes';
import { getStarCenterPx } from './starCalculations';

/**
 * Calculate arrow path between two stars in pixel coordinates
 */
export function calculateArrowPathPx(from: StarPosition, to: StarPosition, container: DOMRect | null): string {
  const fromPx = getStarCenterPx(from, container);
  const toPx = getStarCenterPx(to, container);
  const dx = toPx.x - fromPx.x;
  const dy = toPx.y - fromPx.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < 40) {
    // Short distance: straight line
    return `M ${fromPx.x} ${fromPx.y} L ${toPx.x} ${toPx.y}`;
  } else {
    // Curve: control point offset perpendicular to the line
    const mx = (fromPx.x + toPx.x) / 2;
    const my = (fromPx.y + toPx.y) / 2;
    // Perpendicular offset for curve
    const norm = Math.sqrt(dx * dx + dy * dy) || 1;
    const offset = Math.min(distance * 0.25, 60);
    const perpX = -dy / norm * offset;
    const perpY = dx / norm * offset;
    return `M ${fromPx.x} ${fromPx.y} Q ${mx + perpX} ${my + perpY} ${toPx.x} ${toPx.y}`;
  }
}

/**
 * Generate a unique arrow ID
 */
export function generateArrowId(fromStar: number, toStar: number): string {
  return `arrow-${fromStar}-${toStar}`;
} 