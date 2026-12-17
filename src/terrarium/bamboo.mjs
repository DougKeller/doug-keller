// Draws the bamboo grove and the bridge, which are sized to the scene and so cannot be fixed sprites.
// Four stalks, each taller than the last: one for each place on the experience timeline.
import { canvas } from "./bake.mjs";
import { PAL } from "./palette.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

function blade(g, x, y, dir, rand) {
  const len = 4 + Math.floor(rand() * 3);
  const light = rand() < 0.5 ? PAL.l : PAL.g;
  for (let i = 0; i < len; i++) {
    const bx = x + dir * i, by = y + Math.floor(i * 0.6);
    px(g, i < len - 1 ? PAL.g : PAL.G, bx, by + 1);
    px(g, light, bx, by);
  }
}

function branch(g, x, y, dir, rand) {
  const reach = 3 + Math.floor(rand() * 4);
  for (let i = 1; i <= reach; i++) px(g, PAL.G, x + dir * i, y - Math.floor(i / 2));
  const tipX = x + dir * reach, tipY = y - Math.floor(reach / 2);
  blade(g, tipX, tipY, dir, rand);
  blade(g, tipX - dir, tipY - 2, dir, rand);
  if (rand() < 0.6) blade(g, tipX, tipY + 1, -dir, rand);
}

export function makeBamboo(w, h, rand) {
  const c = canvas(w, h);
  const g = c.getContext("2d");
  const stalks = [
    { x: 7, height: 0.46, thick: 2 },
    { x: 16, height: 0.64, thick: 3 },
    { x: 25, height: 0.82, thick: 3 },
    { x: 33, height: 0.99, thick: 3 },
  ];
  for (const s of stalks) {
    const tall = Math.round(h * s.height);
    const top = h - tall;
    let node = h - 5 - Math.floor(rand() * 4);
    for (let y = h - 1; y >= top; y--) {
      const taper = y - top < 5 ? Math.max(1, s.thick - 1 - (y - top < 2 ? 1 : 0)) : s.thick;
      px(g, PAL.G, s.x, y);
      if (taper > 1) px(g, PAL.g, s.x + 1, y);
      if (taper > 2) px(g, PAL.l, s.x + 2, y);
      if (y === node) {
        px(g, PAL.d, s.x - (taper > 2 ? 1 : 0), y, taper + (taper > 2 ? 1 : 0), 1);
        px(g, PAL.l, s.x, y - 1, taper, 1);
        // Leaves grow from the nodes on the upper part of each stalk.
        if (y - top < tall * 0.62 && y - top > 3) branch(g, rand() < 0.5 ? s.x : s.x + taper - 1, y - 1, rand() < 0.5 ? -1 : 1, rand);
        node -= 9 + Math.floor(rand() * 4);
      }
    }
    branch(g, s.x, top + 2, -1, rand);
    branch(g, s.x + 1, top + 1, 1, rand);
  }
  return c;
}

// A vermilion footbridge that arcs over the pond. Its deck follows the same curve as layout.walk.
export function makeBridge(L) {
  const x0 = L.pond.x0 - 2, w = L.pond.x1 - L.pond.x0 + 4;
  const c = canvas(w, 12);
  const g = c.getContext("2d");
  const top = L.gy - 9; // the canvas's first row, in scene rows
  for (let i = 0; i < w; i++) {
    const deck = L.walk(x0 + i) - top;
    px(g, PAL.r, i, deck);
    px(g, PAL.R, i, deck + 1);
    px(g, PAL.R, i, deck - 3);
    if (i % 5 === 2 || i === 0 || i === w - 1) px(g, PAL.r, i, deck - 3, 1, 3);
  }
  return { img: c, x: x0, y: top };
}

// Vines hanging from the lid.
export function drawVines(g, L, rand) {
  const { inner } = L;
  const count = Math.max(3, Math.round((inner.x1 - inner.x0) / 45));
  for (let n = 0; n < count; n++) {
    let x = inner.x0 + 4 + Math.floor(rand() * (inner.x1 - inner.x0 - 8));
    const len = 6 + Math.floor(rand() * Math.min(60, (L.gy - inner.y0) * 0.22));
    for (let i = 0; i < len; i++) {
      if (i % 3 === 2) x += rand() < 0.5 ? -1 : 1;
      x = Math.min(inner.x1 - 2, Math.max(inner.x0 + 1, x));
      px(g, PAL.G, x, inner.y0 + i);
      if (i % 4 === 1) px(g, i % 8 === 1 ? PAL.l : PAL.g, x + (i % 8 === 1 ? 1 : -1), inner.y0 + i, 1, 2);
    }
    px(g, PAL.l, x, inner.y0 + len, 1, 2);
  }
}
