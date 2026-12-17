// The three things that move by themselves: Doug, the crab and the koi.
const pick = (rand, [lo, hi]) => lo + rand() * (hi - lo);

export function makeActors(L, rand) {
  const { pond } = L;
  const koi = pond ? [0, 1].map((i) => ({
    x: pick(rand, [pond.x0 + 6, pond.x1 - 12]), y: 2 + i * 2, dir: i ? -1 : 1, speed: 5 + i * 2, white: i === 1, dart: 0, t: rand() * 9,
  })) : [];
  return {
    fig: { x: (L.gaps[0][0] + L.gaps[0][1]) / 2, to: null, dir: 1, step: 0, wave: 0, rest: 2, look: 0 },
    crab: { x: (L.crabRange[0] + L.crabRange[1]) / 2, to: null, step: 0, rest: 1, duck: 0 },
    koi,
  };
}

export function updateFigure(f, S, dt) {
  if (f.wave > 0) { f.wave -= dt; return; }
  f.look -= dt;
  if (f.to === null) {
    f.rest -= dt;
    if (f.rest <= 0) f.to = pick(S.rand, S.L.gaps[Math.floor(S.rand() * S.L.gaps.length)]);
    return;
  }
  const gap = f.to - f.x;
  if (Math.abs(gap) < 0.7) {
    f.to = null;
    f.rest = 3 + S.rand() * 6;
    // Sometimes he stops to look up at the bamboo, as in the photograph.
    if (S.rand() < 0.5) f.look = 2.5;
    return;
  }
  f.dir = Math.sign(gap);
  f.x += f.dir * 15 * dt;
  f.step += dt;
}

export function figureFrame(f) {
  if (f.wave > 0) return Math.floor(f.wave * 5) % 2 ? "figWave" : "figStand";
  if (f.to !== null) return Math.floor(f.step / 0.17) % 2 ? "figWalkA" : "figWalkB";
  return f.look > 0 ? "figLook" : "figStand";
}

export function updateCrab(c, S, dt) {
  if (c.duck > 0) { c.duck -= dt; return; }
  // It holds still while pointed at, so it can be clicked.
  if (S.hover === "build") { c.step += dt; return; }
  if (c.to === null) {
    c.rest -= dt;
    if (c.rest <= 0) c.to = pick(S.rand, S.L.crabRange);
    return;
  }
  const gap = c.to - c.x;
  if (Math.abs(gap) < 0.6) {
    c.to = null;
    c.rest = 1 + S.rand() * 4;
    return;
  }
  c.x += Math.sign(gap) * 8 * dt;
  c.step += dt;
}

export function crabFrame(c, S) {
  if (S.hover === "build") return Math.floor(c.step / 0.22) % 2 ? "crabSnap" : "crabA";
  if (c.to !== null && c.duck <= 0) return Math.floor(c.step / 0.14) % 2 ? "crabA" : "crabB";
  return "crabA";
}

export function updateKoi(k, S, dt) {
  const { pond } = S.L;
  k.t += dt;
  const speed = k.dart > 0 ? 34 : k.speed;
  k.dart -= dt;
  k.x += k.dir * speed * dt;
  if (k.x < pond.x0 + 4) { k.x = pond.x0 + 4; k.dir = 1; }
  if (k.x > pond.x1 - 12) { k.x = pond.x1 - 12; k.dir = -1; }
  if (k.dart <= 0 && S.rand() < dt * 0.12) k.dir *= -1;
  if (S.rand() < dt * 0.1) S.fx.ripples.push({ x: k.x + 4, y: pond.surface, r: 0, max: 5, water: true });
}

// A tap on the glass: the koi dart, the crab ducks, the fireflies scatter.
export function startle(S, x, y) {
  S.fx.ripples.push({ x, y, r: 0, max: 9, water: false });
  for (const k of S.actors.koi) { k.dart = 0.9; k.dir = k.x + 4 < x ? -1 : 1; }
  S.actors.crab.duck = 1.1;
  S.actors.crab.to = null;
  for (const f of S.fx.flies) { f.vx += (f.x - x) * 1.5; f.vy += (f.y - y) * 1.5; }
}
