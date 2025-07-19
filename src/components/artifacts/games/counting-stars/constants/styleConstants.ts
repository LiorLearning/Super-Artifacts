// Star shadow variables
export const STAR_SHADOW_OPACITY = 0.8; // 0 to 1
export const STAR_SHADOW_BLUR = 0; // px
export const STAR_SHADOW_SPREAD = 200; // px (simulated by a second shadow)

// Glow star settings
export const GLOW_STAR_SIZE = '1.5vw'; // Reduced from 3vw to 1.5vw (50% smaller)
export const GLOW_STAR_MIN = 12; // Reduced from 24 to 12 (50% smaller)
export const GLOW_STAR_MAX = 24; // Reduced from 48 to 24 (50% smaller)
export const GLOW_STAR_BLUR = 8; // Reduced from 18 to 8 (more subtle)
export const GLOW_STAR_OPACITY = 0.08; // Reduced from 0.18 to 0.08 (more subtle)

// Surface (moon) image variables for lower edge coverage
export const SURFACE_TOP = 10; // e.g., 'auto' or '60vh' (leave undefined to anchor to bottom)
export const SURFACE_LEFT = 0; // e.g., '0', '5vw', etc.
export const SURFACE_ZINDEX = 3; // z-index for layering
export const SURFACE_SCALE = 1; // 1 = original size, 2 = double, etc.
export const SURFACE_HEIGHT = '100%'; // Height of the surface image

// Shelby image position and scale variables
export const SHELBY_SCALE = 0.3;
export const SHELBY_LEFT_DIST = '9vw';
export const SHELBY_BOTTOM_DIST = '10vh';

// Moon/Asteroid Counter positioning
export const MOON_SIZE = '12vw';
export const MOON_MIN_SIZE = 120;
export const MOON_MAX_SIZE = 180;
export const MOON_LEFT = '8vw';
export const MOON_TOP = '12vh';
export const MOON_ZINDEX = 15;

// Pointer settings
export const POINTER_WIDTH = 80;
export const POINTER_HEIGHT = 80;
export const POINTER_TIP_OFFSET_X = 0.4; // Where the tip is horizontally (as fraction of width)
export const POINTER_TIP_OFFSET_Y = 0.4; // Where the tip is vertically (as fraction of height) 