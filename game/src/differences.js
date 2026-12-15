// differences.js — difficulty sets, seeded selection of a level's
// differences from a scene pool, and click hit-testing.

export const DIFFICULTIES = {
  easy: {
    id: 'easy', name: 'Easy', count: 5, quota: { 1: 2, 2: 3, 3: 0 },
    parSeconds: 120, hints: 3, mistakes: 4,
    blurb: '5 differences, gentle ones',
  },
  normal: {
    id: 'normal', name: 'Normal', count: 7, quota: { 1: 2, 2: 3, 3: 2 },
    parSeconds: 200, hints: 3, mistakes: 3,
    blurb: '7 differences, some sneaky',
  },
  hard: {
    id: 'hard', name: 'Hard', count: 10, quota: { 1: 2, 2: 4, 3: 4 },
    parSeconds: 330, hints: 2, mistakes: 3,
    blurb: '10 differences, sharp eyes only',
  },
};

// Small deterministic RNG so a seed always deals the same level.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(list, rand) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Pick this level's differences: fixed tier quotas per difficulty, seeded.
export function pickDifferences(scene, difficulty, seed) {
  const rand = mulberry32(seed);
  const picked = [];
  for (const tier of [1, 2, 3]) {
    const pool = shuffled(scene.differences.filter((d) => d.tier === tier), rand);
    picked.push(...pool.slice(0, difficulty.quota[tier]));
  }
  // Top up from whatever is left if a pool ever runs short.
  if (picked.length < difficulty.count) {
    const rest = shuffled(scene.differences.filter((d) => !picked.includes(d)), rand);
    picked.push(...rest.slice(0, difficulty.count - picked.length));
  }
  return picked.map((d) => ({ ...d, found: false }));
}

// The unfound difference a click at panel point (x, y) lands on, if any.
// Nearest centre wins when radii overlap; a small grace margin keeps
// near-misses kind.
export function differenceAt(differences, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of differences) {
    if (d.found) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r + 6 && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

// Star rating for a finished level: time against par, mistakes, hints.
export function starRating(difficulty, seconds, mistakes, hintsUsed) {
  let stars = 3;
  if (seconds > difficulty.parSeconds) stars -= 1;
  if (seconds > difficulty.parSeconds * 1.8) stars -= 1;
  if (mistakes >= 2) stars -= 1;
  if (hintsUsed >= 2) stars -= 1;
  return Math.max(1, Math.min(3, stars));
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${m}:${String(rest).padStart(2, '0')}`;
}
