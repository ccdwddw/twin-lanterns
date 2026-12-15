// paint.js — small canvas painting primitives shared by every scene.
// All coordinates are in panel space: 560 x 420 logical units.

export const PANEL_W = 560;
export const PANEL_H = 420;

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function sparkle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, 34 * s, 15 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 24 * s, y + 5 * s, 22 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 26 * s, y + 5 * s, 24 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * s, y - 10 * s, 22 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function moon(ctx, x, y, r, fill, crater) {
  glow(ctx, x, y, r * 2.6, 'rgba(255,240,200,0.35)');
  circ(ctx, x, y, r, fill);
  if (crater) {
    circ(ctx, x - r * 0.35, y - r * 0.2, r * 0.18, crater);
    circ(ctx, x + r * 0.3, y + r * 0.35, r * 0.13, crater);
    circ(ctx, x + r * 0.45, y - r * 0.45, r * 0.1, crater);
  }
}

export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function pine(ctx, x, y, h, greens) {
  const w = h * 0.42;
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(x - 3, y - h * 0.12, 6, h * 0.12);
  for (let i = 0; i < 3; i++) {
    const ty = y - h * 0.08 - i * h * 0.27;
    const tw = w * (1 - i * 0.24);
    tri(ctx, x - tw / 2, ty, x + tw / 2, ty, x, ty - h * 0.42, greens[i % greens.length]);
  }
}

export function roundTree(ctx, x, y, r, greens) {
  ctx.fillStyle = '#7a5230';
  ctx.beginPath();
  ctx.moveTo(x - 7, y);
  ctx.quadraticCurveTo(x - 4, y - r * 0.9, x - 12, y - r * 1.25);
  ctx.lineTo(x - 4, y - r * 1.3);
  ctx.quadraticCurveTo(x, y - r * 1.05, x + 6, y - r * 1.35);
  ctx.lineTo(x + 13, y - r * 1.28);
  ctx.quadraticCurveTo(x + 5, y - r * 0.8, x + 7, y);
  ctx.closePath();
  ctx.fill();
  const blobs = [[0, -1.55, 1], [-0.72, -1.25, 0.72], [0.72, -1.28, 0.75], [-0.35, -1.85, 0.7], [0.4, -1.88, 0.68]];
  blobs.forEach(([dx, dy, s], i) => circ(ctx, x + dx * r, y + dy * r, r * s, greens[i % greens.length]));
}

export function lantern(ctx, x, y, s, body, cap = '#3a2c4a') {
  glow(ctx, x, y, 30 * s, 'rgba(255,205,120,0.4)');
  ell(ctx, x, y, 11 * s, 14 * s, body);
  ctx.strokeStyle = 'rgba(90,50,20,0.35)';
  ctx.lineWidth = 1.4 * s;
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(dx) * s + 0.1, 14 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = cap;
  ctx.fillRect(x - 6 * s, y - 17 * s, 12 * s, 4 * s);
  ctx.fillRect(x - 6 * s, y + 13 * s, 12 * s, 4 * s);
  line(ctx, x, y + 17 * s, x, y + 24 * s, '#e8b34b', 2 * s);
  circ(ctx, x, y + 26 * s, 2.4 * s, '#e8b34b');
}

export function catSilhouette(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y - 10 * s, 11 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  circ(ctx, x, y - 27 * s, 8.5 * s, fill);
  tri(ctx, x - 8 * s, y - 31 * s, x - 6 * s, y - 41 * s, x - 1 * s, y - 34 * s, fill);
  tri(ctx, x + 8 * s, y - 31 * s, x + 6 * s, y - 41 * s, x + 1 * s, y - 34 * s, fill);
  ctx.beginPath();
  ctx.arc(x + 13 * s, y - 4 * s, 9 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = fill;
  ctx.lineWidth = 4 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function flower(ctx, x, y, s, petal, center = '#ffd166') {
  line(ctx, x, y, x, y - 12 * s, '#3e7d44', 2 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(ctx, x + Math.cos(a) * 5.5 * s, y - 15 * s + Math.sin(a) * 5.5 * s, 4.4 * s, petal);
  }
  circ(ctx, x, y - 15 * s, 3.4 * s, center);
}

export function mushroom(ctx, x, y, s, cap) {
  ctx.fillStyle = '#f3e5cf';
  rr(ctx, x - 4 * s, y - 12 * s, 8 * s, 12 * s, 3 * s);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x, y - 12 * s, 13 * s, 9 * s, 0, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = cap;
  ctx.fill();
  circ(ctx, x - 5 * s, y - 16 * s, 2.2 * s, 'rgba(255,255,255,0.85)');
  circ(ctx, x + 4 * s, y - 19 * s, 1.7 * s, 'rgba(255,255,255,0.85)');
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#4a3628') {
  ctx.fillStyle = frame;
  rr(ctx, x - 2, y - 2, w + 4, h + 4, 3);
  ctx.fill();
  ctx.fillStyle = lit ? '#ffd98a' : '#33415e';
  ctx.fillRect(x, y, w, h);
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.1, 'rgba(255,205,120,0.35)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function smokePuffs(ctx, x, y, s, fill) {
  const puffs = [[0, 0, 7], [6, -14, 9], [14, -30, 12], [24, -48, 15]];
  for (const [dx, dy, r] of puffs) circ(ctx, x + dx * s, y + dy * s, r * s, fill);
}

export function starField(ctx, points, fill) {
  for (const [x, y, r] of points) {
    circ(ctx, x, y, r, fill);
    if (r > 1.7) sparkle(ctx, x, y, r * 3.2, 'rgba(255,244,214,0.8)');
  }
}

// Deterministic pseudo-random points inside a box, for stars, grass, sparkles.
export function scatter(seed, count, x0, y0, x1, y1) {
  let s = seed >>> 0;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push([x0 + next() * (x1 - x0), y0 + next() * (y1 - y0), 0.8 + next() * 1.6]);
  }
  return out;
}
