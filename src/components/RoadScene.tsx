"use client";

import { useEffect, useRef } from "react";
import { createRoadScene, type RoadSceneHandle, type SkyAnchor } from "./scene";

declare global {
  interface Window {
    __roadScene?: RoadSceneHandle;
  }
}

export default function RoadScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const getAnchors = (): SkyAnchor[] => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-sky]"));
      return nodes
        .map((el) => ({
          y: el.getBoundingClientRect().top + window.scrollY,
          t: Number.parseFloat(el.dataset.sky ?? "0"),
        }))
        .filter((a) => Number.isFinite(a.t))
        .sort((a, b) => a.y - b.y);
    };

    const scene = createRoadScene(canvas, getAnchors);
    window.__roadScene = scene;

    const refresh = () => scene.refresh();
    window.addEventListener("load", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    const t1 = window.setTimeout(refresh, 400);
    const t2 = window.setTimeout(refresh, 1400);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      scene.destroy();
      if (window.__roadScene === scene) delete window.__roadScene;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-scene
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
