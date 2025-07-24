import { pickRandomUnconnected } from './starCalculations';
import { TOTAL_STARS } from '../constants/gameConfig';

/**
 * Generate a demo sequence that connects all stars
 */
export function generateDemoSequence(): number[] {
  const sequence: number[] = [];
  let connected: number[] = [];
  
  // Pick random starting star
  const start = Math.floor(Math.random() * TOTAL_STARS);
  sequence.push(start);
  connected.push(start);
  
  // Generate remaining sequence
  while (connected.length < TOTAL_STARS) {
    const next = pickRandomUnconnected(connected, TOTAL_STARS);
    if (next !== null) {
      sequence.push(next);
      connected.push(next);
    }
  }
  
  return sequence;
}

/**
 * Find a DOM element by its text content and additional selectors
 */
export function findElementByText(text: string, selector: string = 'button'): HTMLElement | null {
  const elements = Array.from(document.querySelectorAll(selector));
  return elements.find(el => el.textContent?.trim() === text) as HTMLElement || null;
}

/**
 * Find the OK button by looking for the image alt text
 */
export function findOkButton(): HTMLButtonElement | null {
  const buttons = Array.from(document.querySelectorAll('button'));
  return buttons.find(btn => {
    const img = btn.querySelector('img');
    return img && img.alt === 'OK';
  }) as HTMLButtonElement || null;
} 