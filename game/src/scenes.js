// scenes.js — the four picture-book scenes and their difference pools.
// Each painter draws the original picture; when a difference id is in the
// `diff` set it draws the twin's changed version instead. Difference
// positions are panel coordinates (560 x 420) used for click hit-testing.

import {
  PANEL_W, PANEL_H, rr, circ, ell, tri, line, grad, glow, star, sparkle,
  cloud, moon, bird, pine, roundTree, lantern, catSilhouette, flower,
  mushroom, windowPane, smokePuffs, starField, scatter,
} from './paint.js';

// ---------------------------------------------------------------- Harbor
function paintHarbor(ctx, diff) {
  const on = (id) => diff.has(id);
  // Sky and sea
  ctx.fillStyle = grad(ctx, 0, 0, 0, 262, [[0, '#232c52'], [0.55, '#5d4a7d'], [0.85, '#c96f8e'], [1, '#f2a56b']]);
  ctx.fillRect(0, 0, PANEL_W, 262);
  ctx.fillStyle = grad(ctx, 0, 262, 0, PANEL_H, [[0, '#e8907c'], [0.25, '#7a5a86'], [1, '#2c3a63']]);
  ctx.fillRect(0, 262, PANEL_W, PANEL_H - 262);
  starField(ctx, scatter(11, 46, 8, 8, 552, 150), 'rgba(255,244,214,0.85)');
  if (on('shooting-star')) {
    line(ctx, 306, 74, 352, 48, 'rgba(255,240,200,0.9)', 2.5);
    sparkle(ctx, 354, 47, 9, '#fff3cf');
  }
  moon(ctx, 472, 62, 26, '#f7ead0', on('moon-craters') ? null : '#e3d2ae');
  cloud(ctx, on('cloud-drift') ? 180 : 148, 66, 1, 'rgba(70,58,105,0.75)');
  cloud(ctx, 332, 104, 0.8, 'rgba(90,70,120,0.65)');
  bird(ctx, 238, 120, 1, '#2c2a4a');
  if (!on('bird-missing')) bird(ctx, 270, 104, 0.9, '#2c2a4a');
  bird(ctx, 300, 124, 1.05, '#2c2a4a');

  // Distant headland
  ctx.fillStyle = '#3d3560';
  ctx.beginPath();
  ctx.moveTo(360, 262);
  ctx.quadraticCurveTo(460, 224, PANEL_W, 248);
  ctx.lineTo(PANEL_W, 262);
  ctx.closePath();
  ctx.fill();

  // Houses along the shore
  const houses = [
    { x: 168, w: 62, h: 58, wall: '#8a5a6b', roof: '#4a3350' },
    { x: 236, w: 70, h: 72, wall: '#a06a5e', roof: '#54384a' },
    { x: 312, w: 58, h: 52, wall: '#7d5f7a', roof: '#42304e' },
  ];
  for (const hse of houses) {
    const top = 262 - hse.h;
    ctx.fillStyle = hse.wall;
    ctx.fillRect(hse.x, top, hse.w, hse.h);
    tri(ctx, hse.x - 6, top, hse.x + hse.w + 6, top, hse.x + hse.w / 2, top - 26, hse.roof);
  }
  ctx.fillStyle = '#5a4038';
  ctx.fillRect(316, 178, 12, 22);
  if (!on('chimney-smoke')) smokePuffs(ctx, 322, 172, 0.8, 'rgba(230,220,235,0.55)');
  windowPane(ctx, 182, 222, 16, 20, true);
  windowPane(ctx, 204, 222, 16, 20, false);
  windowPane(ctx, 252, 210, 16, 20, !on('window-dark'));
  windowPane(ctx, 280, 210, 16, 20, true);
  windowPane(ctx, 264, 238, 16, 20, true);
  windowPane(ctx, 328, 226, 15, 18, true);

  // Lighthouse on its rock
  ctx.fillStyle = '#463a5e';
  ctx.beginPath();
  ctx.moveTo(38, 286);
  ctx.quadraticCurveTo(92, 252, 150, 286);
  ctx.lineTo(158, 300);
  ctx.lineTo(30, 300);
  ctx.closePath();
  ctx.fill();
  if (!on('lamp-off')) {
    ctx.fillStyle = 'rgba(255,226,160,0.20)';
    ctx.beginPath();
    ctx.moveTo(104, 100);
    ctx.lineTo(330, 58);
    ctx.lineTo(330, 140);
    ctx.closePath();
    ctx.fill();
  }
  const stripe = on('stripe-color') ? '#2e8b8b' : '#d64550';
  for (let i = 0; i < 5; i++) {
    const y = 122 + i * 29;
    const wTop = 34 + i * 3.4;
    const wBot = 34 + (i + 1) * 3.4;
    ctx.fillStyle = i % 2 === 0 ? stripe : '#f4ead8';
    ctx.beginPath();
    ctx.moveTo(92 - wTop / 2, y);
    ctx.lineTo(92 + wTop / 2, y);
    ctx.lineTo(92 + wBot / 2, y + 29);
    ctx.lineTo(92 - wBot / 2, y + 29);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#3a2c4a';
  ctx.fillRect(70, 112, 44, 10);
  ctx.fillRect(78, 88, 28, 24);
  if (!on('lamp-off')) glow(ctx, 92, 100, 34, 'rgba(255,220,150,0.75)');
  circ(ctx, 92, 100, 9, on('lamp-off') ? '#5a5f7a' : '#ffe9b0');
  tri(ctx, 74, 88, 110, 88, 92, 70, '#d64550');
  windowPane(ctx, 85, 196, 14, 18, true, '#3a2c4a');

  // Big sailboat
  ell(ctx, 408, 306, 52, 7, 'rgba(30,30,60,0.35)');
  ctx.fillStyle = '#6e4436';
  ctx.beginPath();
  ctx.moveTo(362, 282);
  ctx.lineTo(454, 282);
  ctx.quadraticCurveTo(442, 304, 408, 306);
  ctx.quadraticCurveTo(374, 304, 362, 282);
  ctx.fill();
  ctx.fillStyle = '#8a5a44';
  ctx.fillRect(362, 276, 92, 8);
  line(ctx, 408, 282, 408, 166, '#4a3628', 4);
  ctx.fillStyle = '#f7f0dd';
  ctx.beginPath();
  ctx.moveTo(414, 176);
  ctx.quadraticCurveTo(452, 224, 448, 272);
  ctx.lineTo(414, 272);
  ctx.closePath();
  ctx.fill();
  if (!on('sail-stripe')) {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#d64550';
    ctx.fillRect(414, 218, 40, 13);
    ctx.restore();
  }
  ctx.fillStyle = '#efe3c8';
  ctx.beginPath();
  ctx.moveTo(402, 190);
  ctx.quadraticCurveTo(372, 230, 374, 272);
  ctx.lineTo(402, 272);
  ctx.closePath();
  ctx.fill();
  tri(ctx, 408, 166, 408, 180, 430, 173, on('flag-color') ? '#f2b544' : '#d64550');
  circ(ctx, 392, 292, 4, '#ffd98a');
  circ(ctx, 408, 294, 4, '#ffd98a');
  circ(ctx, 424, 292, 4, '#ffd98a');

  // Small rowboat
  if (!on('rowboat-missing')) {
    ell(ctx, 496, 336, 36, 5, 'rgba(30,30,60,0.35)');
    ctx.fillStyle = '#2e7d7b';
    ctx.beginPath();
    ctx.moveTo(462, 318);
    ctx.lineTo(530, 318);
    ctx.quadraticCurveTo(520, 334, 496, 335);
    ctx.quadraticCurveTo(472, 334, 462, 318);
    ctx.fill();
    ctx.fillStyle = '#f4ead8';
    ctx.fillRect(462, 313, 68, 6);
    lantern(ctx, 496, 300, 0.75, '#ffb35c');
    line(ctx, 496, 313, 496, 310, '#4a3628', 3);
  }

  // Buoy
  ell(ctx, 150, 322, 20, 4, 'rgba(30,30,60,0.3)');
  tri(ctx, 138, 320, 162, 320, 150, 296, on('buoy-color') ? '#3fae6a' : '#d64550');
  ctx.fillStyle = '#f4ead8';
  ctx.fillRect(143, 308, 14, 5);
  circ(ctx, 150, 294, 4, '#ffd98a');

  // Moon reflection shimmer
  if (!on('reflection-missing')) {
    ctx.fillStyle = 'rgba(247,234,208,0.55)';
    const dashes = [[452, 296, 40], [460, 310, 26], [448, 324, 44], [462, 338, 22], [454, 350, 30]];
    for (const [x, y, w] of dashes) {
      rr(ctx, x, y, w, 3.5, 2);
      ctx.fill();
    }
  }
  // Water sparkles
  ctx.fillStyle = 'rgba(255,220,180,0.35)';
  for (const [x, y] of scatter(23, 26, 16, 282, 544, 352)) {
    rr(ctx, x, y, 12, 2.4, 1.2);
    ctx.fill();
  }

  // Dock foreground
  ctx.fillStyle = '#5a4030';
  ctx.fillRect(0, 362, PANEL_W, 58);
  ctx.fillStyle = '#6e4f3a';
  ctx.fillRect(0, 356, PANEL_W, 12);
  ctx.strokeStyle = 'rgba(40,24,16,0.45)';
  ctx.lineWidth = 2;
  for (let x = 28; x < PANEL_W; x += 56) line(ctx, x, 356, x - 8, PANEL_H, 'rgba(40,24,16,0.4)', 2);
  line(ctx, 0, 386, PANEL_W, 386, 'rgba(40,24,16,0.35)', 2);
  for (const px of [52, 300, 524]) {
    ctx.fillStyle = '#4a3424';
    ctx.fillRect(px - 5, 318, 10, 44);
  }
  lantern(ctx, 52, 304, 0.95, '#ffb35c');
  lantern(ctx, 524, 304, 0.95, on('lantern-color') ? '#ff8fb3' : '#ffb35c');
  // Crates and barrel
  ctx.fillStyle = '#8a6544';
  ctx.fillRect(318, 322, 36, 34);
  ctx.strokeStyle = '#5f422a';
  ctx.lineWidth = 3;
  ctx.strokeRect(318, 322, 36, 34);
  line(ctx, 318, 322, 354, 356, '#5f422a', 3);
  line(ctx, 354, 322, 318, 356, '#5f422a', 3);
  ctx.fillStyle = '#7a5638';
  ell(ctx, 378, 340, 15, 17, '#7a5638');
  line(ctx, 364, 330, 392, 330, '#4a3424', 3);
  line(ctx, 364, 350, 392, 350, '#4a3424', 3);
  if (!on('cat-missing')) catSilhouette(ctx, 196, 358, 1, '#2c2440');
}

const HARBOR_DIFFS = [
  { id: 'stripe-color', x: 92, y: 196, r: 42, tier: 1, label: 'Lighthouse stripes change colour' },
  { id: 'rowboat-missing', x: 496, y: 318, r: 38, tier: 1, label: 'The little rowboat is gone' },
  { id: 'cat-missing', x: 196, y: 334, r: 30, tier: 1, label: 'The dock cat has wandered off' },
  { id: 'lamp-off', x: 92, y: 100, r: 32, tier: 2, label: 'The lighthouse lamp is dark' },
  { id: 'window-dark', x: 260, y: 220, r: 24, tier: 2, label: 'A cottage window goes dark' },
  { id: 'chimney-smoke', x: 330, y: 150, r: 34, tier: 2, label: 'Chimney smoke is missing' },
  { id: 'sail-stripe', x: 430, y: 224, r: 30, tier: 2, label: 'The sail loses its stripe' },
  { id: 'flag-color', x: 416, y: 173, r: 20, tier: 2, label: 'The mast flag changes colour' },
  { id: 'lantern-color', x: 524, y: 304, r: 26, tier: 2, label: 'A dock lantern turns pink' },
  { id: 'buoy-color', x: 150, y: 308, r: 24, tier: 2, label: 'The buoy changes colour' },
  { id: 'moon-craters', x: 472, y: 62, r: 32, tier: 3, label: 'The moon loses its craters' },
  { id: 'shooting-star', x: 332, y: 60, r: 34, tier: 3, label: 'A shooting star appears' },
  { id: 'cloud-drift', x: 164, y: 66, r: 44, tier: 3, label: 'A cloud has drifted' },
  { id: 'bird-missing', x: 270, y: 104, r: 24, tier: 3, label: 'One bird is missing' },
  { id: 'reflection-missing', x: 470, y: 324, r: 36, tier: 3, label: 'The moon reflection vanishes' },
];

// ---------------------------------------------------------------- Garden
function paintGarden(ctx, diff) {
  const on = (id) => diff.has(id);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 250, [[0, '#8fd0f2'], [1, '#dff3fb']]);
  ctx.fillRect(0, 0, PANEL_W, 250);
  // Sun
  glow(ctx, 74, 64, 74, 'rgba(255,230,150,0.55)');
  ctx.strokeStyle = '#f6c453';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 74 + Math.cos(a) * 40, 64 + Math.sin(a) * 40, 74 + Math.cos(a) * 52, 64 + Math.sin(a) * 52, '#f6c453', 5);
  }
  circ(ctx, 74, 64, 34, '#ffd968');
  if (on('sun-shades')) {
    ctx.fillStyle = '#2c3550';
    rr(ctx, 46, 52, 24, 15, 6); ctx.fill();
    rr(ctx, 78, 52, 24, 15, 6); ctx.fill();
    line(ctx, 70, 58, 78, 58, '#2c3550', 4);
  } else {
    circ(ctx, 63, 58, 3.4, '#8a5a20');
    circ(ctx, 85, 58, 3.4, '#8a5a20');
    ctx.beginPath();
    ctx.arc(74, 68, 10, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = '#8a5a20';
    ctx.lineWidth = 3;
    ctx.stroke();
    circ(ctx, 54, 70, 5, 'rgba(244,140,120,0.6)');
    circ(ctx, 94, 70, 5, 'rgba(244,140,120,0.6)');
  }
  cloud(ctx, 292, 58, 1, 'rgba(255,255,255,0.95)');
  cloud(ctx, 452, 92, 0.85, 'rgba(255,255,255,0.9)');
  if (on('cloud-added')) cloud(ctx, 388, 40, 0.62, 'rgba(255,255,255,0.95)');
  bird(ctx, 196, 96, 0.9, '#4a6a8a');
  bird(ctx, 228, 82, 0.75, '#4a6a8a');

  // Kite
  if (!on('kite-missing')) {
    ctx.save();
    ctx.translate(502, 118);
    ctx.rotate(0.35);
    tri(ctx, 0, -26, 18, 0, 0, 30, '#e85d75');
    tri(ctx, 0, -26, -18, 0, 0, 30, '#f2b544');
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(496, 146);
    ctx.quadraticCurveTo(478, 178, 488, 206);
    ctx.strokeStyle = 'rgba(90,90,110,0.7)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    tri(ctx, 482, 168, 494, 172, 484, 178, '#2e8b8b');
    tri(ctx, 484, 192, 496, 196, 486, 202, '#e85d75');
  }

  // Hills and lawn
  ctx.fillStyle = '#a8d98a';
  ctx.beginPath();
  ctx.moveTo(0, 252);
  ctx.quadraticCurveTo(150, 208, 320, 240);
  ctx.quadraticCurveTo(460, 264, PANEL_W, 238);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.lineTo(0, PANEL_H);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = grad(ctx, 0, 268, 0, PANEL_H, [[0, '#8fce6e'], [1, '#5da34c']]);
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.quadraticCurveTo(280, 262, PANEL_W, 292);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.lineTo(0, PANEL_H);
  ctx.closePath();
  ctx.fill();

  // Picket fence
  ctx.fillStyle = '#f7f2e4';
  for (let x = 196; x < 548; x += 26) {
    if (on('picket-missing') && x === 430) continue;
    ctx.beginPath();
    ctx.moveTo(x, 252);
    ctx.lineTo(x + 7, 240);
    ctx.lineTo(x + 14, 252);
    ctx.lineTo(x + 14, 282);
    ctx.lineTo(x, 282);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillRect(196, 258, 352, 5);
  ctx.fillRect(196, 272, 352, 5);

  // Apple tree
  roundTree(ctx, 112, 318, 74, ['#4e9a4e', '#5cab57', '#67bc63', '#57a653', '#6fc46a']);
  const apples = [[66, 196], [104, 168], [146, 182], [84, 228], [128, 222], [160, 216], [112, 200]];
  apples.forEach(([x, y], i) => {
    if (on('apple-missing') && i === 5) return;
    const color = on('apple-green') && i === 1 ? '#9ccc4c' : '#e0453a';
    circ(ctx, x, y, 7, color);
    circ(ctx, x - 2, y - 2, 2.2, 'rgba(255,255,255,0.55)');
    line(ctx, x, y - 7, x + 2, y - 11, '#5f422a', 2);
  });
  // Swing from a branch
  line(ctx, 158, 208, 158, 282, '#8a6a44', 2.5);
  line(ctx, 186, 200, 186, 282, '#8a6a44', 2.5);
  ctx.fillStyle = '#a8743f';
  rr(ctx, 148, 282, 48, 8, 3);
  ctx.fill();

  // Birdhouse
  ctx.fillStyle = '#8a6a44';
  ctx.fillRect(474, 236, 7, 62);
  ctx.fillStyle = '#e8a13c';
  rr(ctx, 456, 192, 44, 46, 5);
  ctx.fill();
  tri(ctx, 450, 194, 506, 194, 478, 168, '#c2503e');
  circ(ctx, 478, 210, 9, '#5a3a28');
  line(ctx, 466, 228, 490, 228, '#8a6a44', 4);
  if (!on('birdhouse-bird')) {
    ell(ctx, 478, 218, 8, 6.5, '#4a90c2');
    circ(ctx, 485, 212, 5, '#5aa3d4');
    tri(ctx, 489, 212, 496, 214, 489, 216, '#f2b544');
    circ(ctx, 486, 211, 1.4, '#22304a');
  }

  // Butterflies
  const butterfly = (x, y, wing) => {
    ell(ctx, x - 8, y - 4, 9, 6, wing, -0.6);
    ell(ctx, x + 8, y - 4, 9, 6, wing, 0.6);
    ell(ctx, x - 6, y + 5, 7, 5, wing, 0.5);
    ell(ctx, x + 6, y + 5, 7, 5, wing, -0.5);
    ell(ctx, x, y, 2.6, 8, '#3a3350');
  };
  butterfly(252, 152, on('butterfly-color') ? '#5a7de8' : '#f08c3c');
  butterfly(348, 118, '#b678e8');
  if (on('butterfly-added')) butterfly(422, 146, '#e85d9e');

  // Picnic blanket
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(196, 330);
  ctx.lineTo(404, 330);
  ctx.lineTo(436, 398);
  ctx.lineTo(168, 398);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#fdf6ec';
  ctx.fillRect(160, 326, 284, 76);
  ctx.fillStyle = on('blanket-stripe') ? 'rgba(74,124,196,0.75)' : 'rgba(216,72,84,0.75)';
  for (let x = 168; x < 440; x += 34) ctx.fillRect(x, 326, 17, 76);
  for (let y = 330; y < 402; y += 22) ctx.fillRect(160, y, 284, 11);
  ctx.restore();
  ctx.strokeStyle = 'rgba(120,70,60,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(196, 330);
  ctx.lineTo(404, 330);
  ctx.lineTo(436, 398);
  ctx.lineTo(168, 398);
  ctx.closePath();
  ctx.stroke();

  // Basket
  ctx.fillStyle = '#b07a42';
  ctx.beginPath();
  ctx.moveTo(196, 330);
  ctx.lineTo(240, 330);
  ctx.lineTo(234, 362);
  ctx.lineTo(202, 362);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(218, 330, 20, Math.PI, 0);
  ctx.strokeStyle = '#8a5c2e';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#fdf6ec';
  rr(ctx, 192, 322, 52, 12, 5);
  ctx.fill();
  circ(ctx, 206, 320, 7, '#e0453a');
  circ(ctx, 224, 318, 7, '#f2b544');

  // Teapot and cups
  const pot = on('teapot-color') ? '#7d5fc0' : '#d64550';
  ell(ctx, 298, 340, 24, 18, pot);
  circ(ctx, 298, 322, 7, pot);
  circ(ctx, 298, 316, 3.6, '#f2b544');
  ctx.beginPath();
  ctx.moveTo(276, 334);
  ctx.quadraticCurveTo(258, 328, 260, 316);
  ctx.quadraticCurveTo(272, 320, 278, 326);
  ctx.closePath();
  ctx.fillStyle = pot;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(324, 338, 11, -Math.PI * 0.45, Math.PI * 0.5);
  ctx.strokeStyle = pot;
  ctx.lineWidth = 5;
  ctx.stroke();
  ell(ctx, 290, 332, 7, 5, 'rgba(255,255,255,0.35)', -0.5);
  const cup = (x, y) => {
    ctx.fillStyle = '#fdf6ec';
    rr(ctx, x - 9, y - 8, 18, 13, 3);
    ctx.fill();
    ell(ctx, x, y - 8, 9, 3, '#b5763c');
    ctx.beginPath();
    ctx.arc(x + 11, y - 2, 5, -Math.PI * 0.4, Math.PI * 0.45);
    ctx.strokeStyle = '#fdf6ec';
    ctx.lineWidth = 3;
    ctx.stroke();
  };
  cup(262, 366);
  if (!on('cup-missing')) cup(336, 368);

  // Cake on a stand
  line(ctx, 382, 368, 382, 348, '#c9ced6', 5);
  ell(ctx, 382, 370, 26, 5, '#dfe4ec');
  ell(ctx, 382, 348, 30, 6, '#eef1f6');
  ctx.fillStyle = '#f6c9d4';
  rr(ctx, 358, 322, 48, 24, 5);
  ctx.fill();
  ctx.fillStyle = '#fdf0f4';
  rr(ctx, 358, 322, 48, 10, 5);
  ctx.fill();
  for (const dx of [-16, 0, 16]) circ(ctx, 382 + dx, 320, 5, '#f6c9d4');
  if (!on('cherry-missing')) {
    circ(ctx, 382, 310, 6.5, '#c2183a');
    circ(ctx, 380, 307, 2, 'rgba(255,255,255,0.7)');
    ctx.beginPath();
    ctx.moveTo(382, 304);
    ctx.quadraticCurveTo(388, 296, 394, 297);
    ctx.strokeStyle = '#3e7d44';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Watering can
  if (!on('can-missing')) {
    ctx.fillStyle = '#3f9e8f';
    rr(ctx, 440, 338, 40, 32, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(444, 346);
    ctx.lineTo(416, 326);
    ctx.lineTo(424, 318);
    ctx.lineTo(450, 338);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 420, 320, 9, 6, '#357f73', -0.7);
    ctx.beginPath();
    ctx.arc(484, 352, 13, -Math.PI * 0.5, Math.PI * 0.55);
    ctx.strokeStyle = '#357f73';
    ctx.lineWidth = 6;
    ctx.stroke();
    ell(ctx, 460, 338, 15, 5, '#357f73');
  }

  // Foreground flowers and grass tufts
  const blooms = [
    [52, 392, '#e85d9e'], [96, 400, on('flower-color') ? '#ffffff' : '#f08cc0'],
    [140, 390, '#f2b544'], [470, 402, '#b678e8'], [506, 394, '#e85d75'],
    [532, 406, '#f08cc0'], [36, 356, '#f2b544'], [520, 352, '#ffffff'],
  ];
  blooms.forEach(([x, y, c], i) => {
    if (on('flower-missing') && i === 4) return;
    flower(ctx, x, y, 1.05, c);
  });
  ctx.strokeStyle = '#4c8a42';
  ctx.lineWidth = 2;
  for (const [x, y] of scatter(37, 30, 10, 330, 550, 414)) {
    line(ctx, x, y, x - 3, y - 9, '#4c8a42', 2);
    line(ctx, x + 4, y, x + 7, y - 8, '#57a653', 2);
  }
}

const GARDEN_DIFFS = [
  { id: 'teapot-color', x: 298, y: 338, r: 32, tier: 1, label: 'The teapot changes colour' },
  { id: 'can-missing', x: 452, y: 348, r: 34, tier: 1, label: 'The watering can is gone' },
  { id: 'kite-missing', x: 502, y: 122, r: 36, tier: 1, label: 'The kite has flown away' },
  { id: 'sun-shades', x: 74, y: 64, r: 40, tier: 2, label: 'The sun puts on sunglasses' },
  { id: 'apple-missing', x: 160, y: 216, r: 22, tier: 2, label: 'An apple is missing' },
  { id: 'birdhouse-bird', x: 480, y: 212, r: 26, tier: 2, label: 'The birdhouse bird is away' },
  { id: 'blanket-stripe', x: 300, y: 382, r: 40, tier: 2, label: 'The blanket checks change colour' },
  { id: 'cherry-missing', x: 382, y: 312, r: 20, tier: 2, label: 'The cake cherry is eaten' },
  { id: 'cup-missing', x: 336, y: 364, r: 20, tier: 2, label: 'A teacup is missing' },
  { id: 'flower-missing', x: 506, y: 386, r: 22, tier: 2, label: 'A flower is missing' },
  { id: 'butterfly-color', x: 252, y: 152, r: 24, tier: 2, label: 'A butterfly changes colour' },
  { id: 'cloud-added', x: 388, y: 40, r: 34, tier: 3, label: 'An extra cloud appears' },
  { id: 'picket-missing', x: 433, y: 262, r: 24, tier: 3, label: 'A fence picket is missing' },
  { id: 'apple-green', x: 104, y: 168, r: 20, tier: 3, label: 'One apple turns green' },
  { id: 'flower-color', x: 96, y: 386, r: 22, tier: 3, label: 'A flower turns white' },
  { id: 'butterfly-added', x: 422, y: 146, r: 22, tier: 3, label: 'An extra butterfly appears' },
];

// ---------------------------------------------------------------- Market
function awning(ctx, x, y, w, stripeA, stripeB) {
  const n = 7;
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    const sx = x + (w / n) * i;
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.lineTo(sx + w / n, y);
    ctx.lineTo(sx + w / n + 6, y + 30);
    ctx.arc(sx + w / n / 2 + 3, y + 30, w / n / 2, 0, Math.PI);
    ctx.lineTo(sx - 6, y + 30);
    ctx.closePath();
    ctx.fill();
  }
}

function paintMarket(ctx, diff) {
  const on = (id) => diff.has(id);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 300, [[0, '#1d2447'], [0.7, '#3c3468'], [1, '#5d4470']]);
  ctx.fillRect(0, 0, PANEL_W, 320);
  ctx.fillStyle = '#4a3a5c';
  ctx.fillRect(0, 320, PANEL_W, PANEL_H - 320);
  starField(ctx, scatter(41, 34, 8, 8, 552, 120), 'rgba(255,244,214,0.8)');
  if (!on('star-missing')) sparkle(ctx, 60, 52, 11, '#fff3cf');
  // Moon, full or crescent
  glow(ctx, 492, 58, 62, 'rgba(255,240,200,0.35)');
  circ(ctx, 492, 58, 24, '#f7ead0');
  if (on('moon-phase')) circ(ctx, 503, 50, 21, '#232a4e');
  else {
    circ(ctx, 484, 50, 4.5, '#e3d2ae');
    circ(ctx, 500, 66, 3.4, '#e3d2ae');
  }

  // Background buildings
  const blocks = [
    { x: 0, w: 120, top: 92, c: '#2e2a52' },
    { x: 128, w: 104, top: 70, c: '#352e5c' },
    { x: 330, w: 110, top: 82, c: '#2e2a52' },
    { x: 448, w: 112, top: 104, c: '#38305e' },
  ];
  for (const b of blocks) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.top, b.w, 320 - b.top);
  }
  const wins = [
    [28, 116, 1], [62, 116, 0], [28, 152, 0], [62, 152, 1],
    [152, 96, 1], [188, 96, 1], [152, 132, 0], [188, 132, 1],
    [356, 108, 1], [392, 108, 0], [356, 144, 1],
    [476, 130, 0], [512, 130, 1], [476, 166, 1],
  ];
  wins.forEach(([x, y, lit], i) => {
    const isDark = on('window-dark') && i === 0;
    windowPane(ctx, x, y, 18, 24, lit === 1 && !isDark, '#1d1a38');
  });

  // Strings of lanterns
  const stringRow = (yBase, sag, colors, skipIdx, recolorIdx) => {
    ctx.beginPath();
    ctx.moveTo(-6, yBase);
    ctx.quadraticCurveTo(PANEL_W / 2, yBase + sag * 2, PANEL_W + 6, yBase);
    ctx.strokeStyle = 'rgba(20,16,40,0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const x = -6 + t * (PANEL_W + 12);
      const y = (1 - t) * (1 - t) * yBase + 2 * (1 - t) * t * (yBase + sag * 2) + t * t * yBase;
      if (i === skipIdx) continue;
      line(ctx, x, y, x, y + 10, 'rgba(20,16,40,0.8)', 2);
      lantern(ctx, x, y + 26, 0.82, i === recolorIdx ? '#7dd87d' : colors[i % colors.length]);
    }
  };
  stringRow(52, 26, ['#e85d75', '#f2b544', '#ff8fb3', '#7dd8c8'], on('lantern-missing') ? 6 : -1, on('lantern-color') ? 4 : -1);
  stringRow(118, 20, ['#f2b544', '#ff8fb3', '#e85d75', '#8fb3ff'], -1, -1);

  // Hanging banner (twin only)
  if (on('banner-added')) {
    line(ctx, 262, 128, 262, 142, 'rgba(20,16,40,0.8)', 2);
    line(ctx, 298, 128, 298, 142, 'rgba(20,16,40,0.8)', 2);
    ctx.fillStyle = '#c23a54';
    rr(ctx, 252, 142, 56, 40, 4);
    ctx.fill();
    star(ctx, 280, 162, 13, '#ffd968');
  }

  // Left stall
  ctx.fillStyle = '#5a4030';
  ctx.fillRect(52, 238, 8, 96);
  ctx.fillRect(224, 238, 8, 96);
  awning(ctx, 40, 196, 204, on('awning-color') ? '#2e8b8b' : '#d64550', '#fdf3e3');
  ctx.fillStyle = '#7a5638';
  ctx.fillRect(44, 318, 196, 14);
  ctx.fillStyle = '#5f422a';
  ctx.fillRect(52, 332, 180, 34);
  // Sign with a glyph
  ctx.fillStyle = '#3a2c4a';
  rr(ctx, 108, 158, 68, 34, 6);
  ctx.fill();
  ctx.strokeStyle = '#f2b544';
  ctx.lineWidth = 2.5;
  rr(ctx, 108, 158, 68, 34, 6);
  ctx.stroke();
  if (on('sign-glyph')) {
    circ(ctx, 142, 175, 11, '#ffd968');
    circ(ctx, 147, 171, 9.5, '#3a2c4a');
  } else {
    star(ctx, 142, 175, 13, '#ffd968');
  }
  // Fruit crates on the counter
  const crate = (x, y, fruit) => {
    ctx.fillStyle = '#8a6544';
    ctx.fillRect(x, y, 52, 26);
    ctx.strokeStyle = '#5f422a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x, y, 52, 26);
    line(ctx, x, y + 13, x + 52, y + 13, '#5f422a', 2);
    for (let i = 0; i < 4; i++) {
      circ(ctx, x + 9 + i * 12, y - 3, 7, fruit);
      circ(ctx, x + 7 + i * 12, y - 5, 2, 'rgba(255,255,255,0.5)');
    }
    circ(ctx, x + 15, y - 13, 7, fruit);
    circ(ctx, x + 27, y - 14, 7, fruit);
    circ(ctx, x + 39, y - 13, 7, fruit);
  };
  crate(58, 292, on('fruit-color') ? '#9ccc4c' : '#f08c3c');
  crate(122, 292, '#e0453a');
  crate(182, 292, '#b678e8');
  // Jars
  for (const [x, c] of [[70, '#7dd8c8'], [96, '#ff8fb3'], [206, '#f2b544']]) {
    ctx.fillStyle = c;
    rr(ctx, x, 258, 16, 24, 5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(x + 3, 262, 4, 16);
  }

  // Right stall
  ctx.fillStyle = '#5a4030';
  ctx.fillRect(330, 238, 8, 96);
  ctx.fillRect(502, 238, 8, 96);
  awning(ctx, 318, 196, 204, '#7d5fc0', '#fdf3e3');
  ctx.fillStyle = '#7a5638';
  ctx.fillRect(322, 318, 196, 14);
  ctx.fillStyle = '#5f422a';
  ctx.fillRect(330, 332, 180, 34);
  if (!on('cat-missing')) catSilhouette(ctx, 474, 198, 0.9, '#241d3d');
  // Steaming pot
  ctx.fillStyle = '#3c4666';
  ell(ctx, 392, 306, 30, 14, '#3c4666');
  rr(ctx, 364, 292, 56, 20, 6);
  ctx.fill();
  ell(ctx, 392, 292, 28, 7, '#e8b34b');
  ell(ctx, 392, 292, 20, 4.5, '#f6c96b');
  if (!on('steam-missing')) {
    ctx.strokeStyle = 'rgba(240,240,250,0.75)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const dx of [-14, 0, 14]) {
      ctx.beginPath();
      ctx.moveTo(392 + dx, 282);
      ctx.quadraticCurveTo(386 + dx, 268, 392 + dx, 256);
      ctx.quadraticCurveTo(398 + dx, 246, 392 + dx, 236);
      ctx.stroke();
    }
  }
  // Stack of bowls
  const bowlCount = on('bowl-count') ? 3 : 4;
  for (let i = 0; i < bowlCount; i++) {
    const y = 312 - i * 11;
    ctx.beginPath();
    ctx.ellipse(462, y, 20, 8, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = ['#4a90c2', '#e85d75', '#f2b544', '#7dd8c8'][i];
    ctx.fill();
    ell(ctx, 462, y, 20, 4.5, 'rgba(255,255,255,0.35)');
  }
  // Hanging dried goods
  for (const x of [352, 500]) {
    line(ctx, x, 232, x, 252, 'rgba(20,16,40,0.7)', 2);
    for (let i = 0; i < 3; i++) circ(ctx, x + (i % 2 ? 5 : -5), 258 + i * 11, 6, '#e0453a');
  }

  // Street: crates, stool, puddle, cobbles
  if (!on('crate-missing')) {
    ctx.fillStyle = '#8a6544';
    ctx.fillRect(252, 336, 52, 40);
    ctx.strokeStyle = '#5f422a';
    ctx.lineWidth = 3;
    ctx.strokeRect(252, 336, 52, 40);
    line(ctx, 252, 336, 304, 376, '#5f422a', 3);
    line(ctx, 304, 336, 252, 376, '#5f422a', 3);
    ctx.fillStyle = '#9a7350';
    ctx.fillRect(262, 306, 40, 30);
    ctx.strokeRect(262, 306, 40, 30);
  }
  if (!on('stool-missing')) {
    ctx.fillStyle = '#c2503e';
    rr(ctx, 322, 352, 34, 8, 3);
    ctx.fill();
    line(ctx, 328, 360, 324, 382, '#8a3a2c', 5);
    line(ctx, 350, 360, 354, 382, '#8a3a2c', 5);
  }
  if (!on('puddle-missing')) {
    ell(ctx, 150, 396, 56, 9, 'rgba(140,160,220,0.35)');
    ell(ctx, 132, 394, 20, 3.5, 'rgba(255,200,150,0.5)');
    ell(ctx, 172, 398, 14, 3, 'rgba(255,160,180,0.45)');
  }
  ctx.strokeStyle = 'rgba(30,22,48,0.5)';
  ctx.lineWidth = 2;
  for (const [x, y] of scatter(53, 22, 12, 348, 548, 412)) {
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  glow(ctx, 142, 300, 90, 'rgba(255,190,110,0.16)');
  glow(ctx, 420, 300, 90, 'rgba(255,190,110,0.16)');
}

const MARKET_DIFFS = [
  { id: 'awning-color', x: 142, y: 214, r: 52, tier: 1, label: 'A stall awning changes colour' },
  { id: 'crate-missing', x: 278, y: 342, r: 42, tier: 1, label: 'The street crates are gone' },
  { id: 'cat-missing', x: 474, y: 176, r: 30, tier: 1, label: 'The roof cat has slipped away' },
  { id: 'window-dark', x: 37, y: 128, r: 24, tier: 2, label: 'A window goes dark' },
  { id: 'lantern-color', x: 280, y: 104, r: 26, tier: 2, label: 'A lantern turns green' },
  { id: 'lantern-missing', x: 404, y: 96, r: 26, tier: 2, label: 'A lantern is missing' },
  { id: 'fruit-color', x: 84, y: 288, r: 34, tier: 2, label: 'The oranges turn into apples' },
  { id: 'sign-glyph', x: 142, y: 175, r: 26, tier: 2, label: 'The sign glyph changes' },
  { id: 'stool-missing', x: 339, y: 366, r: 26, tier: 2, label: 'The little stool is gone' },
  { id: 'banner-added', x: 280, y: 158, r: 34, tier: 2, label: 'A banner appears' },
  { id: 'moon-phase', x: 492, y: 58, r: 32, tier: 3, label: 'The moon becomes a crescent' },
  { id: 'bowl-count', x: 462, y: 292, r: 28, tier: 3, label: 'One bowl is missing' },
  { id: 'steam-missing', x: 392, y: 262, r: 30, tier: 3, label: 'The steam is gone' },
  { id: 'star-missing', x: 60, y: 52, r: 22, tier: 3, label: 'A bright star vanishes' },
  { id: 'puddle-missing', x: 150, y: 396, r: 40, tier: 3, label: 'The puddle dries up' },
];

// ---------------------------------------------------------------- Cabin
function paintCabin(ctx, diff) {
  const on = (id) => diff.has(id);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 300, [[0, '#26305c'], [0.6, '#5d4a7d'], [1, '#d98a6b']]);
  ctx.fillRect(0, 0, PANEL_W, 310);
  starField(ctx, scatter(61, 40, 8, 8, 552, 160), 'rgba(255,244,214,0.85)');
  moon(ctx, 84, 60, 24, '#f7ead0', on('moon-craters') ? null : '#e3d2ae');
  cloud(ctx, 300, 62, 0.9, 'rgba(70,58,105,0.7)');
  cloud(ctx, 472, 96, 0.75, 'rgba(90,70,120,0.6)');

  // Pine forest layers
  const farGreens = ['#33506b', '#2c4763', '#385873'];
  for (const [x, h] of [[30, 150], [86, 180], [150, 140], [420, 160], [486, 190], [540, 150]]) {
    pine(ctx, x, 312, h, farGreens);
  }
  ctx.fillStyle = grad(ctx, 0, 300, 0, PANEL_H, [[0, '#4a5d4e'], [1, '#2f4438']]);
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.quadraticCurveTo(280, 292, PANEL_W, 318);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.lineTo(0, PANEL_H);
  ctx.closePath();
  ctx.fill();
  const nearGreens = ['#2e5d46', '#35704f', '#2a5540'];
  pine(ctx, 44, 368, 190, nearGreens);
  pine(ctx, 516, 372, 210, nearGreens);
  pine(ctx, 462, 352, 140, nearGreens);

  // Owl on a branch of the right pine
  line(ctx, 492, 212, 440, 196, '#4a3628', 6);
  if (!on('owl-missing')) {
    ell(ctx, 452, 178, 15, 19, '#8a6a4a');
    ell(ctx, 452, 184, 10, 13, '#d9c39a');
    circ(ctx, 446, 168, 6.5, '#f4ead8');
    circ(ctx, 458, 168, 6.5, '#f4ead8');
    circ(ctx, 446, 168, 3, '#2c2440');
    circ(ctx, 458, 168, 3, '#2c2440');
    tri(ctx, 449, 174, 455, 174, 452, 179, '#e8a13c');
    tri(ctx, 440, 156, 444, 146, 448, 155, '#8a6a4a');
    tri(ctx, 456, 155, 460, 146, 464, 156, '#8a6a4a');
  }

  // Cabin
  const wallX = 128, wallY = 238, wallW = 184, wallH = 118;
  ctx.fillStyle = '#8a5f3f';
  rr(ctx, wallX, wallY, wallW, wallH, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(80,50,28,0.55)';
  ctx.lineWidth = 3;
  for (let y = wallY + 16; y < wallY + wallH; y += 16) line(ctx, wallX + 4, y, wallX + wallW - 4, y, 'rgba(80,50,28,0.5)', 3);
  for (const cx of [wallX, wallX + wallW]) {
    for (let y = wallY + 8; y < wallY + wallH; y += 16) circ(ctx, cx, y, 6, '#a8743f');
  }
  // Roof
  const roof = on('roof-color') ? '#4a5d7d' : '#7a4436';
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(wallX - 26, wallY + 6);
  ctx.lineTo(wallX + wallW / 2, wallY - 66);
  ctx.lineTo(wallX + wallW + 26, wallY + 6);
  ctx.lineTo(wallX + wallW + 10, wallY + 16);
  ctx.lineTo(wallX + wallW / 2, wallY - 48);
  ctx.lineTo(wallX - 10, wallY + 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,20,0.35)';
  ctx.lineWidth = 2.5;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    line(ctx, wallX - 26 + (wallW / 2 + 26) * t, wallY + 6 - 72 * t, wallX + wallW + 26 - (wallW / 2 + 26) * t, wallY + 6 - 72 * t, 'rgba(40,26,20,0.3)', 2.5);
  }
  // Chimney and smoke
  ctx.fillStyle = '#6e5a52';
  ctx.fillRect(262, 168, 24, 44);
  ctx.fillStyle = '#57463f';
  ctx.fillRect(258, 162, 32, 9);
  if (!on('smoke-missing')) smokePuffs(ctx, 274, 156, 1, 'rgba(235,228,240,0.6)');
  // Bird on the roof ridge
  if (!on('roof-bird')) {
    ell(ctx, 196, 180, 9, 7, '#4a90c2', -0.3);
    circ(ctx, 204, 174, 5.5, '#5aa3d4');
    tri(ctx, 209, 174, 216, 176, 209, 178, '#f2b544');
    tri(ctx, 188, 184, 178, 190, 190, 190, '#35709e');
    circ(ctx, 205, 173, 1.5, '#22304a');
  }
  // Window with optional curtain
  windowPane(ctx, 152, 262, 44, 48, true, '#5a3a28');
  if (on('window-curtain')) {
    ctx.fillStyle = '#c2503e';
    ctx.beginPath();
    ctx.moveTo(152, 262);
    ctx.lineTo(174, 262);
    ctx.quadraticCurveTo(164, 286, 152, 310);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(196, 262);
    ctx.lineTo(174, 262);
    ctx.quadraticCurveTo(184, 286, 196, 310);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(146, 312, 56, 7);
  flower(ctx, 158, 314, 0.8, '#e85d9e');
  flower(ctx, 174, 314, 0.8, '#f2b544');
  flower(ctx, 190, 314, 0.8, '#e85d75');
  // Door, wreath, lantern
  ctx.fillStyle = '#5f422a';
  rr(ctx, 228, 268, 46, 88, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,16,0.6)';
  ctx.lineWidth = 2.5;
  line(ctx, 243, 276, 243, 352, 'rgba(40,24,16,0.5)', 2.5);
  line(ctx, 259, 276, 259, 352, 'rgba(40,24,16,0.5)', 2.5);
  circ(ctx, 266, 314, 3.6, '#f2b544');
  if (!on('wreath-missing')) {
    ctx.beginPath();
    ctx.arc(251, 296, 13, 0, Math.PI * 2);
    ctx.strokeStyle = '#35704f';
    ctx.lineWidth = 7;
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circ(ctx, 251 + Math.cos(a) * 13, 296 + Math.sin(a) * 13, 2.6, '#e0453a');
    }
    tri(ctx, 251, 312, 242, 320, 246, 308, '#c23a54');
    tri(ctx, 251, 312, 260, 320, 256, 308, '#c23a54');
  }
  line(ctx, 292, 262, 292, 274, '#3a2c4a', 3);
  if (on('door-lantern')) {
    ell(ctx, 292, 288, 10, 13, '#6a6f8a');
    ctx.fillStyle = '#3a2c4a';
    ctx.fillRect(286, 272, 12, 4);
    ctx.fillRect(286, 300, 12, 4);
  } else {
    lantern(ctx, 292, 288, 0.9, '#ffb35c');
  }

  // Woodpile
  const logs = [[338, 348], [362, 348], [386, 348], [350, 330], [374, 330], [362, 313]];
  logs.forEach(([x, y], i) => {
    if (on('log-missing') && i === 5) return;
    circ(ctx, x, y, 12, '#a8743f');
    circ(ctx, x, y, 8, '#c99a63');
    circ(ctx, x, y, 3.6, '#a8743f');
  });

  // Deer in the clearing
  if (!on('deer-missing')) {
    const dx = 428, dy = 356;
    ell(ctx, dx, dy - 34, 30, 17, '#9a6a44');
    line(ctx, dx + 24, dy - 44, dx + 38, dy - 66, '#9a6a44', 11);
    ell(ctx, dx + 44, dy - 68, 11, 7.5, '#9a6a44', 0.4);
    circ(ctx, dx + 52, dy - 64, 3, '#4a3020');
    circ(ctx, dx + 42, dy - 70, 2.2, '#2c2440');
    ctx.strokeStyle = '#7a5230';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dx + 38, dy - 74);
      ctx.quadraticCurveTo(dx + 34 + s * 4, dy - 92, dx + 28 + s * 8, dy - 98);
      ctx.stroke();
      line(ctx, dx + 35 + s * 3, dy - 86, dx + 30 + s * 10, dy - 88, '#7a5230', 3);
    }
    for (const lx of [-20, -10, 16, 25]) line(ctx, dx + lx, dy - 22, dx + lx + (lx > 0 ? 2 : -2), dy, '#8a5c38', 6);
    ell(ctx, dx - 30, dy - 42, 7, 5, '#e8dcc4', -0.6);
    circ(ctx, dx - 8, dy - 40, 3.4, 'rgba(244,234,216,0.8)');
    circ(ctx, dx + 6, dy - 32, 3, 'rgba(244,234,216,0.8)');
  }

  // Signpost
  ctx.fillStyle = '#6e4f3a';
  ctx.fillRect(496, 322, 7, 52);
  ctx.save();
  ctx.translate(499, 330);
  if (on('signpost-arrow')) ctx.scale(-1, 1);
  ctx.fillStyle = '#a8743f';
  ctx.beginPath();
  ctx.moveTo(-24, -8);
  ctx.lineTo(14, -8);
  ctx.lineTo(26, 0);
  ctx.lineTo(14, 8);
  ctx.lineTo(-24, 8);
  ctx.closePath();
  ctx.fill();
  star(ctx, -8, 0, 6, '#fdf3e3');
  ctx.restore();

  // Path stones
  const stones = [[251, 368, 20], [244, 388, 24], [258, 406, 28]];
  stones.forEach(([x, y, w], i) => {
    if (on('stone-missing') && i === 1) return;
    ell(ctx, x, y, w, 7, '#8a8fa3');
    ell(ctx, x - 4, y - 2, w * 0.6, 4, '#a6abc0');
  });

  // Mushrooms and ferns
  mushroom(ctx, 92, 392, 1.15, on('mushroom-color') ? '#7d5fc0' : '#d64550');
  mushroom(ctx, 120, 400, 0.8, '#e88ca0');
  if (on('mushroom-added')) mushroom(ctx, 64, 404, 0.9, '#f2b544');
  ctx.strokeStyle = '#3f7d5a';
  ctx.lineWidth = 2.5;
  for (const [x, y] of scatter(71, 16, 16, 356, 544, 414)) {
    for (const a of [-0.7, -0.3, 0.1, 0.5]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.sin(a) * 10, y - 10, x + Math.sin(a) * 16, y - 15);
      ctx.stroke();
    }
  }

  // Fireflies
  const flies = scatter(83, 18, 330, 210, 540, 340);
  flies.forEach(([x, y], i) => {
    if (on('fireflies') && i % 2 === 0) return;
    glow(ctx, x, y, 9, 'rgba(255,240,160,0.55)');
    circ(ctx, x, y, 1.9, '#fff3b0');
  });
  glow(ctx, 220, 300, 130, 'rgba(255,190,110,0.14)');
}

const CABIN_DIFFS = [
  { id: 'owl-missing', x: 452, y: 172, r: 30, tier: 1, label: 'The owl has flown off' },
  { id: 'deer-missing', x: 430, y: 322, r: 44, tier: 1, label: 'The deer is gone' },
  { id: 'roof-color', x: 196, y: 206, r: 46, tier: 1, label: 'The roof changes colour' },
  { id: 'smoke-missing', x: 284, y: 128, r: 38, tier: 2, label: 'Chimney smoke is missing' },
  { id: 'window-curtain', x: 174, y: 286, r: 32, tier: 2, label: 'Curtains appear in the window' },
  { id: 'wreath-missing', x: 251, y: 296, r: 24, tier: 2, label: 'The door wreath is gone' },
  { id: 'door-lantern', x: 292, y: 288, r: 24, tier: 2, label: 'The door lantern goes out' },
  { id: 'roof-bird', x: 198, y: 180, r: 24, tier: 2, label: 'The roof bird is away' },
  { id: 'mushroom-color', x: 92, y: 378, r: 26, tier: 2, label: 'A mushroom changes colour' },
  { id: 'signpost-arrow', x: 499, y: 330, r: 28, tier: 2, label: 'The signpost points the other way' },
  { id: 'moon-craters', x: 84, y: 60, r: 30, tier: 3, label: 'The moon loses its craters' },
  { id: 'fireflies', x: 440, y: 272, r: 52, tier: 3, label: 'Half the fireflies vanish' },
  { id: 'log-missing', x: 362, y: 313, r: 22, tier: 3, label: 'A log is missing from the pile' },
  { id: 'mushroom-added', x: 64, y: 392, r: 22, tier: 3, label: 'An extra mushroom sprouts' },
  { id: 'stone-missing', x: 244, y: 388, r: 30, tier: 3, label: 'A path stone is missing' },
];

export const SCENES = [
  { id: 'harbor', name: 'Harbor Lights', tagline: 'Dusk over the little harbour', paint: paintHarbor, differences: HARBOR_DIFFS },
  { id: 'garden', name: 'Garden Picnic', tagline: 'Tea, cake and butterflies', paint: paintGarden, differences: GARDEN_DIFFS },
  { id: 'market', name: 'Night Market', tagline: 'Lanterns, stalls and steam', paint: paintMarket, differences: MARKET_DIFFS },
  { id: 'cabin', name: 'Forest Cabin', tagline: 'Fireflies and a quiet clearing', paint: paintCabin, differences: CABIN_DIFFS },
];

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}
