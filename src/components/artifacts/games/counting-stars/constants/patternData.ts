// Fixed pattern sequences for the counting stars game
// Each pattern connects all 8 stars in a specific, visually distinct order

export interface FixedPattern {
  name: string;
  description: string;
  sequence: number[]; // Array of star indices (0-7) in connection order
  startStar: number;  // Which star to start with for this pattern
}

// Star positions reference for pattern design (0-based indexing):
// 0: { top: '20%', left: '64%' }  // Upper right
// 1: { top: '18%', left: '52%' }  // Upper center-left  
// 2: { top: '38%', left: '70%' }  // Middle right
// 3: { top: '59%', left: '67%' }  // Lower right
// 4: { top: '65%', left: '56%' }  // Lower center
// 5: { top: '53%', left: '43%' }  // Middle left
// 6: { top: '32%', left: '42%' }  // Upper left
// 7: { top: '40%', left: '56%' }  // Center-ish
//
// Visual layout:
//     6       1   0
//         7       2
//     5           
//             3
//         4       

export const FIXED_PATTERNS: FixedPattern[] = [
  {
    name: "Perimeter",
    description: "Connect stars around the outside edge",
    sequence: [6, 1, 0, 2, 3, 4, 5, 7], // Clockwise around perimeter, center last
    startStar: 6 // Start from upper-left (star index 6)
  },
  {
    name: "Cross", 
    description: "Connect stars crossing through the center",
    sequence: [0, 4, 6, 2, 5, 3, 1, 7], // Creates crossing lines through center
    startStar: 0 // Start from upper-right (star index 0) 
  },
  {
    name: "Vertical Zigzag",
    description: "Connect stars in vertical up-down pattern", 
    sequence: [1, 5, 0, 4, 6, 3, 2, 7], // Vertical zigzag up-down-up-down
    startStar: 1 // Start from upper center-left (star index 1)
  }
];

/**
 * Get the pattern for the current game iteration
 */
export function getPatternForIteration(iteration: number): FixedPattern {
  const patternIndex = iteration % FIXED_PATTERNS.length;
  return FIXED_PATTERNS[patternIndex];
}

/**
 * Get the next star in a pattern sequence
 */
export function getNextStarInPattern(pattern: FixedPattern, currentStars: number[]): number | null {
  if (currentStars.length === 0) {
    return pattern.startStar;
  }
  
  if (currentStars.length >= pattern.sequence.length) {
    return null; // Pattern complete
  }
  
  return pattern.sequence[currentStars.length];
}

/**
 * Check if a star click is valid for the current pattern
 */
export function isValidStarForPattern(pattern: FixedPattern, currentStars: number[], clickedStar: number): boolean {
  const expectedNext = getNextStarInPattern(pattern, currentStars);
  return expectedNext === clickedStar;
} 