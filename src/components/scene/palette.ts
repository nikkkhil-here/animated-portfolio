// Color helpers + time-of-day keyframes for the scroll-driven road scene.

export type RGB = [number, number, number];

export const TAU = Math.PI * 2;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mod = (n: number, m: number) => ((n % m) + m) % m;

export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export function mix(a: RGB, b: RGB, t: number): RGB {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function css(c: RGB, a = 1): string {
  return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${Math.round(a * 1000) / 1000})`;
}

type KfDef = {
  t: number;
  sky: [string, string, string, string, string];
  sunCore: string;
  sunHalo: string;
  cloud: string;
  cloudAlpha: number;
  ridgeFar: string;
  ridgeMid: string;
  ridgeNear: string;
  road: string;
  roadEdge: string;
  dash: string;
  window: string;
  stars: number;
  night: number;
  horizonGlow: string;
  horizonGlowAlpha: number;
  moon: number;
};

export type Palette = {
  sky: RGB[];
  sunCore: RGB;
  sunHalo: RGB;
  cloud: RGB;
  cloudAlpha: number;
  ridgeFar: RGB;
  ridgeMid: RGB;
  ridgeNear: RGB;
  road: RGB;
  roadEdge: RGB;
  dash: RGB;
  window: RGB;
  stars: number;
  night: number;
  horizonGlow: RGB;
  horizonGlowAlpha: number;
  moon: number;
};

// t = 0 golden hour -> 0.30 dusk -> 0.56 deep night -> 0.84 blue hour -> 1.0 sunrise
const KEYFRAMES: KfDef[] = [
  {
    t: 0.0,
    sky: ["#2c1a4d", "#6b2c62", "#bd4558", "#ee8850", "#fbd88a"],
    sunCore: "#fff1c8",
    sunHalo: "#ffb266",
    cloud: "#ffc79a",
    cloudAlpha: 0.55,
    ridgeFar: "#b25a6d",
    ridgeMid: "#5c2b57",
    ridgeNear: "#2a1a44",
    road: "#1b1626",
    roadEdge: "#3a3150",
    dash: "#f6dba3",
    window: "#ffd98f",
    stars: 0,
    night: 0,
    horizonGlow: "#ffd27a",
    horizonGlowAlpha: 0.36,
    moon: 0,
  },
  {
    t: 0.16,
    sky: ["#251540", "#57235c", "#9c3a61", "#e16a4e", "#f6b25c"],
    sunCore: "#ffedc0",
    sunHalo: "#ff9e5c",
    cloud: "#ffb58c",
    cloudAlpha: 0.5,
    ridgeFar: "#94415f",
    ridgeMid: "#4a234f",
    ridgeNear: "#21143a",
    road: "#171320",
    roadEdge: "#2f2940",
    dash: "#f2d39c",
    window: "#ffc77d",
    stars: 0.14,
    night: 0.1,
    horizonGlow: "#ffb266",
    horizonGlowAlpha: 0.42,
    moon: 0,
  },
  {
    t: 0.3,
    sky: ["#130e2c", "#2a1948", "#55295c", "#9f4259", "#e07d50"],
    sunCore: "#ffe9b8",
    sunHalo: "#ff8f55",
    cloud: "#d4809c",
    cloudAlpha: 0.38,
    ridgeFar: "#5f3059",
    ridgeMid: "#321d47",
    ridgeNear: "#17102c",
    road: "#141120",
    roadEdge: "#272236",
    dash: "#e9d0a0",
    window: "#b0687a",
    stars: 0.55,
    night: 0.45,
    horizonGlow: "#ff8f5c",
    horizonGlowAlpha: 0.46,
    moon: 0,
  },
  {
    t: 0.44,
    sky: ["#070b1e", "#0d142f", "#172148", "#243364", "#384981"],
    sunCore: "#fff0c8",
    sunHalo: "#ff9a62",
    cloud: "#2c3763",
    cloudAlpha: 0.45,
    ridgeFar: "#1d2750",
    ridgeMid: "#111834",
    ridgeNear: "#0a0e20",
    road: "#0d0f1a",
    roadEdge: "#22243a",
    dash: "#d9d2b8",
    window: "#1a2548",
    stars: 1,
    night: 1,
    horizonGlow: "#4a5c99",
    horizonGlowAlpha: 0.2,
    moon: 0.85,
  },
  {
    t: 0.58,
    sky: ["#050917", "#0a1027", "#111a3a", "#1c2a56", "#2e3d73"],
    sunCore: "#fff0c8",
    sunHalo: "#ff9a62",
    cloud: "#27325c",
    cloudAlpha: 0.42,
    ridgeFar: "#192247",
    ridgeMid: "#0f1530",
    ridgeNear: "#090c1b",
    road: "#0b0d17",
    roadEdge: "#1d1f30",
    dash: "#d3ccb4",
    window: "#141d3a",
    stars: 1,
    night: 1,
    horizonGlow: "#3d4d86",
    horizonGlowAlpha: 0.18,
    moon: 1,
  },
  {
    t: 0.74,
    sky: ["#060a1a", "#0c122d", "#151f48", "#233169", "#3a4a86"],
    sunCore: "#fff0c8",
    sunHalo: "#ff9a62",
    cloud: "#2b3662",
    cloudAlpha: 0.42,
    ridgeFar: "#1d2750",
    ridgeMid: "#111834",
    ridgeNear: "#090d1c",
    road: "#0c0e18",
    roadEdge: "#1f2132",
    dash: "#d6cfb8",
    window: "#17224a",
    stars: 0.98,
    night: 1,
    horizonGlow: "#46579a",
    horizonGlowAlpha: 0.22,
    moon: 0.95,
  },
  {
    t: 0.84,
    sky: ["#0d1533", "#1a2550", "#31407c", "#6a5d99", "#d1858f"],
    sunCore: "#fff3d2",
    sunHalo: "#ffb87a",
    cloud: "#7c6fa8",
    cloudAlpha: 0.42,
    ridgeFar: "#3a3f78",
    ridgeMid: "#1d2350",
    ridgeNear: "#10142e",
    road: "#10121f",
    roadEdge: "#262940",
    dash: "#e9d9b8",
    window: "#3a447a",
    stars: 0.42,
    night: 0.75,
    horizonGlow: "#e69aa0",
    horizonGlowAlpha: 0.38,
    moon: 0.4,
  },
  {
    t: 0.93,
    sky: ["#1f3a70", "#40609e", "#9090be", "#f0a98e", "#ffd79c"],
    sunCore: "#fff3d2",
    sunHalo: "#ffb87a",
    cloud: "#ffc4b0",
    cloudAlpha: 0.55,
    ridgeFar: "#7c6ea8",
    ridgeMid: "#3f3f78",
    ridgeNear: "#1b1d40",
    road: "#191a28",
    roadEdge: "#343550",
    dash: "#f7e3b4",
    window: "#f6c48f",
    stars: 0.06,
    night: 0.3,
    horizonGlow: "#ffbf8a",
    horizonGlowAlpha: 0.48,
    moon: 0,
  },
  {
    t: 1.0,
    sky: ["#5a8fc7", "#8fb4dc", "#d9c9d3", "#f9bf94", "#ffe8b8"],
    sunCore: "#fff7dd",
    sunHalo: "#ffc98a",
    cloud: "#ffe0c4",
    cloudAlpha: 0.68,
    ridgeFar: "#8d86bb",
    ridgeMid: "#4a4a84",
    ridgeNear: "#22234c",
    road: "#1c1a28",
    roadEdge: "#3d3b58",
    dash: "#fff0c8",
    window: "#ffd9a1",
    stars: 0,
    night: 0.05,
    horizonGlow: "#ffd9a4",
    horizonGlowAlpha: 0.55,
    moon: 0,
  },
];

const PALETTES: Palette[] = KEYFRAMES.map((k) => ({
  sky: k.sky.map(hexToRgb),
  sunCore: hexToRgb(k.sunCore),
  sunHalo: hexToRgb(k.sunHalo),
  cloud: hexToRgb(k.cloud),
  cloudAlpha: k.cloudAlpha,
  ridgeFar: hexToRgb(k.ridgeFar),
  ridgeMid: hexToRgb(k.ridgeMid),
  ridgeNear: hexToRgb(k.ridgeNear),
  road: hexToRgb(k.road),
  roadEdge: hexToRgb(k.roadEdge),
  dash: hexToRgb(k.dash),
  window: hexToRgb(k.window),
  stars: k.stars,
  night: k.night,
  horizonGlow: hexToRgb(k.horizonGlow),
  horizonGlowAlpha: k.horizonGlowAlpha,
  moon: k.moon,
}));
const TIMES = KEYFRAMES.map((k) => k.t);

export function paletteAt(t: number): Palette {
  const tt = clamp(t, 0, 1);
  let i = 0;
  while (i < TIMES.length - 2 && tt > TIMES[i + 1]) i++;
  const a = PALETTES[i];
  const b = PALETTES[i + 1];
  const f = clamp((tt - TIMES[i]) / (TIMES[i + 1] - TIMES[i]), 0, 1);
  const n = (key: "cloudAlpha" | "stars" | "night" | "horizonGlowAlpha" | "moon") =>
    lerp(a[key], b[key], f);
  return {
    sky: a.sky.map((c, idx) => mix(c, b.sky[idx], f)),
    sunCore: mix(a.sunCore, b.sunCore, f),
    sunHalo: mix(a.sunHalo, b.sunHalo, f),
    cloud: mix(a.cloud, b.cloud, f),
    cloudAlpha: n("cloudAlpha"),
    ridgeFar: mix(a.ridgeFar, b.ridgeFar, f),
    ridgeMid: mix(a.ridgeMid, b.ridgeMid, f),
    ridgeNear: mix(a.ridgeNear, b.ridgeNear, f),
    road: mix(a.road, b.road, f),
    roadEdge: mix(a.roadEdge, b.roadEdge, f),
    dash: mix(a.dash, b.dash, f),
    window: mix(a.window, b.window, f),
    stars: n("stars"),
    night: n("night"),
    horizonGlow: mix(a.horizonGlow, b.horizonGlow, f),
    horizonGlowAlpha: n("horizonGlowAlpha"),
    moon: n("moon"),
  };
}
