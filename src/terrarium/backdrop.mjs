// Everything that does not move and is the same in every place: the room, the shelf, the tank's
// frame and the layers of ground seen through the glass. The place paints its own scenery in between.
import { canvas, rng } from "./bake.mjs";
import { PAL, ROOM } from "./palette.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

function room(g, L) {
  px(g, ROOM.wall, 0, 0, L.W, L.H);
  for (let x = 11; x < L.W; x += 23) px(g, ROOM.wallShade, x, 0, 1, L.H);
}

function ground(g, L, rand, surface) {
  const { inner, pebbleTop } = L;
  const pond = L.pond ?? { x0: 0, depth: [] };
  // The top of the ground: moss, unless the place gives its own three colours (paving, say).
  const [light, mid, dark] = surface ?? [PAL.l, PAL.g, PAL.G];
  for (let x = inner.x0; x < inner.x1; x++) {
    let top = L.ground(x);
    const i = x - pond.x0;
    if (i >= 0 && i < pond.depth.length) {
      // The pond bed: a stone lip, then soil below it.
      top = pond.surface + pond.depth[i];
      px(g, PAL.T, x, top, 1, 2);
      px(g, PAL.s, x, top + 2, 1, pebbleTop - top - 2);
      if (i === 0 || i === pond.depth.length - 1) px(g, PAL.t, x, L.ground(x), 1, top - L.ground(x));
    } else {
      px(g, light, x, top);
      px(g, mid, x, top + 1, 1, 2);
      px(g, (x + top) % 2 ? dark : mid, x, top + 3);
      px(g, dark, x, top + 4);
      px(g, PAL.s, x, top + 5, 1, pebbleTop - top - 5);
      if (!surface && rand() < 0.25) px(g, PAL.d, x, top + 5, 1, 1 + Math.floor(rand() * 3));
    }
    for (let y = top + 6; y < pebbleTop - 1; y++) if (rand() < 0.1) px(g, PAL.S, x, y);
    px(g, x % 2 ? PAL.u : PAL.S, x, pebbleTop - 1);
    px(g, PAL.P, x, pebbleTop, 1, inner.y1 - pebbleTop);
  }
  const count = Math.round((inner.x1 - inner.x0) * (inner.y1 - pebbleTop) * 0.11);
  for (let n = 0; n < count; n++) {
    const x = inner.x0 + Math.floor(rand() * (inner.x1 - inner.x0 - 3));
    const y = pebbleTop + Math.floor(rand() * (inner.y1 - pebbleTop - 1));
    px(g, rand() < 0.3 ? PAL.t : PAL.p, x, y, 3, 2);
    px(g, PAL.h, x, y);
    px(g, PAL.u, x + 2, y + 1);
  }
}

// The burrow, with a hanging lamp and the crab's stack of cut stone.
function burrow(g, L) {
  const { x0, x1, top, floor } = L.burrow;
  px(g, "#3a281f", x0 + 2, top, x1 - x0 - 4, floor - top + 1);
  px(g, "#3a281f", x0, top + 2, x1 - x0, floor - top - 2);
  px(g, "#3a281f", x0 + 1, top + 1, x1 - x0 - 2, floor - top);
  px(g, PAL.S, x0 + 2, floor + 1, x1 - x0 - 4, 1);
  for (let x = x0 + 6; x < x1 - 6; x += 7) px(g, PAL.d, x + (x % 3), top, 1, 1 + (x % 3));
  const mid = L.burrowLamp.x;
  px(g, PAL.k, mid, top, 1, 2);
  px(g, PAL.Y, mid - 1, top + 2, 3, 3);
  px(g, PAL.y, mid, top + 3);
  for (const [bx, by] of [[0, 0], [5, 0], [10, 0], [2, -4], [7, -4], [5, -8]]) {
    px(g, PAL.T, x1 - 22 + bx, floor - 3 + by, 5, 4);
    px(g, PAL.t, x1 - 22 + bx, floor - 3 + by, 4, 3);
    px(g, PAL.p, x1 - 22 + bx, floor - 3 + by, 3, 1);
  }
}

function tank(g, L) {
  const { tank: t, inner } = L;
  // Glass edges.
  for (const x of [t.x, t.x + t.w - 2]) {
    px(g, PAL.u, x, t.y, 2, t.h);
    px(g, "#cfe3e0", x === t.x ? x + 1 : x, inner.y0, 1, inner.y1 - inner.y0);
  }
  // Lid, with a brass mister in the middle.
  px(g, PAL.B, t.x - 2, t.y, t.w + 4, t.lid);
  px(g, PAL.b, t.x - 2, t.y, t.w + 4, 1);
  px(g, PAL.k, t.x - 2, t.y + t.lid - 1, t.w + 4, 1);
  const mid = t.x + Math.floor(t.w / 2);
  px(g, PAL.Y, mid - 3, t.y - 2, 7, 3);
  px(g, PAL.y, mid - 3, t.y - 2, 7, 1);
  px(g, PAL.k, mid - 1, t.y + t.lid - 1, 3, 2);
  // Base tray.
  px(g, PAL.B, t.x - 2, inner.y1, t.w + 4, t.base);
  px(g, PAL.b, t.x - 2, inner.y1, t.w + 4, 1);
  px(g, PAL.k, t.x - 2, inner.y1 + t.base - 1, t.w + 4, 1);
}

function shelf(g, L, rand) {
  const y = L.H - L.shelf;
  px(g, PAL.b, 0, y, L.W, L.shelf);
  px(g, "#c69a6c", 0, y, L.W, 1);
  px(g, PAL.B, 0, y + 5, L.W, L.shelf - 5);
  px(g, PAL.k, 0, y + 5, L.W, 1);
  for (let n = 0; n < L.W / 5; n++) px(g, PAL.B, Math.floor(rand() * L.W), y + 1 + Math.floor(rand() * 4), 3 + Math.floor(rand() * 5), 1);
  px(g, "#8f6844", L.tank.x - 2, y, L.tank.w + 4, 1);
}

// Deep soil is banded, with a few things buried in it.
function strata(g, L, A, rand, rootsAt) {
  const { inner, pebbleTop } = L;
  const top = L.gy + 24;
  if (pebbleTop - top < 16) return;
  for (let y = top + 4; y < pebbleTop - 4; y += 11) {
    for (let x = inner.x0; x < inner.x1; x++) {
      if ((x + y) % 5 !== 0) px(g, PAL.S, x, y + Math.round(1.5 * Math.sin(x * 0.09 + y)));
    }
  }
  for (let n = 0; n < Math.round((pebbleTop - top) / 18); n++) {
    const img = n % 2 ? A.bone : A.fossil;
    // Faint, so they read as part of the soil and not as something to press.
    g.globalAlpha = 0.3;
    g.drawImage(img, inner.x0 + 6 + Math.floor(rand() * (inner.x1 - inner.x0 - 20)), top + 6 + Math.floor(rand() * (pebbleTop - top - 18)));
  }
  g.globalAlpha = 1;
  // Roots under whatever the place grows (the slot its leaves fall from), if anything.
  for (const dx of rootsAt === undefined ? [] : [8, 17, 26, 34]) {
    let x = rootsAt + dx;
    for (let y = L.gy + 6; y < Math.min(pebbleTop - 3, L.gy + 40 + dx); y++) {
      if (rand() < 0.3) x += rand() < 0.5 ? -1 : 1;
      px(g, PAL.d, x, y);
    }
  }
}

export function makeBackdrop(L, A, def, made) {
  const c = canvas(L.W, L.H);
  const g = c.getContext("2d");
  const rand = rng(41);
  const { inner } = L;
  room(g, L);
  // The air inside the tank is a little paler than the room.
  g.globalAlpha = 0.3;
  px(g, ROOM.glassBack, inner.x0, inner.y0, inner.x1 - inner.x0, inner.y1 - inner.y0);
  g.globalAlpha = 1;
  // The place's own scenery, kept inside the glass.
  g.save();
  g.beginPath();
  g.rect(inner.x0, inner.y0, inner.x1 - inner.x0, inner.y1 - inner.y0);
  g.clip();
  made.back?.(g);
  g.restore();
  ground(g, L, rand, def.surface);
  strata(g, L, A, rng(11), L.at[def.fx?.leaves]);
  burrow(g, L);
  shelf(g, L, rand);
  tank(g, L);
  return c;
}

// Glare streaks and condensation on the front of the glass. Drawn over everything, at any hour.
export function makeGlass(L) {
  const c = canvas(L.W, L.H);
  const g = c.getContext("2d");
  const rand = rng(99);
  const { inner } = L;
  const ih = inner.y1 - inner.y0;
  for (const [offset, width, alpha] of [[0.16, 4, 0.13], [0.24, 1, 0.16], [0.82, 2, 0.08]]) {
    g.globalAlpha = alpha;
    const startX = inner.x0 + Math.round((inner.x1 - inner.x0) * offset);
    for (let y = 0; y < Math.min(ih, 70); y++) {
      const x = startX - Math.floor(y / 2);
      if (x < inner.x0) break;
      px(g, "#fff", x, inner.y0 + y, Math.min(width, inner.x1 - x), 1);
    }
  }
  g.globalAlpha = 0.22;
  for (let n = 0; n < (inner.x1 - inner.x0) * 0.9; n++) {
    const y = Math.floor(rand() * rand() * 14);
    px(g, "#fff", inner.x0 + Math.floor(rand() * (inner.x1 - inner.x0)), inner.y0 + y);
  }
  return c;
}
