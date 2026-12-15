// main.js — boot: grab the DOM, wire the controls and keyboard, deal the
// first level. Also honours ?shot=start|play|hint|win&seed=N&scene=id so
// screenshots can stage a fixed, honest moment of the real game.

import { SpotGame } from './game.js';
import { SCENES } from './scenes.js';

const $ = (id) => document.getElementById(id);

const dom = {
  canvasA: $('panel-a'),
  canvasB: $('panel-b'),
  figures: [$('figure-a'), $('figure-b')],
  foundCount: $('found-count'),
  remaining: $('remaining'),
  pips: $('pips'),
  timer: $('timer'),
  hearts: $('hearts'),
  hintBtn: $('hint-btn'),
  lensBtn: $('lens-btn'),
  soundBtn: $('sound-btn'),
  sceneName: $('scene-name'),
  sceneTagline: $('scene-tagline'),
  message: $('message'),
  overlay: $('overlay'),
  overlayTitle: $('overlay-title'),
  overlayStars: $('overlay-stars'),
  overlayStats: $('overlay-stats'),
  sceneTabs: [...document.querySelectorAll('[data-scene]')],
  diffTabs: [...document.querySelectorAll('[data-difficulty]')],
};

const game = new SpotGame(dom);
let sceneId = 'harbor';
let difficultyId = 'normal';

function deal(seed) {
  game.frozenSeconds = null;
  game.startLevel(sceneId, difficultyId, seed);
}

for (const btn of dom.sceneTabs) {
  btn.addEventListener('click', () => {
    sceneId = btn.dataset.scene;
    deal();
  });
}
for (const btn of dom.diffTabs) {
  btn.addEventListener('click', () => {
    difficultyId = btn.dataset.difficulty;
    deal();
  });
}

$('restart-btn').addEventListener('click', () => deal(game.seed));
$('new-btn').addEventListener('click', () => deal());
$('next-btn').addEventListener('click', nextScene);
$('again-btn').addEventListener('click', () => deal());
dom.hintBtn.addEventListener('click', () => game.useHint());
dom.lensBtn.addEventListener('click', () => game.toggleMagnifier());
dom.soundBtn.addEventListener('click', () => game.toggleSound());

function nextScene() {
  const i = SCENES.findIndex((s) => s.id === sceneId);
  sceneId = SCENES[(i + 1) % SCENES.length].id;
  deal();
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') game.useHint();
  else if (key === 'r') deal(game.seed);
  else if (key === 'n') nextScene();
  else if (key === 'm') game.toggleMagnifier();
  else if (key === '1') { difficultyId = 'easy'; deal(); }
  else if (key === '2') { difficultyId = 'normal'; deal(); }
  else if (key === '3') { difficultyId = 'hard'; deal(); }
});

// First deal, or a staged screenshot moment when ?shot= is present.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  sceneId = params.get('scene') ?? 'harbor';
  difficultyId = params.get('difficulty') ?? 'normal';
  const seed = Number(params.get('seed') ?? 7);
  game.startLevel(sceneId, difficultyId, seed);
  game.stageForShot(shot);
} else {
  deal();
}
