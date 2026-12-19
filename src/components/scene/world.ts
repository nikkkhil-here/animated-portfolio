// Static, seeded world data for the road scene (stars, clouds, trees, ridge profiles).

import { mulberry32 } from "./palette";

export type Star = { x: number; y: number; r: number; bright: number; ph: number; tw: number };
export type Cloud = { x: number; y: number; w: number; a: number; p: number };
export type Tree = { u: number; h: number; kind: number };

const rng = mulberry32(20261219);

export const STARS: Star[] = Array.from({ length: 160 }, () => {
  const depth = rng();
  return {
    x: rng(),
    y: rng() * rng() * 0.56 + 0.01,
    r: 0.55 + depth * depth * 1.25,
    bright: 0.45 + depth * 0.55,
    ph: rng() * Math.PI * 2,
    tw: 0.6 + rng() * 2.1,
  };
});

export const SPARKLES: Star[] = Array.from({ length: 9 }, () => ({
  x: 0.04 + rng() * 0.92,
  y: 0.04 + rng() * 0.34,
  r: 1.5 + rng() * 1.1,
  bright: 0.8 + rng() * 0.2,
  ph: rng() * Math.PI * 2,
  tw: 0.4 + rng() * 1.1,
}));

// Kept off the hero title zone (left / upper-left) so cream type stays clean.
export const CLOUDS: Cloud[] = [
  { x: 0.72, y: 0.13, w: 0.15, a: 0.9, p: 0.02 },
  { x: 0.9, y: 0.29, w: 0.11, a: 0.8, p: 0.026 },
  { x: 0.5, y: 0.065, w: 0.11, a: 0.72, p: 0.016 },
  { x: 0.06, y: 0.6, w: 0.11, a: 0.7, p: 0.03 },
  { x: 0.36, y: 0.04, w: 0.09, a: 0.5, p: 0.022 },
  { x: 0.95, y: 0.5, w: 0.09, a: 0.75, p: 0.034 },
  { x: 0.2, y: 0.52, w: 0.1, a: 0.6, p: 0.028 },
];

export const TREES: Tree[] = Array.from({ length: 15 }, () => ({
  u: rng(),
  h: 0.032 + rng() * 0.03,
  kind: rng() > 0.45 ? 1 : 0,
}));

export type RidgeKey = "far" | "mid" | "near";

export type RidgeLayer = {
  speed: number; // parallax: screen shift in px per px scrolled
  period: number; // world-space period in px
  amp: number; // crest height as a fraction of viewport height
  base: number; // baseline offset below horizon as a fraction of viewport height
  harmonics: number[];
  weights: number[];
  phases: number[];
};

export const RIDGES: Record<RidgeKey, RidgeLayer> = {
  far: {
    speed: 0.045,
    period: 1950,
    amp: 0.17,
    base: 0.004,
    harmonics: [1, 2, 3, 5],
    weights: [0.44, 0.28, 0.18, 0.1],
    phases: [0.6, 2.1, 4.4, 1.2],
  },
  mid: {
    speed: 0.095,
    period: 1450,
    amp: 0.1,
    base: 0.038,
    harmonics: [1, 2, 3],
    weights: [0.5, 0.32, 0.18],
    phases: [3.2, 0.7, 5.0],
  },
  near: {
    speed: 0.17,
    period: 1150,
    amp: 0.064,
    base: 0.078,
    harmonics: [1, 2, 4],
    weights: [0.56, 0.26, 0.18],
    phases: [1.4, 3.9, 2.2],
  },
};

// 0..1 profile of a periodic ridge at world x.
export function ridgeProfile(layer: RidgeLayer, wx: number): number {
  const k = (Math.PI * 2) / layer.period;
  let v = 0;
  for (let i = 0; i < layer.harmonics.length; i++) {
    v += layer.weights[i] * (0.5 + 0.5 * Math.sin(k * layer.harmonics[i] * wx + layer.phases[i]));
  }
  return v;
}

export const INK = "#1b1712";
export const CAR_BODY = "#f6eed9";
export const CAR_CORAL = "#d9593f";
export const CAR_GOLD = "#f1b24b";
export const CAR_RED = "#e0493a";
export const CAR_LAMP = "#ffe9a8";
