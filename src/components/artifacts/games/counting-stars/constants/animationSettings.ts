// Animation timing constants - optimized for faster counting demonstrations
export const COUNTING_ANIMATION_STAR_DURATION = 850; // Duration per star during counting animation (ms) - reduced from 1200ms (30% faster)
export const COUNTING_ANIMATION_BUFFER = 550; // Additional buffer time after counting animation (ms) - reduced from 800ms (30% faster)
export const PATTERN_COMPLETION_DELAY = 3000; // Delay before showing question panel after pattern completion (ms)
export const DEMO_STEP_DELAY = 1500; // Delay between demo steps (ms) - reduced from 2000ms (60% faster)
export const DEMO_POINTER_MOVEMENT_DELAY = 600; // Time for demo pointer to move to star (ms) - reduced from 1200ms (50% faster)
export const ARROW_ANIMATION_DURATION = 800; // Duration for arrow drawing animation (ms)
export const VALIDATION_DISPLAY_DURATION = 1500; // Duration to show validation colors (ms)

// Demo specific timing - significantly faster for better UX
export const DEMO_CLICK_DELAY = 350; // Delay before demo click after pointer movement (ms) - allows time for pointer to reach target
export const DEMO_OK_BUTTON_DELAY = 100; // Delay before moving to OK button (ms) - minimized for smooth flow
export const DEMO_START_DELAY = 500; // Initial demo start delay (ms) - reduced from 1500ms (67% faster)
export const DEMO_POINTER_MOVE_DURATION = 300; // Duration for pointer movement animation (ms) - matches CSS transition

// Demo flow timing - eliminates gaps between major sections
export const DEMO_PATTERN_TO_QUESTION_DELAY = 800; // Delay from pattern completion to question panel (ms) - reduced from 3000ms
export const DEMO_QUESTION_TO_ANSWER_DELAY = 400; // Delay from question narration to answer selection (ms) - reduced from 1500ms

// Counting demonstration timing - faster for better user experience
export const COUNTING_STAR_PAUSE = 210; // Delay after narration completes (ms) - reduced from 300ms (30% faster)
export const COUNTING_BETWEEN_STARS = 140; // Brief pause between stars (ms) - reduced from 200ms (30% faster)
export const COUNTING_ARROW_DELAY = 140; // Delay between each arrow during counting (ms) - reduced from 200ms (30% faster)

// Demo-specific counting timing - even faster for demo mode
export const DEMO_COUNTING_STAR_PAUSE = 150; // Demo delay after narration completes (ms) - 50% faster than regular
export const DEMO_COUNTING_BETWEEN_STARS = 100; // Demo brief pause between stars (ms) - 50% faster than regular  
export const DEMO_COUNTING_ARROW_DELAY = 100; // Demo delay between each arrow (ms) - 50% faster than regular

// Shooting star settings
export const SHOOTING_STAR_MIN_INTERVAL = 10000; // Minimum time between shooting stars (ms)
export const SHOOTING_STAR_MAX_INTERVAL = 10000; // Maximum additional time between shooting stars (ms)
export const SHOOTING_STAR_FIRST_DELAY_MIN = 4000; // Minimum delay for first shooting star (ms)
export const SHOOTING_STAR_FIRST_DELAY_MAX = 6000; // Maximum additional delay for first shooting star (ms)

// Final decision animation
export const PATTERNS_SLIDE_DURATION = 2000; // Duration for patterns to slide in (ms)
export const BUTTON_PRESS_DURATION = 200; // Duration for button press effect (ms)

// Celebration timing
export const THUMBS_UP_DURATION = 3000; // Duration to show thumbs up image (ms)
export const CORRECT_IMAGE_APPEAR_DURATION = 100; // Duration for correct image to appear (ms)
export const CORRECT_IMAGE_DISAPPEAR_DURATION = 500; // Duration for correct image to disappear (ms) 