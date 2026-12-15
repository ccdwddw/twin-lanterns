// game.js — level state, the render loop, markers and effects, HUD sync,
// and click handling for both panels.

import { PANEL_W, PANEL_H, sparkle } from './paint.js';
import { sceneById } from './scenes.js';
import { DIFFICULTIES, pickDifferences, differenceAt, starRating, formatTime } from './differences.js';
import { soundFound, soundWrong, soundHint, soundWin, soundLose, setMuted, isMuted } from './sound.js';

const SCALE = 2; // backing-store pixels per panel unit, for crisp panels

export class SpotGame {
  constructor(dom) {
    this.dom = dom;
    this.panels = [dom.canvasA, dom.canvasB].map((canvas) => {
      canvas.width = PANEL_W * SCALE;
      canvas.height = PANEL_H * SCALE;
      return { canvas, ctx: canvas.getContext('2d'), scene: null };
    });
    this.effects = [];
    this.hintUntil = 0;
    this.hintTarget = null;
    this.pointer = null; // {panel, x, y} in panel units
    this.magnifier = false;
    this.frozenSeconds = null;
    this.combo = 0;
    this.lastFindAt = 0;
    this.bindInput();
    requestAnimationFrame(() => this.frame());
  }

  // ---------------------------------------------------------- level setup
  startLevel(sceneId, difficultyId, seed) {
    this.scene = sceneById(sceneId);
    this.difficulty = DIFFICULTIES[difficultyId] ?? DIFFICULTIES.normal;
    this.seed = seed ?? Math.floor(Math.random() * 1e9);
    this.differences = pickDifferences(this.scene, this.difficulty, this.seed);
    this.foundCount = 0;
    this.mistakes = 0;
    this.hintsLeft = this.difficulty.hints;
    this.hintsUsed = 0;
    this.elapsedBase = 0;
    this.startedAt = performance.now();
    this.running = true;
    this.over = null;
    this.effects = [];
    this.hintTarget = null;
    this.combo = 0;
    this.renderScenes();
    this.syncChrome();
    this.say(`Find ${this.difficulty.count} differences between the twin pictures. Click either picture to mark one.`);
  }

  renderScenes() {
    const active = new Set(this.differences.map((d) => d.id));
    this.panels.forEach((panel, i) => {
      const off = document.createElement('canvas');
      off.width = PANEL_W * SCALE;
      off.height = PANEL_H * SCALE;
      const ctx = off.getContext('2d');
      ctx.scale(SCALE, SCALE);
      this.scene.paint(ctx, i === 0 ? new Set() : active);
      panel.scene = off;
    });
  }

  elapsedSeconds() {
    if (this.frozenSeconds !== null) return this.frozenSeconds;
    if (!this.running) return this.elapsedBase;
    return this.elapsedBase + (performance.now() - this.startedAt) / 1000;
  }

  remaining() {
    return this.differences.length - this.foundCount;
  }

  // -------------------------------------------------------------- actions
  clickPanel(panelIndex, x, y) {
    if (this.over || !this.running) return;
    const hit = differenceAt(this.differences, x, y);
    if (hit) {
      hit.found = true;
      hit.foundAt = performance.now();
      this.foundCount += 1;
      const now = performance.now();
      this.combo = now - this.lastFindAt < 6000 ? this.combo + 1 : 0;
      this.lastFindAt = now;
      this.effects.push({ type: 'found', x: hit.x, y: hit.y, r: hit.r, t0: now });
      soundFound(this.combo);
      if (this.hintTarget === hit) this.hintTarget = null;
      this.say(`Found it — ${hit.label}. ${this.remaining()} to go.`);
      if (this.remaining() === 0) this.finish(true);
    } else {
      this.mistakes += 1;
      this.elapsedBase += 5;
      this.combo = 0;
      this.effects.push({ type: 'wrong', x, y, panel: panelIndex, t0: performance.now() });
      soundWrong();
      const hearts = this.difficulty.mistakes - this.mistakes;
      this.shake(panelIndex);
      if (hearts <= 0) {
        this.say('Out of hearts — the remaining differences are circled for you.');
        this.finish(false);
      } else {
        this.say(`Not there. +5 seconds, ${hearts} ${hearts === 1 ? 'heart' : 'hearts'} left.`);
      }
    }
    this.syncChrome();
  }

  useHint() {
    if (this.over || !this.running || this.hintsLeft <= 0) return;
    const unfound = this.differences.filter((d) => !d.found);
    if (!unfound.length) return;
    this.hintTarget = unfound[Math.floor(Math.random() * unfound.length)];
    this.hintUntil = performance.now() + 2600;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.elapsedBase += 10;
    soundHint();
    this.say('A lantern glows near one difference… (+10 seconds)');
    this.syncChrome();
  }

  finish(won) {
    this.elapsedBase = this.elapsedSeconds();
    this.running = false;
    this.over = won ? 'win' : 'lose';
    if (won) {
      soundWin();
      const now = performance.now();
      for (const d of this.differences) {
        this.effects.push({ type: 'sparkle', x: d.x, y: d.y, t0: now + Math.random() * 500 });
      }
    } else {
      soundLose();
    }
    this.showOverlay(won);
    this.syncChrome();
  }

  // ------------------------------------------------------------ rendering
  frame() {
    const now = performance.now();
    this.panels.forEach((panel, i) => this.drawPanel(panel, i, now));
    this.effects = this.effects.filter((e) => now - e.t0 < 1400);
    if (this.running && now - (this.lastHudAt ?? 0) > 200) {
      this.lastHudAt = now;
      this.dom.timer.textContent = formatTime(this.elapsedSeconds());
      const urgent = this.elapsedSeconds() > this.difficulty.parSeconds;
      this.dom.timer.classList.toggle('over-par', urgent);
    }
    requestAnimationFrame(() => this.frame());
  }

  drawPanel(panel, index, now) {
    const { ctx } = panel;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    if (panel.scene) ctx.drawImage(panel.scene, 0, 0, PANEL_W, PANEL_H);

    // Hint glow on both panels
    if (this.hintTarget && now < this.hintUntil) {
      const d = this.hintTarget;
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 1.9 * pulse);
      g.addColorStop(0, 'rgba(255,224,130,0.0)');
      g.addColorStop(0.75, 'rgba(255,224,130,0.28)');
      g.addColorStop(1, 'rgba(255,224,130,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 1.9 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,214,90,0.95)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Found markers, mirrored on both panels
    for (const d of this.differences ?? []) {
      if (d.found) this.drawMarker(ctx, d, now);
      else if (this.over === 'lose') this.drawReveal(ctx, d);
    }

    // Transient effects
    for (const e of this.effects) {
      const age = (now - e.t0) / 1000;
      if (age < 0) continue;
      if (e.type === 'wrong' && e.panel === index) this.drawWrong(ctx, e, age);
      if (e.type === 'sparkle') this.drawSparkles(ctx, e, age);
      if (e.type === 'found') this.drawSparkles(ctx, e, age);
    }

    // Magnifier lens
    if (this.magnifier && this.pointer && this.pointer.panel === index && !this.over) {
      this.drawLens(panel, this.pointer.x, this.pointer.y);
    }
  }

  drawMarker(ctx, d, now) {
    const age = Math.min(1, (now - (d.foundAt ?? 0)) / 320);
    const pop = 1 + (1 - age) * 0.55;
    const r = (d.r + 5) * pop;
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#2fbf71';
    ctx.lineWidth = 3.6;
    ctx.stroke();
    // Check badge at the ring's top right
    const bx = d.x + r * 0.72;
    const by = d.y - r * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#2fbf71';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 4.5, by + 0.5);
    ctx.lineTo(bx - 1.2, by + 3.8);
    ctx.lineTo(bx + 4.8, by - 3.6);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  drawReveal(ctx, d) {
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(232,93,117,0.95)';
    ctx.lineWidth = 3.4;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawWrong(ctx, e, age) {
    const alpha = Math.max(0, 1 - age / 0.8);
    const r = 13 + age * 10;
    ctx.strokeStyle = `rgba(232,69,84,${alpha})`;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(e.x - r * 0.6, e.y - r * 0.6);
    ctx.lineTo(e.x + r * 0.6, e.y + r * 0.6);
    ctx.moveTo(e.x + r * 0.6, e.y - r * 0.6);
    ctx.lineTo(e.x - r * 0.6, e.y + r * 0.6);
    ctx.stroke();
  }

  drawSparkles(ctx, e, age) {
    if (age > 1.1) return;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + e.x * 0.01;
      const dist = 12 + age * 46;
      const x = e.x + Math.cos(a) * dist;
      const y = e.y + Math.sin(a) * dist - age * 14;
      const size = Math.max(0, 7 * (1 - age / 1.1));
      if (size > 0.4) sparkle(ctx, x, y, size, i % 2 ? '#ffd968' : '#ffffff');
    }
  }

  drawLens(panel, x, y) {
    const { ctx } = panel;
    const R = 74;
    const zoom = 2.1;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#1d2447';
    ctx.fillRect(x - R, y - R, R * 2, R * 2);
    if (panel.scene) {
      const sw = (R * 2 * SCALE) / zoom;
      ctx.drawImage(
        panel.scene,
        x * SCALE - sw / 2, y * SCALE - sw / 2, sw, sw,
        x - R, y - R, R * 2, R * 2,
      );
    }
    for (const d of this.differences) {
      if (!d.found) continue;
      ctx.beginPath();
      ctx.arc(x + (d.x - x) * zoom, y + (d.y - y) * zoom, (d.r + 5) * zoom, 0, Math.PI * 2);
      ctx.strokeStyle = '#2fbf71';
      ctx.lineWidth = 3.6;
      ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.strokeStyle = '#f2b544';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + R * 0.72, y + R * 0.72);
    ctx.lineTo(x + R * 0.72 + 26, y + R * 0.72 + 26);
    ctx.strokeStyle = '#8a5c2e';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  shake(panelIndex) {
    const el = this.dom.figures[panelIndex];
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  // ------------------------------------------------------------------ HUD
  say(text) {
    this.dom.message.textContent = text;
  }

  syncChrome() {
    const total = this.differences.length;
    this.dom.foundCount.textContent = `${this.foundCount} / ${total}`;
    this.dom.remaining.textContent = this.remaining() === 0
      ? 'All found!'
      : `${this.remaining()} remaining`;
    this.dom.pips.innerHTML = this.differences
      .map((d) => `<span class="pip${d.found ? ' lit' : ''}"></span>`)
      .join('');
    const hearts = this.difficulty.mistakes - this.mistakes;
    this.dom.hearts.innerHTML = Array.from({ length: this.difficulty.mistakes }, (_, i) =>
      `<span class="heart${i < hearts ? '' : ' lost'}">♥</span>`).join('');
    this.dom.hintBtn.textContent = `Hint (${this.hintsLeft})`;
    this.dom.hintBtn.disabled = this.hintsLeft <= 0 || !!this.over;
    this.dom.sceneName.textContent = this.scene.name;
    this.dom.sceneTagline.textContent = this.scene.tagline;
    this.dom.timer.textContent = formatTime(this.elapsedSeconds());
    for (const btn of this.dom.sceneTabs) {
      btn.classList.toggle('active', btn.dataset.scene === this.scene.id);
    }
    for (const btn of this.dom.diffTabs) {
      btn.classList.toggle('active', btn.dataset.difficulty === this.difficulty.id);
    }
    if (!this.over) this.dom.overlay.classList.add('hidden');
  }

  showOverlay(won) {
    const seconds = this.elapsedSeconds();
    const stars = won ? starRating(this.difficulty, seconds, this.mistakes, this.hintsUsed) : 0;
    this.dom.overlayTitle.textContent = won ? 'Every difference found!' : 'Out of hearts';
    this.dom.overlayStars.innerHTML = [1, 2, 3]
      .map((i) => `<span class="star${i <= stars ? ' lit' : ''}">★</span>`)
      .join('');
    this.dom.overlayStats.textContent = won
      ? `${this.scene.name} · ${this.difficulty.name} · time ${formatTime(seconds)} (par ${formatTime(this.difficulty.parSeconds)}) · ${this.mistakes} wrong clicks · ${this.hintsUsed} hints`
      : `You found ${this.foundCount} of ${this.differences.length} in ${this.scene.name}. The dashed rings show the rest.`;
    this.dom.overlay.classList.remove('hidden');
  }

  // ---------------------------------------------------------------- input
  bindInput() {
    this.panels.forEach((panel, index) => {
      const toPanel = (event) => {
        const rect = panel.canvas.getBoundingClientRect();
        return {
          x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
          y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
        };
      };
      panel.canvas.addEventListener('pointerdown', (event) => {
        const p = toPanel(event);
        this.clickPanel(index, p.x, p.y);
      });
      panel.canvas.addEventListener('pointermove', (event) => {
        const p = toPanel(event);
        this.pointer = { panel: index, x: p.x, y: p.y };
      });
      panel.canvas.addEventListener('pointerleave', () => {
        if (this.pointer?.panel === index) this.pointer = null;
      });
    });
  }

  toggleMagnifier() {
    this.magnifier = !this.magnifier;
    this.dom.lensBtn.classList.toggle('active', this.magnifier);
    this.say(this.magnifier ? 'Magnifier on — hover a picture to zoom in.' : 'Magnifier off.');
  }

  toggleSound() {
    setMuted(!isMuted());
    this.dom.soundBtn.textContent = isMuted() ? 'Sound off' : 'Sound on';
    this.dom.soundBtn.classList.toggle('active', !isMuted());
  }

  // ------------------------------------------- staged states for screenshots
  // The kit's shots.json pattern: ?shot=… deals a fixed seed and stages a
  // real mid-game moment so screenshots show the game itself, honestly.
  stageForShot(kind) {
    const now = performance.now();
    if (kind === 'start') {
      this.frozenSeconds = 0;
    } else if (kind === 'play') {
      this.debugFind(4, now);
      this.frozenSeconds = 47;
      this.say(`Found it — ${this.differences.filter((d) => d.found).at(-1).label}. ${this.remaining()} to go.`);
    } else if (kind === 'hint') {
      this.debugFind(5, now);
      this.hintTarget = this.differences.find((d) => !d.found);
      this.hintUntil = now + 60_000;
      this.hintsLeft -= 1;
      this.hintsUsed += 1;
      this.frozenSeconds = 83;
      this.say('A lantern glows near one difference… (+10 seconds)');
    } else if (kind === 'win') {
      this.debugFind(this.differences.length, now);
      this.frozenSeconds = 96;
      this.finish(true);
      this.effects = this.differences.map((d) => ({ type: 'sparkle', x: d.x, y: d.y, t0: now - 260 }));
    }
    this.syncChrome();
  }

  debugFind(count, now) {
    let done = 0;
    for (const d of this.differences) {
      if (done >= count) break;
      if (!d.found) {
        d.found = true;
        d.foundAt = now - 900;
        this.foundCount += 1;
        done += 1;
      }
    }
  }
}
