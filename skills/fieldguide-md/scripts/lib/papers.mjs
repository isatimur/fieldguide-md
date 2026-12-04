// Paper sizes in millimetres, portrait. Pocket guides use A6 or A5.

export const PAPERS = {
  a6: { w: 105, h: 148, label: 'A6 (pocket)' },
  a5: { w: 148, h: 210, label: 'A5' },
  letter: { w: 215.9, h: 279.4, label: 'US Letter' },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a6';
