/**
 * Scene geometry for the two photoreal eye images.
 * All coordinates are fractions of the image (0–1). The beam is described as a list of
 * stations along the optical axis: at each x, the light bundle spans [axis - h, axis + h].
 */
import { anatomy, CAMERA, LENS, type Cam } from "./anatomy";

export type Station = { x: number; h: number };
export type SceneDef = {
  key: "anterior" | "section";
  w: number;
  h: number;
  axis: number;
  structures: Record<string, { x: number; y: number; r: number }>;
  lens: { x: number; y: number; rx: number; ry: number };
  cams: Record<number, Cam>;
};

/** Close-up of the anterior segment (public/assets/anterior.*, 1672×941). */
export const ANTERIOR: SceneDef = {
  key: "anterior",
  w: 1672,
  h: 941,
  axis: 0.49,
  structures: {
    cornea: { x: 0.262, y: 0.5, r: 0.11 },
    aqueous: { x: 0.33, y: 0.49, r: 0.06 },
    iris: { x: 0.455, y: 0.484, r: 0.13 },
    lens: { x: 0.6, y: 0.484, r: 0.17 },
    ciliary: { x: 0.565, y: 0.08, r: 0.07 },
  },
  lens: { x: 0.6, y: 0.484, rx: 0.106, ry: 0.31 },
  cams: {
    2.15: { fx: 0.27, fy: 0.5, zoom: 1.2 },
    2.75: { fx: 0.27, fy: 0.5, zoom: 1.2 },
    3.15: { fx: 0.44, fy: 0.49, zoom: 1.4 },
    3.75: { fx: 0.44, fy: 0.49, zoom: 1.4 },
    4.05: { fx: 0.57, fy: 0.49, zoom: 1.12 },
    4.5: { fx: 0.57, fy: 0.49, zoom: 1.12 },
    4.75: { fx: 0.62, fy: 0.49, zoom: 1.35 },
  },
};

/** Master cross-section (public/assets/eye-section.*, 1536×1024). */
export const SECTION: SceneDef = {
  key: "section",
  w: 1536,
  h: 1024,
  axis: 0.485,
  structures: anatomy,
  lens: LENS,
  cams: { ...holds(CAMERA), 4.6: { fx: 0.34, fy: 0.485, zoom: 1.9 } },
};

/** Beam stations for the anterior close-up. `acc` (0–1) is lens accommodation; `pupil` narrows the aperture. */
export function anteriorBeam(acc: number, pupil: number): Station[] {
  const ap = 0.075 - 0.02 * pupil; // pupil aperture half-height
  return [
    { x: -0.06, h: 0.07 },
    { x: 0.235, h: 0.1 }, // corneal surface
    { x: 0.33, h: ap * 1.05 }, // anterior chamber: kept within the pupil (the iris is shown face-on here)
    { x: 0.455, h: ap }, // pupil
    { x: 0.53, h: ap * 0.95 }, // front of lens
    { x: 0.7, h: ap * (0.72 - 0.22 * acc) }, // back of lens: more power when accommodated
    { x: 1.08, h: ap * (0.42 - 0.36 * acc) },
  ];
}

/** Beam stations for the master section: converges on the fovea once focused. */
export function sectionBeam(focus: number): Station[] {
  const fovea = anatomy.macula.x;
  return [
    { x: -0.06, h: 0.04 },
    { x: 0.165, h: 0.055 }, // cornea apex
    { x: 0.272, h: 0.034 }, // pupil
    { x: 0.37, h: 0.026 }, // back of lens
    { x: fovea, h: 0.012 * (1 - focus) + 0.0015 }, // fovea: a point when focused, a blur circle when not
  ];
}

/** Each whole-number keyframe becomes a hold for most of its chapter (k+0.15 → k+0.75), so the
 *  camera is still while the chapter is read and moves between chapters. */
export function holds(cams: Record<number, Cam>): Record<number, Cam> {
  const out: Record<number, Cam> = {};
  for (const [k, v] of Object.entries(cams)) {
    const n = Number(k);
    if (Number.isInteger(n)) {
      out[n + 0.15] = v;
      out[n + 0.75] = v;
    } else out[n] = v;
  }
  return out;
}

/** Interpolate camera keyframes with smoothstep easing. */
export function camAt(cams: Record<number, Cam>, s: number): Cam {
  const keys = Object.keys(cams).map(Number).sort((a, b) => a - b);
  if (s <= keys[0]) return cams[keys[0]];
  if (s >= keys[keys.length - 1]) return cams[keys[keys.length - 1]];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (s >= a && s <= b) {
      const t = smooth((s - a) / (b - a));
      const A = cams[a], B = cams[b];
      return { fx: lerp(A.fx, B.fx, t), fy: lerp(A.fy, B.fy, t), zoom: lerp(A.zoom, B.zoom, t) };
    }
  }
  return cams[keys[0]];
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
/** 0 before a, 1 after b, eased in between. */
export const ramp = (s: number, a: number, b: number) => smooth((s - a) / (b - a));
/** Rises a→b, holds, falls c→d. */
export const band = (s: number, a: number, b: number, c: number, d: number) => Math.min(ramp(s, a, b), 1 - ramp(s, c, d));

/** Build an SVG path for a light bundle from stations, revealed up to `head` (image fraction). */
export function beamPath(st: Station[], axis: number, w: number, h: number, head: number): string {
  const pts: Station[] = [];
  for (let i = 0; i < st.length; i++) {
    const p = st[i];
    if (p.x <= head) {
      pts.push(p);
      continue;
    }
    const prev = st[i - 1];
    if (prev && prev.x < head) {
      const t = (head - prev.x) / (p.x - prev.x);
      pts.push({ x: head, h: lerp(prev.h, p.h, t) });
    }
    break;
  }
  if (pts.length < 2) return "";
  const top = pts.map((p) => `${(p.x * w).toFixed(1)},${((axis - p.h) * h).toFixed(1)}`);
  const bot = pts
    .slice()
    .reverse()
    .map((p) => `${(p.x * w).toFixed(1)},${((axis + p.h) * h).toFixed(1)}`);
  return `M${top.join("L")}L${bot.join("L")}Z`;
}
