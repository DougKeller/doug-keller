// Everything that does not move: the room, the window behind the tank, the shelf, the tank's
// frame and the layers of ground seen through the glass. Drawn once per layout and per window view.
import { canvas, rng } from "./bake.mjs";
import { drawVines } from "./bamboo.mjs";
import { PAL, ROOM } from "./palette.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

function room(g, L) {
  px(g, ROOM.wall, 0, 0, L.W, L.H);
  for (let x = 11; x < L.W; x += 23) px(g, ROOM.wallShade, x, 0, 1, L.H);
}

// By day the window looks out on hills and a pagoda; by night on a lit city.
function windowView(g, L, night) {
  const { x, y, w, h } = L.win;
  const rand = rng(7);
  const frame = "#a58c6e";
  px(g, frame, x - 2, y - 2, w + 4, h + 4);
  px(g, night ? ROOM.skyNight : ROOM.skyDay, x, y, w, h);
  if (night) {
    for (let i = 0; i < 14; i++) px(g, PAL.h, x + Math.floor(rand() * w), y + Math.floor(rand() * h * 0.5));
    const mx = x + Math.round(w * 0.72), my = y + Math.round(h * 0.24);
    for (let dy = -3; dy <= 3; dy++) {
      const half = Math.round(Math.sqrt(12.5 - dy * dy));
      px(g, ROOM.moon, mx - half, my + dy, half * 2 + 1, 1);
    }
    let bx = x;
    while (bx < x + w) {
      const bw = 4 + Math.floor(rand() * 6), bh = Math.round(h * (0.2 + rand() * 0.4));
      px(g, "#0f1030", bx, y + h - bh, Math.min(bw, x + w - bx), bh);
      for (let wy = y + h - bh + 2; wy < y + h - 1; wy += 3) {
        for (let wx = bx + 1; wx < Math.min(bx + bw - 1, x + w); wx += 2) {
          if (rand() < 0.45) px(g, rand() < 0.3 ? ROOM.neon : PAL.y, wx, wy);
        }
      }
      bx += bw + 1;
    }
  } else {
    for (const [fx, fy, cw] of [[0.12, 0.2, 12], [0.55, 0.34, 9]]) {
      const cx = x + Math.round(w * fx), cy = y + Math.round(h * fy);
      px(g, ROOM.cloud, cx, cy, cw, 2);
      px(g, ROOM.cloud, cx + 2, cy - 1, cw - 5, 1);
    }
    for (let i = 0; i < w; i++) {
      const far = Math.round(h * 0.2 + 5 * Math.sin(i * 0.09 + 1) + 2 * Math.sin(i * 0.31));
      px(g, "#9fbf9a", x + i, y + h - far, 1, far);
      const near = Math.round(h * 0.1 + 3 * Math.sin(i * 0.14 + 4));
      px(g, "#7fa57c", x + i, y + h - near, 1, near);
    }
    // Pagoda: three roofs and a spire.
    const tx = x + Math.round(w * 0.3), ty = y + h - Math.round(h * 0.2) - 4;
    for (let tier = 0; tier < 3; tier++) {
      px(g, PAL.R, tx - 3 + tier, ty - tier * 4, 7 - tier * 2, 1);
      px(g, PAL.u, tx - 1 + Math.min(tier, 1), ty - tier * 4 + 1, 3 - Math.min(tier, 1) * 2 + (tier ? 1 : 0), 3);
    }
    px(g, PAL.u, tx, ty - 11, 1, 3);
  }
  px(g, frame, x + Math.floor(w / 2), y, 1, h);
  px(g, frame, x, y + Math.floor(h * 0.45), w, 1);
  px(g, PAL.b, x - 3, y + h + 2, w + 6, 2);
}

// A pale grove at the back of the tank, for depth. Only the front grove can be clicked.
function farGrove(g, L, rand) {
  const { inner } = L;
  for (let x = inner.x0 + 3; x < inner.x1 - 3; x += 5 + Math.floor(rand() * 9)) {
    // Stalks in front of the window stay below its sill, so the view out is clear.
    const behindWindow = x > L.win.x - 5 && x < L.win.x + L.win.w + 4;
    const tall = behindWindow ? Math.min(L.gy - L.win.y - L.win.h - 6, 30) : Math.round((L.gy - inner.y0) * (0.45 + rand() * 0.55));
    if (tall < 8) continue;
    const colour = rand() < 0.5 ? "#c3cdb0" : "#b3c1a0";
    px(g, colour, x, L.gy - tall, 2, tall);
    for (let y = L.gy - 6; y > L.gy - tall; y -= 8 + Math.floor(rand() * 4)) px(g, "#a3b38f", x, y, 2, 1);
    for (let n = 0; n < 4; n++) {
      const ly = L.gy - tall + Math.floor(rand() * tall * 0.5), dir = rand() < 0.5 ? -1 : 1;
      for (let i = 1; i < 5; i++) px(g, colour, x + dir * i + (dir > 0 ? 1 : 0), ly + Math.floor(i / 2));
    }
  }
}

function ground(g, L, rand) {
  const { inner, pond, pebbleTop } = L;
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
      px(g, PAL.l, x, top);
      px(g, PAL.g, x, top + 1, 1, 2);
      px(g, (x + top) % 2 ? PAL.G : PAL.g, x, top + 3);
      px(g, PAL.G, x, top + 4);
      px(g, PAL.s, x, top + 5, 1, pebbleTop - top - 5);
      if (rand() < 0.25) px(g, PAL.d, x, top + 5, 1, 1 + Math.floor(rand() * 3));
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
function strata(g, L, A, rand) {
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
  // Roots under the bamboo.
  for (const dx of [8, 17, 26, 34]) {
    let x = L.at.bamboo + dx;
    for (let y = L.gy + 6; y < Math.min(pebbleTop - 3, L.gy + 40 + dx); y++) {
      if (rand() < 0.3) x += rand() < 0.5 ? -1 : 1;
      px(g, PAL.d, x, y);
    }
  }
}

export function makeBackdrop(L, night, A) {
  const c = canvas(L.W, L.H);
  const g = c.getContext("2d");
  const rand = rng(41);
  room(g, L);
  windowView(g, L, night);
  // The air inside the tank is a little paler than the room.
  g.globalAlpha = 0.3;
  px(g, ROOM.glassBack, L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
  g.globalAlpha = 1;
  farGrove(g, L, rng(3));
  drawVines(g, L, rng(23));
  ground(g, L, rand);
  strata(g, L, A, rng(11));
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

// The beam of light from the window, as one flat shape. The renderer sets its strength.
export function makeShaft(L) {
  const c = canvas(L.W, L.H);
  const g = c.getContext("2d");
  const { win, inner } = L;
  g.fillStyle = "#fff";
  for (let y = win.y + win.h + 4; y < L.gy + 1; y++) {
    const lean = Math.round((y - win.y) * 0.7);
    const x0 = Math.max(inner.x0, win.x - lean), x1 = Math.min(inner.x1, win.x + win.w - lean);
    if (x1 > x0) g.fillRect(x0, y, x1 - x0, 1);
  }
  return c;
}
