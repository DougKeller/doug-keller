// Night, without any work per frame that blends one canvas into another (that measured at 11 to
// 16 ms a frame). Things that never move are lit once per night level and kept; the few sprites
// that move are tinted once and kept; fireflies add their halos with plain rectangle fills.
import { canvas } from "./bake.mjs";
import { ROOM } from "./palette.mjs";

const STEPS = 6;
export const levelOf = (S) => Math.round(S.night * STEPS);

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
const rgb = (c) => `rgb(${c.map((v) => Math.round(Math.min(255, v))).join(" ")})`;

// The colour everything is multiplied by at a night level, and the brighter ones for things in
// moonlight or lamplight.
export function tints(level) {
  const n = level / STEPS;
  const ambient = ROOM.nightTint.map((c) => 255 + (c - 255) * n);
  return {
    n, ambient,
    moon: ambient.map((c, i) => c + ROOM.moonGlow[i] * 3 * n),
    neon: ambient.map((c, i) => c + ROOM.neonGlow[i] * 2 * n),
    lamp: ambient.map((c, i) => c + ROOM.lampGlow[i] * 2 * n),
  };
}

function disc(g, cx, cy, r) {
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r - dy * dy));
    g.fillRect(cx - half, cy + dy, half * 2 + 1, 1);
  }
}

// Three hard-edged rings of light, brightest in the middle. Drawn with the "lighter" operation.
function glow(g, cx, cy, radius, colour, strength) {
  g.fillStyle = rgb(colour.map((c) => c * strength));
  for (const part of [1, 0.66, 0.36]) disc(g, Math.round(cx), Math.round(cy), Math.round(radius * part));
}

// A sprite multiplied by a colour, made once for each sprite and colour.
const tintCache = new WeakMap();
export function tinted(img, colour) {
  const key = rgb(colour);
  if (key === "rgb(255 255 255)") return img;
  let byColour = tintCache.get(img);
  if (!byColour) tintCache.set(img, (byColour = new Map()));
  let out = byColour.get(key);
  if (!out) {
    out = canvas(img.width, img.height);
    const g = out.getContext("2d");
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = "multiply";
    px(g, key, 0, 0, img.width, img.height);
    g.globalCompositeOperation = "destination-in";
    g.drawImage(img, 0, 0);
    byColour.set(key, out);
  }
  return out;
}

const shadeCache = new Map();
export function shade(hex, colour) {
  const key = hex + rgb(colour);
  let out = shadeCache.get(key);
  if (!out) {
    const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    shadeCache.set(key, (out = rgb(v.map((c, i) => (c * Math.min(255, colour[i])) / 255))));
  }
  return out;
}

// Everything that stays put (room, tank, ground, the place's scenery and still things), lit for
// one night level. The place gives its lamps as `lights` and anything that must keep its own
// colours in the dark (a window, a screen) as `bright` rectangles.
export function staticLayer(S, level) {
  if (S.statics[level]) return S.statics[level];
  const { L, made } = S;
  const { n, ambient } = tints(level);
  const c = canvas(L.W, L.H);
  const g = c.getContext("2d");
  g.drawImage(S.back, 0, 0);
  for (const d of [...S.decor, ...(made.statics ?? [])]) g.drawImage(d.img, d.x, d.y);
  if (S.bridge) g.drawImage(S.bridge.img, S.bridge.x, S.bridge.y);
  if (level > 0) {
    const map = canvas(L.W, L.H);
    const m = map.getContext("2d");
    px(m, rgb(ambient), 0, 0, L.W, L.H);
    m.globalCompositeOperation = "lighter";
    // A place's lights stay inside the glass: they must not light the room's wall.
    m.beginPath();
    m.rect(L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
    m.clip();
    for (const r of made.bright ?? []) px(m, rgb(ambient.map((v) => 255 - v)), r.x, r.y, r.w, r.h);
    for (const l of made.lights ?? []) glow(m, l.x, l.y, l.r, l.colour, n);
    glow(m, L.burrowLamp.x, L.burrowLamp.y + 2, 9, ROOM.lampGlow, n);
    g.globalCompositeOperation = "multiply";
    g.drawImage(map, 0, 0);
  }
  return (S.statics[level] = c);
}

// Firefly halos, added straight onto the scene.
export function flyGlows(g, S, n) {
  g.globalCompositeOperation = "lighter";
  for (const f of S.fx.flies) if (Math.sin(f.t * 2.1) > -0.2) glow(g, f.x, f.y, 5, ROOM.flyGlow, n * 0.6);
  g.globalCompositeOperation = "source-over";
}
