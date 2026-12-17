// Small moving things: leaves, dust in the light, fireflies, rain, ripples, sparkles,
// and drops running down the glass. Each list is plain data; update moves it and draw paints it.
import { PAL } from "./palette.mjs";

export const makeFx = () => ({ leaves: [], motes: [], flies: [], rain: [], splashes: [], ripples: [], sparkles: [], drops: [] });

const keep = (list, alive) => { let n = 0; for (const p of list) if (alive(p)) list[n++] = p; list.length = n; };

export function seedFx(S) {
  const { inner, gy } = S.L;
  const fx = S.fx;
  for (const list of Object.values(fx)) list.length = 0;
  const w = inner.x1 - inner.x0, h = gy - inner.y0;
  for (let i = 0; i < Math.round(w / 9); i++) fx.motes.push({ x: inner.x0 + S.rand() * w, y: inner.y0 + S.rand() * h, t: S.rand() * 9 });
  for (let i = 0; S.def.fx?.flies && i < Math.round(w / 14) + 3; i++) {
    fx.flies.push({ x: inner.x0 + S.rand() * w, y: inner.y0 + h * (0.35 + S.rand() * 0.6), vx: 0, vy: 0, t: S.rand() * 9 });
  }
}

export function updateFx(S, dt) {
  const { L, fx, rand } = S;
  const { inner, gy, pond } = L;
  const inWater = (x) => pond !== null && x >= pond.x0 && x < pond.x1;
  const floorAt = (x) => (inWater(x) ? pond.surface : L.ground(Math.round(x)));
  // Leaves fall from the slot the place names (its tallest plant), if it names one.
  const tree = S.def.fx?.leaves;

  if (tree && rand() < dt * 0.35) fx.leaves.push({ x: L.at[tree] + 4 + rand() * (L.w[tree] - 6), y: inner.y0 + 8 + rand() * L.tallH * 0.4, t: rand() * 6, land: 0 });
  for (const p of fx.leaves) {
    if (p.land > 0) { p.land += dt; continue; }
    p.t += dt;
    p.y += 7 * dt;
    p.x += Math.sin(p.t * 2.2) * 9 * dt + 2 * dt;
    if (p.y >= floorAt(p.x) - 1 || p.x > inner.x1 - 2) p.land = 0.01;
  }
  keep(fx.leaves, (p) => p.land < 5);

  for (const p of fx.motes) {
    p.t += dt;
    p.x += Math.sin(p.t * 0.5) * 1.5 * dt;
    p.y += Math.cos(p.t * 0.37) * 1.2 * dt - 0.4 * dt;
    if (p.y < inner.y0 + 2) p.y = gy - 4;
  }

  for (const f of fx.flies) {
    f.t += dt;
    f.vx += (rand() - 0.5) * 30 * dt;
    f.vy += (rand() - 0.5) * 30 * dt;
    // Fireflies drift toward the pointer.
    if (S.pointer) {
      const dx = S.pointer.x - f.x, dy = S.pointer.y - f.y;
      const far = Math.hypot(dx, dy) + 1;
      if (far < 60) { f.vx += (dx / far) * 16 * dt; f.vy += (dy / far) * 16 * dt; }
    }
    f.vx *= 1 - 1.5 * dt;
    f.vy *= 1 - 1.5 * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    if (f.x < inner.x0 + 3) { f.x = inner.x0 + 3; f.vx = Math.abs(f.vx); }
    if (f.x > inner.x1 - 4) { f.x = inner.x1 - 4; f.vx = -Math.abs(f.vx); }
    if (f.y < inner.y0 + 4) { f.y = inner.y0 + 4; f.vy = Math.abs(f.vy); }
    if (f.y > gy - 3) { f.y = gy - 3; f.vy = -Math.abs(f.vy); }
  }

  if (S.rain > 0) {
    S.rain -= dt;
    const perSecond = (inner.x1 - inner.x0) * 0.7;
    for (let n = perSecond * dt + rand(); n >= 1; n--) fx.rain.push({ x: inner.x0 + 1 + rand() * (inner.x1 - inner.x0 - 2), y: inner.y0 + 1 });
  }
  for (const p of fx.rain) {
    p.y += 120 * dt;
    if (p.y >= floorAt(p.x)) {
      p.dead = true;
      if (inWater(p.x)) fx.ripples.push({ x: p.x, y: pond.surface, r: 0, max: 3, water: true });
      else fx.splashes.push({ x: p.x, y: floorAt(p.x) - 1, life: 0.18 });
    }
  }
  keep(fx.rain, (p) => !p.dead);
  for (const p of fx.splashes) p.life -= dt;
  keep(fx.splashes, (p) => p.life > 0);

  for (const p of fx.ripples) p.r += (p.water ? 7 : 22) * dt;
  keep(fx.ripples, (p) => p.r < p.max);
  for (const p of fx.sparkles) p.life -= dt;
  keep(fx.sparkles, (p) => p.life > 0);

  // Condensation: now and then a drop runs down the inside of the glass.
  if (rand() < dt * 0.25) fx.drops.push({ x: Math.round(inner.x0 + 2 + rand() * (inner.x1 - inner.x0 - 4)), y: inner.y0 + 2, speed: 5 + rand() * 9, end: inner.y0 + 20 + rand() * (gy - inner.y0 - 30) });
  for (const p of fx.drops) p.y += p.speed * dt;
  keep(fx.drops, (p) => p.y < p.end);
}

const dot = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(Math.round(x), Math.round(y), w, h); };

// Painted before the night light map, so they darken with the scene.
export function drawFx(g, S) {
  const { fx } = S;
  for (const p of fx.leaves) {
    if (p.land > 0) { dot(g, PAL.G, p.x, p.y, 2, 1); continue; }
    const tilt = Math.sin(p.t * 2.2) > 0;
    dot(g, PAL.l, p.x, p.y, 2, 1);
    dot(g, PAL.g, p.x + (tilt ? 1 : 0), p.y + 1);
  }
  for (const p of fx.rain) dot(g, "#d6ecf2", p.x, p.y - 3, 1, 3);
  for (const p of fx.splashes) { dot(g, "#d6ecf2", p.x - 1, p.y); dot(g, "#d6ecf2", p.x + 1, p.y); }
  for (const p of fx.ripples) {
    if (!p.water) continue;
    const r = Math.round(p.r);
    dot(g, PAL.h, p.x - r - 1, p.y, 2, 1);
    dot(g, PAL.h, p.x + r, p.y, 2, 1);
  }
}

// Painted after the light map: things that glow or sit on the glass.
export function drawGlow(g, S) {
  const { fx } = S;
  if (S.night < 0.5) {
    g.globalAlpha = 0.5;
    for (const p of fx.motes) if (Math.sin(p.t * 1.3) > -0.3) dot(g, "#fff", p.x, p.y);
    g.globalAlpha = 1;
  } else {
    for (const f of fx.flies) {
      const on = Math.sin(f.t * 2.1) > -0.2;
      if (on) dot(g, "#eaff9a", f.x, f.y);
    }
  }
  for (const p of fx.ripples) {
    if (p.water) continue;
    const r = Math.round(p.r);
    g.globalAlpha = 1 - p.r / p.max;
    dot(g, "#fff", p.x - r, p.y - r, r * 2 + 1, 1);
    dot(g, "#fff", p.x - r, p.y + r, r * 2 + 1, 1);
    dot(g, "#fff", p.x - r, p.y - r, 1, r * 2 + 1);
    dot(g, "#fff", p.x + r, p.y - r, 1, r * 2 + 1);
    g.globalAlpha = 1;
  }
  for (const p of fx.sparkles) {
    const big = p.life > 0.18 && p.life < 0.42;
    // A white star with dark tips, so it shows on the pale wall as well as in the dark.
    const arm = big ? 2 : 1;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      dot(g, PAL.k, p.x + dx * (arm + 1), p.y + dy * (arm + 1));
      for (let i = 1; i <= arm; i++) dot(g, i === arm ? PAL.y : "#fff", p.x + dx * i, p.y + dy * i);
    }
    dot(g, "#fff", p.x, p.y);
  }
  g.globalAlpha = 0.55;
  for (const p of fx.drops) { dot(g, "#fff", p.x, p.y, 1, 2); dot(g, "#fff", p.x, p.y - 3); }
  g.globalAlpha = 1;
}
