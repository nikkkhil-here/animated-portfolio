// The little road-trip hatchback (with a roof rack full of side projects) + foreground grass.

import { TAU, clamp, css, easeInOutCubic, lerp, mix, mod } from "./palette";
import { carGroundYOf, rr, unitScale, type SceneFrame } from "./draw-backdrop";
import { CAR_BODY, CAR_CORAL, CAR_GOLD, CAR_LAMP, CAR_RED, INK } from "./world";

function drawWheel(ctx: CanvasRenderingContext2D, cx: number, cy: number, angle: number) {
  const R = 17;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.fill();

  // whitewall ring
  ctx.strokeStyle = "rgba(246,238,217,0.85)";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 4.2, 0, TAU);
  ctx.stroke();

  // hub
  ctx.fillStyle = CAR_BODY;
  ctx.beginPath();
  ctx.arc(cx, cy, 8.6, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // spinning spokes
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.lineCap = "round";
  for (let k = 0; k < 5; k++) {
    const a = angle + (k * TAU) / 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 2.2, cy + Math.sin(a) * 2.2);
    ctx.lineTo(cx + Math.cos(a) * 7.2, cy + Math.sin(a) * 7.2);
    ctx.stroke();
  }
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(cx, cy, 2.1, 0, TAU);
  ctx.fill();
}

export function drawCar(f: SceneFrame) {
  const { ctx, W, H, scrollY, progress, p } = f;
  const carW = Math.max(148, Math.min(W * 0.19, H * 0.3, 300));
  const cs = carW / 240;
  const e = easeInOutCubic(clamp(progress));
  const small = W < 640;
  const carX = W * lerp(small ? 0.36 : 0.4, small ? 0.63 : 0.68, e);
  const groundY = carGroundYOf(H);
  const bob = Math.sin(scrollY * 0.045) * 1.4 * cs + Math.sin(scrollY * 0.11) * 0.55 * cs;
  const angle = scrollY / (17 * cs);

  ctx.save();
  ctx.translate(carX, groundY);
  ctx.scale(cs, cs);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.34)";
  ctx.beginPath();
  ctx.ellipse(128, -1.5, 116, 6.5, 0, 0, TAU);
  ctx.fill();

  // exhaust puffs
  for (let k = 0; k < 3; k++) {
    const ph = mod(scrollY / 220 + k / 3, 1);
    const ex = 11 - ph * 64;
    const ey = -13 - ph * 26 - Math.sin(k * 2.1) * 5;
    const er = 3 + ph * 8;
    ctx.fillStyle = css(mix(p.cloud, [255, 255, 255], 0.45), (1 - ph) * 0.32);
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, TAU);
    ctx.fill();
  }

  // tail-light glow at night
  if (p.night > 0.05) {
    const tg = ctx.createRadialGradient(12, -46, 0, 12, -46, 34);
    tg.addColorStop(0, `rgba(255,90,58,${(0.34 * p.night).toFixed(3)})`);
    tg.addColorStop(1, "rgba(255,90,58,0)");
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.arc(12, -46, 34, 0, TAU);
    ctx.fill();
  }

  // headlight beam at night
  const beamA = p.night * 0.42;
  if (beamA > 0.015) {
    const bg = ctx.createLinearGradient(236, 0, 446, 0);
    bg.addColorStop(0, `rgba(255,228,156,${beamA.toFixed(3)})`);
    bg.addColorStop(1, "rgba(255,228,156,0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(236, -58);
    ctx.lineTo(446, -92);
    ctx.lineTo(446, -2);
    ctx.lineTo(232, -38);
    ctx.closePath();
    ctx.fill();
  }

  // ---- body group (bobs slightly over the wheels) ----
  ctx.save();
  ctx.translate(0, bob);

  // silhouette
  ctx.beginPath();
  ctx.moveTo(30, -22);
  ctx.lineTo(21, -26);
  ctx.quadraticCurveTo(17, -30, 17, -38);
  ctx.lineTo(17, -48);
  ctx.quadraticCurveTo(17, -57, 25, -62);
  ctx.quadraticCurveTo(31, -82, 38, -91);
  ctx.quadraticCurveTo(45, -100, 60, -101);
  ctx.lineTo(144, -102);
  ctx.quadraticCurveTo(150, -102, 156, -97);
  ctx.lineTo(192, -66);
  ctx.quadraticCurveTo(206, -60, 224, -57);
  ctx.quadraticCurveTo(238, -56, 241, -44);
  ctx.quadraticCurveTo(243, -34, 236, -25);
  ctx.lineTo(229, -22);
  ctx.closePath();
  ctx.fillStyle = CAR_BODY;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.stroke();

  // windows
  ctx.fillStyle = css(p.window);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(46, -89);
  ctx.lineTo(76, -91);
  ctx.lineTo(76, -67);
  ctx.lineTo(42, -67);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(86, -92);
  ctx.lineTo(132, -94);
  ctx.lineTo(168, -67);
  ctx.lineTo(86, -67);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // window glints
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(96, -86);
  ctx.lineTo(110, -73);
  ctx.moveTo(106, -87);
  ctx.lineTo(118, -76);
  ctx.stroke();

  // door line + handles
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(83, -66);
  ctx.lineTo(83, -24);
  ctx.stroke();
  ctx.fillStyle = INK;
  rr(ctx, 71, -59, 10, 3.2, 1.5);
  ctx.fill();
  rr(ctx, 140, -59, 10, 3.2, 1.5);
  ctx.fill();

  // roof rack + luggage
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(58, -106);
  ctx.lineTo(138, -107);
  ctx.moveTo(66, -101);
  ctx.lineTo(66, -106);
  ctx.moveTo(128, -102);
  ctx.lineTo(128, -107);
  ctx.stroke();

  rr(ctx, 67, -126, 32, 19, 3.5);
  ctx.fillStyle = CAR_CORAL;
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = "rgba(27,23,18,0.45)";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(75, -126);
  ctx.lineTo(75, -107);
  ctx.moveTo(91, -126);
  ctx.lineTo(91, -107);
  ctx.stroke();

  rr(ctx, 103, -118, 24, 12, 3);
  ctx.fillStyle = CAR_GOLD;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = "rgba(27,23,18,0.45)";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(115, -118);
  ctx.lineTo(115, -106);
  ctx.stroke();

  // headlight + tail-light + bumpers
  ctx.beginPath();
  ctx.arc(230, -47, 5.4, 0, TAU);
  ctx.fillStyle = CAR_LAMP;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  rr(ctx, 13, -53, 7, 12, 2.4);
  ctx.fillStyle = CAR_RED;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = INK;
  rr(ctx, 10, -29.5, 16, 7, 3);
  ctx.fill();
  rr(ctx, 228, -29.5, 18, 7, 3);
  ctx.fill();

  // wheel arches
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.3;
  ctx.beginPath();
  ctx.arc(62, -17, 20.5, Math.PI * 1.03, Math.PI * 1.97);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(194, -17, 20.5, Math.PI * 1.03, Math.PI * 1.97);
  ctx.stroke();

  ctx.restore(); // end bob

  // wheels stay on the road
  drawWheel(ctx, 62, -17, angle);
  drawWheel(ctx, 194, -17, angle);

  ctx.restore();
}

export function drawForeground(f: SceneFrame) {
  const { ctx, W, H, scrollY, p } = f;
  const s = unitScale(H);
  const fgTop = H - Math.max(16, 0.032 * H);
  ctx.fillStyle = css(mix(p.road, [2, 2, 5], 0.58));
  ctx.fillRect(0, fgTop, W, H - fgTop);

  const period = 86 * s;
  const shift = scrollY * 1.38;
  ctx.fillStyle = css(mix(p.road, [0, 0, 3], 0.72));
  for (let x = -mod(shift, period) - period; x < W + period; x += period) {
    const id = Math.round((x + shift) / period);
    const r1 = mod(Math.sin(id * 12.9898) * 43758.5453, 1);
    const r2 = mod(Math.sin(id * 78.233) * 12543.853, 1);
    if (r1 < 0.28) continue;
    const hgt = (0.55 + r2 * 1.15) * 14 * s;
    const bx = x + r1 * 30 * s;
    ctx.beginPath();
    ctx.moveTo(bx - 6 * s, fgTop + 4);
    ctx.lineTo(bx - 2.4 * s, fgTop - hgt * 0.72);
    ctx.lineTo(bx - 0.6 * s, fgTop + 2);
    ctx.closePath();
    ctx.moveTo(bx - 1 * s, fgTop + 4);
    ctx.lineTo(bx + 2.2 * s, fgTop - hgt);
    ctx.lineTo(bx + 5.2 * s, fgTop + 3);
    ctx.closePath();
    ctx.fill();
  }
}
