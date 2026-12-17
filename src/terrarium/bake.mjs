// Turns sprite text into canvases, and derives the mirrored and outline versions from them.
import { PAL } from "./palette.mjs";

export function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  return c;
}

export function bake(name, rows, overrides = {}) {
  const w = rows[0].length;
  const c = canvas(w, rows.length);
  const g = c.getContext("2d");
  rows.forEach((row, y) => {
    if (row.length !== w) throw new Error(`sprite ${name}: row ${y} is ${row.length} wide, expected ${w}`);
    for (let x = 0; x < w; x++) {
      const key = row[x];
      if (key === ".") continue;
      const colour = overrides[key] ?? PAL[key];
      if (!colour) throw new Error(`sprite ${name}: unknown colour "${key}" at ${x},${y}`);
      g.fillStyle = colour;
      g.fillRect(x, y, 1, 1);
    }
  });
  return c;
}

export function mirror(src) {
  const c = canvas(src.width, src.height);
  const g = c.getContext("2d");
  g.translate(src.width, 0);
  g.scale(-1, 1);
  g.drawImage(src, 0, 0);
  return c;
}

// A ring around the sprite's shape: one pixel of highlight, then one of outline colour, so it shows
// against both a pale wall and a dark night. It is four pixels wider and taller than the sprite,
// so draw it at (x - 2, y - 2).
export function outline(src) {
  const w = src.width, h = src.height;
  const a = src.getContext("2d").getImageData(0, 0, w, h).data;
  const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] > 0;
  const near = (test, x, y) => test(x - 1, y) || test(x + 1, y) || test(x, y - 1) || test(x, y + 1);
  const inner = (x, y) => !solid(x, y) && near(solid, x, y);
  const c = canvas(w + 4, h + 4);
  const g = c.getContext("2d");
  for (let y = -2; y <= h + 1; y++) {
    for (let x = -2; x <= w + 1; x++) {
      if (solid(x, y)) continue;
      if (inner(x, y)) g.fillStyle = PAL.h;
      else if (near(inner, x, y)) g.fillStyle = PAL.k;
      else continue;
      g.fillRect(x + 2, y + 2, 1, 1);
    }
  }
  return c;
}

// A small repeatable random source, so the scene is laid out the same way on every visit.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
