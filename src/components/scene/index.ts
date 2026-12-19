// Scroll-driven canvas controller. Renders only when something changes:
// on scroll / resize immediately, plus a slow ambient tick for star twinkle.

import { clamp, lerp, paletteAt } from "./palette";
import {
  drawCelestials,
  drawClouds,
  drawPoles,
  drawRidges,
  drawRoad,
  drawSky,
  drawStars,
  type SceneFrame,
} from "./draw-backdrop";
import { drawCar, drawForeground } from "./draw-car";

export type SkyAnchor = { y: number; t: number };

export type RoadSceneState = {
  skyT: number;
  progress: number;
  scrollY: number;
  docH: number;
  anchors: number;
};

export type RoadSceneHandle = {
  refresh: () => void;
  getState: () => RoadSceneState;
  destroy: () => void;
};

export function createRoadScene(
  canvas: HTMLCanvasElement,
  getAnchors: () => SkyAnchor[],
): RoadSceneHandle {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    return {
      refresh() {},
      getState: () => ({ skyT: 0, progress: 0, scrollY: 0, docH: 0, anchors: 0 }),
      destroy() {},
    };
  }

  let W = 1;
  let H = 1;
  let DPR = 1;
  let docH = 0;
  let anchors: SkyAnchor[] = [];
  let scrollY = 0;
  let progress = 0;
  let skyT = 0;
  let ambient = 0;
  let raf = 0;
  let destroyed = false;
  let lastTick = performance.now();

  const measure = () => {
    W = Math.max(1, window.innerWidth);
    H = Math.max(1, window.innerHeight);
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    docH = document.documentElement.scrollHeight;
    anchors = getAnchors();
  };

  const compute = (): RoadSceneState => {
    scrollY = window.scrollY || window.pageYOffset || 0;
    const currentDocH = document.documentElement.scrollHeight;
    if (currentDocH !== docH) {
      docH = currentDocH;
      anchors = getAnchors();
    }
    const maxScroll = Math.max(1, docH - H);
    progress = clamp(scrollY / maxScroll);
    const eye = scrollY + H * 0.42;
    if (anchors.length === 0) skyT = 0;
    else if (eye <= anchors[0].y) skyT = anchors[0].t;
    else if (eye >= anchors[anchors.length - 1].y) skyT = anchors[anchors.length - 1].t;
    else {
      let i = 0;
      while (i < anchors.length - 2 && eye > anchors[i + 1].y) i++;
      const a = anchors[i];
      const b = anchors[i + 1];
      skyT = lerp(a.t, b.t, clamp((eye - a.y) / Math.max(1, b.y - a.y)));
    }
    return { skyT, progress, scrollY, docH, anchors: anchors.length };
  };

  const render = () => {
    raf = 0;
    if (destroyed) return;
    compute();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const frame: SceneFrame = {
      ctx,
      W,
      H,
      scrollY,
      progress,
      skyT,
      ambient,
      p: paletteAt(skyT),
    };
    drawSky(frame);
    drawStars(frame);
    drawCelestials(frame);
    drawClouds(frame);
    drawRidges(frame);
    drawPoles(frame);
    drawRoad(frame);
    drawCar(frame);
    drawForeground(frame);
  };

  const request = () => {
    if (raf || destroyed) return;
    raf = requestAnimationFrame(render);
  };

  const onScroll = () => request();
  const onResize = () => {
    measure();
    request();
  };
  const onVisibility = () => {
    if (!document.hidden) {
      lastTick = performance.now();
      request();
    }
  };

  // Slow ambient tick (twinkle + faint cloud drift) — no 60fps burn while idle.
  const ambientTimer = window.setInterval(() => {
    if (document.hidden) return;
    const now = performance.now();
    ambient += (now - lastTick) / 1000;
    lastTick = now;
    request();
  }, 120);

  measure();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  render();

  return {
    refresh() {
      measure();
      request();
    },
    getState() {
      return compute();
    },
    destroy() {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(ambientTimer);
    },
  };
}
