/**
 * Anatomy map for the photoreal cross-section (public/assets/eye-section.*, 1536×1024).
 * Coordinates are fractions of the image width/height, measured from the render.
 * The cornea faces left; the optical axis runs at y ≈ 0.485 from the corneal apex to the fovea.
 */
export const IMG = { w: 1536, h: 1024 };

export type Pt = { x: number; y: number };

export const anatomy: Record<string, Pt & { r: number }> = {
  cornea: { x: 0.185, y: 0.49, r: 0.07 },
  aqueous: { x: 0.235, y: 0.47, r: 0.05 },
  iris: { x: 0.272, y: 0.475, r: 0.07 },
  lens: { x: 0.338, y: 0.482, r: 0.1 },
  ciliary: { x: 0.336, y: 0.205, r: 0.045 },
  vitreous: { x: 0.5, y: 0.5, r: 0.2 },
  retina: { x: 0.69, y: 0.27, r: 0.09 },
  macula: { x: 0.642, y: 0.49, r: 0.022 }, // kept tight: a large glow reads as a lesion
  disc: { x: 0.708, y: 0.5, r: 0.03 },
  nerve: { x: 0.84, y: 0.525, r: 0.09 },
};

/** Lens region used for the accommodation bulge (feathered ellipse). */
export const LENS = { x: 0.338, y: 0.482, rx: 0.058, ry: 0.19 };

/** Optic-nerve fibre paths for the neural signal (not light). Kept off the central retinal
 *  vessels, which run along the nerve's midline: two streaks through the fibre bundle above and below. */
const NERVE_MID: Pt[] = [
  { x: 0.725, y: 0.5 },
  { x: 0.79, y: 0.508 },
  { x: 0.87, y: 0.525 },
  { x: 0.955, y: 0.54 },
];
export const NERVE_PATHS: Pt[][] = [-0.032, 0.034].map((dy) => NERVE_MID.map((p, i) => ({ x: p.x, y: p.y + dy * Math.min(1, i / 1.2) })));

/** Camera keyframes for the master section (chapters 5–8; 2–4 use the anterior close-up).
 *  s = step index; zoom 1 = image covers the stage. */
export type Cam = { fx: number; fy: number; zoom: number };
export const CAMERA: Record<number, Cam> = {
  5: { fx: 0.47, fy: 0.49, zoom: 0.8 }, // vitreous: the whole eye, the whole light path
  6: { fx: 0.645, fy: 0.49, zoom: 1.85 }, // retina & macula
  7: { fx: 0.8, fy: 0.51, zoom: 1.45 }, // optic nerve
  8: { fx: 0.5, fy: 0.5, zoom: 0.8 },
};

/** Which structures light up on each step (first is primary and gets the label). */
export const STEP_STRUCTURES: Record<number, string[]> = {
  2: ["cornea", "aqueous"],
  3: ["iris"],
  4: ["lens", "ciliary"],
  5: ["vitreous"],
  6: ["macula", "retina"],
  7: ["nerve"],
};
