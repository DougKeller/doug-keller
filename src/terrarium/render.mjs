// Paints one frame: the still parts of the scene (already lit for the hour, see light.mjs), then
// the things that move, then whatever glows, then the glass.
import { outline } from "./bake.mjs";
import { drawFx, drawGlow } from "./fx.mjs";
import { flyGlows, levelOf, shade, staticLayer, tinted, tints } from "./light.mjs";
import { PAL, ROOM } from "./palette.mjs";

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

function lit(g, S, P) {
  for (const f of S.A.fires.lantern) px(g, PAL.y, P.theme.x + f.x, P.theme.y + f.y);
  px(g, PAL.h, P.theme.x + 4 + (Math.floor(S.time * 6) % 3), P.theme.y + 6);
  px(g, PAL.y, S.L.burrowLamp.x - 1, S.L.burrowLamp.y - 1, 3, 3);
  px(g, PAL.h, S.L.burrowLamp.x, S.L.burrowLamp.y);
  for (const f of S.A.fires.house) px(g, f.y % 2 ? ROOM.neon : "#f79ab5", P.signin.x + f.x, P.signin.y + f.y);
}

export function render(g, S, P) {
  const { L } = S;
  const level = levelOf(S), T = tints(level);
  const dark = S.night >= 0.5;
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  g.drawImage(staticLayer(S, P, level), 0, 0);

  sway(g, tinted(P.about.img, T.moon), P.about.x, P.about.y, S.time, P.about.sway);
  g.drawImage(tinted(P.writing.img, T.moon), P.writing.x, P.writing.y);
  water(g, S, T);
  g.drawImage(tinted(P.doug.img, T.ambient), P.doug.x, P.doug.y);
  g.drawImage(tinted(P.build.img, T.lamp), P.build.x, P.build.y);

  g.save();
  g.beginPath();
  g.rect(L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
  g.clip();
  drawFx(g, S);
  g.restore();

  if (level > 0) flyGlows(g, S, T.n);
  if (dark) lit(g, S, P);
  // Sunlight from the window, by day only.
  if (!dark) {
    g.globalAlpha = 0.1;
    g.drawImage(S.shaft, 0, 0);
    g.globalAlpha = 1;
  }

  // The thing being pointed at gets a white ring, as in an old adventure game.
  const on = P[S.hover];
  if (on?.hit) {
    // The whole burrow can be clicked, so the ring goes round the burrow.
    const { x, y, w, h } = on.hit;
    g.fillStyle = PAL.k;
    g.fillRect(x - 2, y - 2, w + 4, h + 4);
    g.fillStyle = PAL.h;
    g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.drawImage(dark ? S.backNight : S.backDay, x, y, w, h, x, y, w, h);
    g.drawImage(on.img, on.x, on.y);
  } else if (on) {
    if (on.sway) sway(g, ring(on.img), on.x - 2, on.y - 2, S.time, on.sway);
    else g.drawImage(ring(on.img), on.x - 2, on.y - 2);
  }
  drawGlow(g, S);
  g.drawImage(S.glass, 0, 0);
}

// The opening: the scene resolves out of big blocks, the way an old console drew in a picture.
const BLOCKS = [32, 20, 12, 8, 5, 3, 2];
export function mosaic(g, S, scratch) {
  const block = BLOCKS[Math.floor(S.intro * BLOCKS.length)];
  if (!block) return;
  const w = Math.ceil(S.L.W / block), h = Math.ceil(S.L.H / block);
  scratch.width = w;
  scratch.height = h;
  const s = scratch.getContext("2d");
  s.imageSmoothingEnabled = false;
  s.drawImage(g.canvas, 0, 0, w * block, h * block, 0, 0, w, h);
  g.imageSmoothingEnabled = false;
  g.drawImage(scratch, 0, 0, w, h, 0, 0, w * block, h * block);
}
