// Backdrop layers: sky, stars, sun/moon, clouds, ridges, poles and the road.

import {
  TAU,
  clamp,
  css,
  easeOutCubic,
  lerp,
  mix,
  mod,
  smoothstep,
  type Palette,
  type RGB,
} from "./palette";
import {
  CLOUDS,
  RIDGES,
  SPARKLES,
  STARS,
  TREES,
  ridgeProfile,
  type RidgeKey,
} from "./world";

export type SceneFrame = {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  scrollY: number;
  progress: number;
  skyT: number;
  ambient: number;
  p: Palette;
};

export const horizonOf = (H: number) => H * 0.7;
export const roadYOf = (H: number) => horizonOf(H) + 0.14 * H;
export const unitScale = (H: number) => clamp(H / 900, 0.62, 1.35);
export const carGroundYOf = (H: number) => {
  const ry = roadYOf(H);
  return ry + (H - ry) * 0.7;
};

export function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

export function drawSky(f: SceneFrame) {
  const { ctx, W, H, p } = f;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  const stops = [0, 0.27, 0.53, 0.76, 0.97];
  for (let i = 0; i < 5; i++) g.addColorStop(stops[i], css(p.sky[i]));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function drawStars(f: SceneFrame) {
  const { ctx, W, H, p, ambient } = f;
  if (p.stars <= 0.015) return;
  const u = Math.max(0.6, Math.min(W, H) / 900);

  for (const s of STARS) {
    const tw = 0.58 + 0.42 * Math.sin(ambient * s.tw + s.ph);
    const a = p.stars * tw * s.bright;
    if (a < 0.02) continue;
    ctx.fillStyle = `rgba(245,238,224,${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, Math.max(0.55, s.r * u), 0, TAU);
    ctx.fill();
  }

  for (const s of SPARKLES) {
    const tw = 0.62 + 0.38 * Math.sin(ambient * s.tw + s.ph);
    const a = p.stars * tw * s.bright;
    if (a < 0.05) continue;
    const x = s.x * W;
    const y = s.y * H;
    const r = s.r * 2.6 * u;
    ctx.strokeStyle = `rgba(245,238,224,${(a * 0.8).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.9, 1.05 * u);
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r * 1.35);
    ctx.lineTo(x, y + r * 1.35);
    ctx.stroke();
    ctx.fillStyle = `rgba(245,238,224,${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.8, r * 0.24), 0, TAU);
    ctx.fill();
  }
}

function drawSunDisc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  core: RGB,
  halo: RGB,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const hg = ctx.createRadialGradient(cx, cy, r * 0.55, cx, cy, r * 2.7);
  hg.addColorStop(0, css(halo, 0.55));
  hg.addColorStop(0.4, css(halo, 0.24));
  hg.addColorStop(1, css(halo, 0));
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 2.7, 0, TAU);
  ctx.fill();

  ctx.fillStyle = css(core);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();

  ctx.strokeStyle = css(halo, 0.55);
  ctx.lineWidth = Math.max(1.4, r * 0.032);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.82, 0, TAU);
  ctx.stroke();
  ctx.restore();
}

export function drawCelestials(f: SceneFrame) {
  const { ctx, W, H, p, skyT } = f;
  const horizonY = horizonOf(H);
  const gx = W * 0.73;

  // Warm / cool glow wash above the horizon
  const R = Math.max(W, H) * 0.55;
  const gg = ctx.createRadialGradient(gx, horizonY, 0, gx, horizonY, R);
  gg.addColorStop(0, css(p.horizonGlow, p.horizonGlowAlpha));
  gg.addColorStop(0.45, css(p.horizonGlow, p.horizonGlowAlpha * 0.35));
  gg.addColorStop(1, css(p.horizonGlow, 0));
  ctx.fillStyle = gg;
  ctx.fillRect(0, 0, W, horizonY + 0.12 * H);

  const u = Math.min(W, H);
  const small = W < 640;
  const boost = small ? 1.08 : 1;
  const rSun = u * 0.115 * boost;

  // Sunset sun — sinks over the first third of the trip
  const setP = clamp(skyT / 0.33);
  const setAlpha = 1 - smoothstep(0.76, 1, setP);
  if (setAlpha > 0.01) {
    const setY = horizonY - 0.235 * H + 0.335 * H * setP;
    drawSunDisc(ctx, gx, setY, rSun, p.sunCore, p.sunHalo, setAlpha);
  }

  // Sunrise sun — climbs back up on the final stretch
  const riseP = clamp((skyT - 0.875) / 0.125);
  const riseAlpha = smoothstep(0, 0.18, riseP);
  if (riseAlpha > 0.01) {
    const eased = easeOutCubic(riseP);
    const riseY = horizonY + 0.1 * H - eased * 0.44 * H;
    drawSunDisc(ctx, gx, riseY, rSun * (0.94 + 0.08 * eased), p.sunCore, p.sunHalo, riseAlpha);
  }

  // Moon — drifts across the night sky. On narrow screens it rises a little
  // later so it stays clear of the open chapter headline.
  if (p.moon > 0.012) {
    const mp = clamp((skyT - (small ? 0.5 : 0.4)) / (small ? 0.36 : 0.46));
    const mx = W * lerp(0.6, 0.86, mp);
    const my = horizonY - 0.1 * H - Math.sin(Math.PI * mp) * 0.34 * H;
    const rM = u * 0.05 * boost;
    ctx.save();
    ctx.globalAlpha = p.moon;
    const mg = ctx.createRadialGradient(mx, my, rM * 0.4, mx, my, rM * 3.4);
    mg.addColorStop(0, "rgba(244,236,214,0.3)");
    mg.addColorStop(0.5, "rgba(244,236,214,0.08)");
    mg.addColorStop(1, "rgba(244,236,214,0)");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, rM * 3.4, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#f5eeda";
    ctx.beginPath();
    ctx.arc(mx, my, rM, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(186,170,138,0.34)";
    ctx.beginPath();
    ctx.arc(mx - rM * 0.3, my - rM * 0.16, rM * 0.2, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + rM * 0.28, my + rM * 0.12, rM * 0.14, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + rM * 0.04, my + rM * 0.4, rM * 0.1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

export function drawClouds(f: SceneFrame) {
  const { ctx, W, H, p, scrollY, ambient } = f;
  const baseUnit = Math.max(W, 700);
  const mx = 260;
  const span = W + mx * 2;

  for (const c of CLOUDS) {
    const cw = c.w * baseUnit;
    const h = cw * 0.115;
    const r = h / 2;
    const sx = mod(c.x * W + mx - scrollY * c.p * 3.2 - ambient * 2.4, span) - mx;
    const by = c.y * H + Math.sin(ambient * 0.2 + c.p * 240) * 2.5;
    const alpha = p.cloudAlpha * c.a;

    ctx.fillStyle = css(p.cloud, alpha);
    rr(ctx, sx - cw * 0.5, by, cw, h, r);
    ctx.fill();
    rr(ctx, sx - cw * 0.5 + cw * 0.10, by - h * 0.8, cw * 0.62, h, r);
    ctx.fill();
    rr(ctx, sx - cw * 0.5 + cw * 0.34, by - h * 1.6, cw * 0.34, h, r);
    ctx.fill();
  }
}

function drawPine(ctx: CanvasRenderingContext2D, x: number, baseY: number, h: number) {
  ctx.fillRect(x - h * 0.045, baseY - h * 0.24, h * 0.09, h * 0.28);
  for (let i = 0; i < 3; i++) {
    const top = baseY - h + i * h * 0.2;
    const bottom = top + h * 0.42;
    const half = h * (0.2 + i * 0.09);
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x + half, bottom);
    ctx.lineTo(x - half, bottom);
    ctx.closePath();
    ctx.fill();
  }
}

function drawRoundTree(ctx: CanvasRenderingContext2D, x: number, baseY: number, h: number) {
  ctx.fillRect(x - h * 0.04, baseY - h * 0.36, h * 0.08, h * 0.4);
  ctx.beginPath();
  ctx.ellipse(x, baseY - h * 0.66, h * 0.27, h * 0.36, 0, 0, TAU);
  ctx.fill();
}

function drawRidge(f: SceneFrame, key: RidgeKey, color: RGB) {
  const { ctx, W, H, scrollY } = f;
  const layer = RIDGES[key];
  const horizonY = horizonOf(H);
  const base = horizonY + layer.base * H;
  const amp = layer.amp * H;
  const shift = scrollY * layer.speed;

  ctx.beginPath();
  ctx.moveTo(-8, H + 8);
  for (let x = -8; x <= W + 12; x += 8) {
    const y = base - ridgeProfile(layer, x + shift) * amp;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W + 12, H + 8);
  ctx.closePath();
  ctx.fillStyle = css(color);
  ctx.fill();

  if (key === "near") {
    // dark tree silhouettes riding the near ridge
    ctx.fillStyle = css(mix(color, [4, 4, 10], 0.34));
    for (const t of TREES) {
      const wx = t.u * layer.period + 260;
      const sx = mod(wx - shift, layer.period);
      for (let x = sx - layer.period; x < W + 30; x += layer.period) {
        if (x < -40) continue;
        const by = base - ridgeProfile(layer, x + shift) * amp + 3;
        const th = t.h * H;
        if (t.kind === 1) drawPine(ctx, x, by, th);
        else drawRoundTree(ctx, x, by, th);
      }
    }
  }
}

export function drawRidges(f: SceneFrame) {
  drawRidge(f, "far", f.p.ridgeFar);
  drawRidge(f, "mid", f.p.ridgeMid);
  drawRidge(f, "near", f.p.ridgeNear);
}

export function drawPoles(f: SceneFrame) {
  const { ctx, W, H, scrollY, p } = f;
  const s = unitScale(H);
  const roadY = roadYOf(H);
  const color = mix(p.ridgeNear, [4, 4, 8], 0.52);
  const spacing = Math.min(600 * s, W * 0.86);
  const shift = scrollY * 0.62;
  const first = -mod(shift, spacing) - spacing;
  const count = Math.ceil(W / spacing) + 2;
  const xs: number[] = [];
  for (let i = 0; i <= count; i++) xs.push(first + i * spacing);

  const baseY = roadY + 6 * s;
  const topY = roadY - 0.215 * H;
  const armTopY = topY + 20 * s;
  const armBotY = topY + 46 * s;
  const halfTop = 30 * s;
  const halfBot = 44 * s;

  // Wires (4 lines, drawn before the poles so the poles overlap them)
  ctx.strokeStyle = css(color, 0.88);
  ctx.lineWidth = Math.max(1, 1.5 * s);
  const arms: Array<{ y: number; half: number; sag: number }> = [
    { y: armTopY, half: halfTop, sag: spacing * 0.05 },
    { y: armBotY, half: halfBot, sag: spacing * 0.07 },
  ];
  for (const arm of arms) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < xs.length - 1; i++) {
        const x1 = xs[i] + side * arm.half;
        const x2 = xs[i + 1] + side * arm.half;
        ctx.beginPath();
        ctx.moveTo(x1, arm.y);
        ctx.quadraticCurveTo((x1 + x2) / 2, arm.y + arm.sag * 2, x2, arm.y);
        ctx.stroke();
      }
    }
  }

  // Poles
  ctx.strokeStyle = css(color);
  ctx.lineCap = "round";
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    if (x < -spacing * 0.6 || x > W + spacing * 0.6) continue;
    ctx.lineWidth = 5.2 * s;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, topY);
    ctx.stroke();
    ctx.lineWidth = 3.6 * s;
    ctx.beginPath();
    ctx.moveTo(x - halfTop, armTopY);
    ctx.lineTo(x + halfTop, armTopY);
    ctx.moveTo(x - halfBot, armBotY);
    ctx.lineTo(x + halfBot, armBotY);
    ctx.stroke();
    ctx.lineWidth = 2.3 * s;
    ctx.beginPath();
    ctx.moveTo(x, topY + 64 * s);
    ctx.lineTo(x - 24 * s, armTopY);
    ctx.moveTo(x, topY + 64 * s);
    ctx.lineTo(x + 24 * s, armTopY);
    ctx.stroke();
    // insulators
    ctx.fillStyle = css(color);
    for (const [ix, iy] of [
      [x - halfTop, armTopY],
      [x + halfTop, armTopY],
      [x - halfBot, armBotY],
      [x + halfBot, armBotY],
    ]) {
      ctx.beginPath();
      ctx.arc(ix, iy - 3.2 * s, 2.4 * s, 0, TAU);
      ctx.fill();
    }
  }
}

export function drawRoad(f: SceneFrame) {
  const { ctx, W, H, scrollY, p } = f;
  const s = unitScale(H);
  const roadY = roadYOf(H);
  const roadH = H - roadY;

  const g = ctx.createLinearGradient(0, roadY, 0, H);
  g.addColorStop(0, css(p.road));
  g.addColorStop(1, css(mix(p.road, [2, 2, 6], 0.35)));
  ctx.fillStyle = g;
  ctx.fillRect(0, roadY, W, roadH);

  // top edge catch-light
  ctx.fillStyle = css(p.roadEdge, 0.9);
  ctx.fillRect(0, roadY, W, Math.max(1.6, 2.4 * s));

  // far lane dashes (scroll exactly with the wheel rotation for a no-slip feel)
  const period = 118 * s;
  const dashW = 46 * s;
  const dashH = Math.max(4, 6 * s);
  const dashY = roadY + roadH * 0.34;
  ctx.fillStyle = css(p.dash, 0.92);
  for (let x = -mod(scrollY, period) - period; x < W + period; x += period) {
    rr(ctx, x, dashY, dashW, dashH, dashH / 2);
    ctx.fill();
  }
}
