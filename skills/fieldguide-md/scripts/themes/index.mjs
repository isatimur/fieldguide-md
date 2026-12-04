// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import victorian from './victorian.mjs';
import ranger from './ranger.mjs';
import sketchbook from './sketchbook.mjs';
import detective from './detective.mjs';
import mycology from './mycology.mjs';

export const THEMES = Object.fromEntries([victorian, ranger, sketchbook, detective, mycology].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'victorian';
