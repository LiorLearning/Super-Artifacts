// Star shadow variables
export const STAR_SHADOW_OPACITY = 0.8; // 0 to 1
export const STAR_SHADOW_BLUR = 0; // px
export const STAR_SHADOW_SPREAD = 180; // px (simulated by a second shadow) - scaled from 200

// Glow star settings
export const GLOW_STAR_SIZE = '1.35vw'; // scaled from 1.5vw
export const GLOW_STAR_MIN = 10.8; // scaled from 12
export const GLOW_STAR_MAX = 21.6; // scaled from 24
export const GLOW_STAR_BLUR = 7.2; // scaled from 8
export const GLOW_STAR_OPACITY = 0.08; // Reduced from 0.18 to 0.08 (more subtle)

// Surface (moon) image variables for lower edge coverage
export const SURFACE_TOP = 9; // scaled from 10
export const SURFACE_LEFT = 0; // e.g., '0', '5vw', etc.
export const SURFACE_ZINDEX = 4; // z-index for layering (was 3, now 4)
export const SURFACE_SCALE = 1.1; // increased from 0.9 to ensure bottom edge coverage
export const SURFACE_HEIGHT = '100%'; // Height of the surface image

// Shelby image position and scale variables
export const SHELBY_SCALE = 0.27; // scaled from 0.3
export const SHELBY_LEFT_DIST = '8.1vw'; // scaled from 9vw
export const SHELBY_BOTTOM_DIST = '9vh'; // scaled from 10vh

// Moon/Asteroid Counter positioning
export const MOON_SIZE = '10.8vw'; // scaled from 12vw
export const MOON_MIN_SIZE = 108; // scaled from 120
export const MOON_MAX_SIZE = 162; // scaled from 180
export const MOON_LEFT = '7.2vw'; // scaled from 8vw
export const MOON_TOP = '10.8vh'; // scaled from 12vh
export const MOON_ZINDEX = 11; // z-index for layering (was 15, now 11)

// Pointer settings
export const POINTER_WIDTH = 72; // scaled from 80
export const POINTER_HEIGHT = 72; // scaled from 80
export const POINTER_TIP_OFFSET_X = 0.4; // Where the tip is horizontally (as fraction of width)
export const POINTER_TIP_OFFSET_Y = 0.4; // Where the tip is vertically (as fraction of height) 