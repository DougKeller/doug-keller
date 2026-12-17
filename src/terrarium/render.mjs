// Paints one frame: the still parts of the scene (already lit for the hour, see light.mjs), then
// the things that move, then whatever glows, then the glass.
import { outline } from "./bake.mjs";
import { drawFx, drawGlow } from "./fx.mjs";
import { flyGlows, levelOf, shade, staticLayer, tinted, tints } from "./light.mjs";
import { PAL } from "./palette.mjs";

const rings = new WeakMap();
const ring = (img) => rings.get(img) ?? (rings.set(img, outline(img)), rings.get(img));
const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

// Draws an image in thin horizontal strips, each pushed sideways a little more the higher it is.
function sway(g, img, x, y, time, reach) {
  const band = 3, h = img.height;
  for (let sy = 0; sy < h; sy += band) {
    const up = 1 - sy / h;
    const off = Math.round(reach * up * up * Math.sin(time * 0.9 + up * 2.4));
    g.drawImage(img, 0, sy, img.width, band, x + off, y + sy, img.width, band);
  }
}

function water(g, S, T) {
  const { pond } = S.L;
  const beat = Math.floor(S.time * 4);
  pond.depth.forEach((depth, i) => {
    const x = pond.x0 + i;
    px(g, shade(PAL.w, T.ambient), x, pond.surface, 1, Math.min(2, depth));
    if (depth > 2) px(g, shade(PAL.W, T.ambient), x, pond.surface + 2, 1, depth - 2);
    if ((x * 3 + beat) % 11 === 0) px(g, shade(PAL.h, T.moon), x, pond.surface);
  });
  for (const k of S.actors.koi) {
    const depth = pond.depth[Math.max(0, Math.min(pond.depth.length - 1, Math.round(k.x + 4 - pond.x0)))];
    const name = `koi${k.white ? "White" : ""}${Math.floor(k.t * 4) % 2 ? "A" : "B"}${k.dir < 0 ? "Left" : ""}`;
    g.drawImage(tinted(S.A[name], T.ambient), Math.round(k.x), pond.surface + Math.max(1, Math.min(k.y, depth - 3)));
  }
}

// A thing is drawn in the light it stands in: "ambient" (the default), "moon", "lamp", or
// "none" for something that glows by itself.
function thing(g, S, T, p) {
  if (!p.img) return;
  const img = p.tint === "none" ? p.img : tinted(p.img, T[p.tint ?? "ambient"]);
  if (p.sway) sway(g, img, p.x, p.y, S.time, p.sway);
  else g.drawImage(img, p.x, p.y);
}

// The thing being pointed at gets a white ring, as in an old adventure game. A thing with no
// picture of its own (a window), or one marked `frame` (the burrow), gets a frame instead.
function pointed(g, S, on, still) {
  const box = on.frame ? on.hit : on.img ? null : on;
  if (box) {
    const { x, y, w, h } = box;
    px(g, PAL.k, x - 2, y - 2, w + 4, h + 4);
    px(g, PAL.h, x - 1, y - 1, w + 2, h + 2);
    g.drawImage(still, x, y, w, h, x, y, w, h);
    if (on.img) g.drawImage(on.img, on.x, on.y);
  } else if (on.sway) sway(g, ring(on.img), on.x - 2, on.y - 2, S.time, on.sway);
  else g.drawImage(ring(on.img), on.x - 2, on.y - 2);
}

export function render(g, S, P) {
  const { L } = S;
  const level = levelOf(S), T = tints(level);
  const dark = S.night >= 0.5;
  const still = staticLayer(S, level);
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  g.drawImage(still, 0, 0);

  for (const id of ["about", "writing", "signin", "go1", "go2"]) thing(g, S, T, P[id]);
  if (L.pond) water(g, S, T);
  // A place's moving scenery stays inside the glass.
  g.save();
  g.beginPath();
  g.rect(L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
  g.clip();
  S.made.draw?.(g, S, T);
  g.restore();
  thing(g, S, T, P.doug);
  thing(g, S, T, P.build);

  g.save();
  g.beginPath();
  g.rect(L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
  g.clip();
  drawFx(g, S);
  g.restore();

  if (level > 0 && S.fx.flies.length) flyGlows(g, S, T.n);
  if (dark) {
    px(g, PAL.y, L.burrowLamp.x - 1, L.burrowLamp.y - 1, 3, 3);
    px(g, PAL.h, L.burrowLamp.x, L.burrowLamp.y);
    S.made.lit?.(g, S, P);
  }
  if (S.flash > 0) for (const id of ["about", "writing", "signin", "go1", "go2", "build"]) pointed(g, S, { ...P[id], frame: false }, still);
  else if (P[S.hover]) pointed(g, S, P[S.hover], still);
  else if (P[S.hinting]) pointed(g, S, P[S.hinting], still);
  drawGlow(g, S);
  g.drawImage(S.glass, 0, 0);
}

// The picture resolves out of big blocks on arrival, and breaks back into them on leaving.
const BLOCKS = [32, 20, 12, 8, 5, 3, 2];
export function mosaic(g, S, scratch, amount) {
  const block = BLOCKS[Math.floor(amount * BLOCKS.length)];
  if (!block) return;
  const w = Math.ceil(S.L.W / block), h = Math.ceil(S.L.H / block);
  scratch.width = w;
  scratch.height = h;
  const s = scratch.getContext("2d");
  s.imageSmoothingEnabled = false;
  // The last column and row may be part blocks: sample only what the picture has.
  s.drawImage(g.canvas, 0, 0, S.L.W, S.L.H, 0, 0, S.L.W / block, S.L.H / block);
  g.imageSmoothingEnabled = false;
  g.drawImage(scratch, 0, 0, w, h, 0, 0, w * block, h * block);
}
