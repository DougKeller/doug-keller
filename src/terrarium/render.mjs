// Paints one frame. Order matters: the scene in day colours, then the night light map multiplied
// over it, then whatever glows, then the glass.
import { outline } from "./bake.mjs";
import { drawFx, drawGlow } from "./fx.mjs";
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

function water(g, S) {
  const { pond } = S.L;
  const beat = Math.floor(S.time * 4);
  pond.depth.forEach((depth, i) => {
    const x = pond.x0 + i;
    px(g, PAL.w, x, pond.surface, 1, Math.min(2, depth));
    if (depth > 2) px(g, PAL.W, x, pond.surface + 2, 1, depth - 2);
    if ((x * 3 + beat) % 11 === 0) px(g, PAL.h, x, pond.surface);
  });
  for (const k of S.actors.koi) {
    const depth = pond.depth[Math.max(0, Math.min(pond.depth.length - 1, Math.round(k.x + 4 - pond.x0)))];
    const name = `koi${k.white ? "White" : ""}${Math.floor(k.t * 4) % 2 ? "A" : "B"}${k.dir < 0 ? "Left" : ""}`;
    g.drawImage(S.A[name], Math.round(k.x), pond.surface + Math.max(1, Math.min(k.y, depth - 3)));
  }
}

function disc(g, cx, cy, r) {
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r - dy * dy));
    g.fillRect(cx - half, cy + dy, half * 2 + 1, 1);
  }
}

// Three hard-edged rings of light, brightest in the middle.
function glow(g, cx, cy, radius, colour, strength) {
  g.fillStyle = `rgb(${colour.map((c) => Math.round(c * strength)).join(" ")})`;
  for (const part of [1, 0.66, 0.36]) disc(g, Math.round(cx), Math.round(cy), Math.round(radius * part));
}

function lightMap(S, P) {
  const g = S.light.getContext("2d");
  const { L } = S, n = S.night;
  const [r, gr, b] = ROOM.nightTint.map((c) => Math.round(255 + (c - 255) * n));
  g.globalCompositeOperation = "source-over";
  px(g, `rgb(${r} ${gr} ${b})`, 0, 0, L.W, L.H);
  g.globalCompositeOperation = "lighter";
  // The window keeps its own colours.
  px(g, `rgb(${255 - r} ${255 - gr} ${255 - b})`, L.win.x, L.win.y, L.win.w, L.win.h);
  const flicker = Math.floor(S.time * 7) % 3 === 0 ? 1 : 0;
  glow(g, P.theme.x + 5, P.theme.y + 6, 16 + flicker, ROOM.lampGlow, n);
  glow(g, P.signin.x + 8, P.signin.y + 13, 10, ROOM.neonGlow, n);
  // Moonlight on the three things that open a panel, so they are the easiest to find in the dark.
  glow(g, P.writing.x + 12, P.writing.y + 4, 17, ROOM.moonGlow, n);
  glow(g, P.about.x + 22, L.gy - Math.min(46, L.bambooH * 0.5), 34, ROOM.moonGlow, n);
  glow(g, P.build.x + 7, P.build.y + 4, 10, ROOM.lampGlow, n);
  glow(g, L.burrowLamp.x, L.burrowLamp.y + 2, 8, ROOM.lampGlow, n);
  for (const f of S.fx.flies) if (Math.sin(f.t * 2.1) > -0.2) glow(g, f.x, f.y, 5, ROOM.flyGlow, n);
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
  const dark = S.night >= 0.5;
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  g.drawImage(dark ? S.backNight : S.backDay, 0, 0);

  for (const d of S.decor) g.drawImage(d.img, d.x, d.y);
  sway(g, P.about.img, P.about.x, P.about.y, S.time, P.about.sway);
  for (const id of ["signin", "theme", "writing"]) g.drawImage(P[id].img, P[id].x, P[id].y);
  water(g, S);
  g.drawImage(S.bridge.img, S.bridge.x, S.bridge.y);
  g.drawImage(P.doug.img, P.doug.x, P.doug.y);
  g.drawImage(P.build.img, P.build.x, P.build.y);

  g.save();
  g.beginPath();
  g.rect(L.inner.x0, L.inner.y0, L.inner.x1 - L.inner.x0, L.inner.y1 - L.inner.y0);
  g.clip();
  drawFx(g, S);
  g.restore();

  if (S.night > 0) {
    lightMap(S, P);
    g.globalCompositeOperation = "multiply";
    g.drawImage(S.light, 0, 0);
    g.globalCompositeOperation = "source-over";
  }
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
