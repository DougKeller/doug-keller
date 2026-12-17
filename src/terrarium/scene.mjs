// Builds the scene for a window size and a place, and works out where each thing is on a given frame.
// A place is one file under scenes/; see scenes/README.md for what it must export.
import { crabFrame, figureFrame, makeActors } from "./actors.mjs";
import { makeBackdrop, makeGlass } from "./backdrop.mjs";
import { bake, canvas, mirror, rng } from "./bake.mjs";
import { makeBridge } from "./bamboo.mjs";
import { makeFx, seedFx } from "./fx.mjs";
import { layout } from "./layout.mjs";
import { tinted } from "./light.mjs";
import { PAL } from "./palette.mjs";
import { SPRITES } from "./sprites.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

// The shared sprites, and each place's own on top of them. In a sprite, "f" marks a fire pixel
// (a lamp or a lit window): dull by day, and the place lights it at night.
export function makeAssets(defs) {
  const shared = {};
  for (const [name, rows] of Object.entries(SPRITES)) shared[name] = bake(name, rows);
  for (const name of Object.keys(SPRITES).filter((n) => n.startsWith("fig") || n.startsWith("koi"))) shared[`${name}Left`] = mirror(shared[name]);
  const places = {};
  for (const def of defs) {
    const own = Object.create(shared);
    for (const [name, rows] of Object.entries(def.sprites ?? {})) own[name] = bake(`${def.id}/${name}`, rows, { f: def.fire ?? PAL.u, ...def.palette });
    places[def.id] = own;
  }
  return { shared, places };
}

function decor(L, A, kinds) {
  const rand = rng(77);
  const list = [];
  if (!kinds.length) return list;
  const count = Math.round((L.inner.x1 - L.inner.x0) / 11);
  for (let n = 0; n < count; n++) {
    const img = A[kinds[Math.floor(rand() * kinds.length)]];
    const x = L.inner.x0 + 2 + Math.floor(rand() * (L.inner.x1 - L.inner.x0 - img.width - 4));
    if (L.pond && x + img.width > L.pond.x0 - 3 && x < L.pond.x1 + 3) continue;
    list.push({ img, x, y: L.ground(x + (img.width >> 1)) - img.height + 1 });
  }
  return list;
}

export function makeScene(vw, vh, assets, def, before) {
  const L = layout(vw, vh, def.slots);
  const A = assets.places[def.id];
  // What a place's make() is handed, besides the layout and its sprites.
  const tools = {
    px, rng, canvas, tinted, PAL,
    // Stands a sprite on the ground with its left edge at x.
    stand: (img, x) => ({ img, x, y: L.ground(x + (img.width >> 1)) - img.height + 2 }),
    // Where a sprite's "f" pixels are, to light them at night.
    fires: (name) => def.sprites[name].flatMap((row, y) => [...row].flatMap((ch, x) => (ch === "f" ? [{ x, y }] : []))),
  };
  const made = def.make(L, A, tools);
  const S = {
    L, A, def, made, rand: Math.random, time: before?.time ?? 0, night: before?.night ?? def.night, nightTo: def.night,
    hover: null, pointer: null, rain: 0, intro: 0, leaving: null, hint: 1.2,
    back: makeBackdrop(L, A, def, made), glass: makeGlass(L), bridge: L.pond ? makeBridge(L) : null, statics: [],
    decor: decor(L, A, def.decor ?? ["tuft", "tuft", "fern", "flower", "mushroom"]), fx: makeFx(), actors: makeActors(L, Math.random),
  };
  seedFx(S);
  return S;
}

// The clickable things: which image each shows this frame and where it stands.
export function pose(S) {
  const { L, A, actors } = S;
  const fig = actors.fig, crab = actors.crab;
  const figImg = A[figureFrame(fig) + (fig.dir < 0 ? "Left" : "")];
  const crabImg = A[crabFrame(crab, S)];
  const P = S.made.things(S);
  for (const id of ["about", "writing", "signin", "go1", "go2"]) {
    const p = P[id];
    if (!p) throw new Error(`${S.def.id}: things() returned no "${id}"`);
    p.w ??= p.img.width;
    p.h ??= p.img.height;
  }
  // Doug carries his own light, so he can be found after dark.
  P.doug = { tint: "lamp", img: figImg, x: Math.round(fig.x) - 4, y: L.walk(Math.round(fig.x)) - figImg.height + 1, w: figImg.width, h: figImg.height };
  // The crab moves, so the whole burrow is its click area.
  P.build = {
    img: crabImg, x: Math.round(crab.x) - 7, y: L.burrow.floor - crabImg.height + 1 + (crab.duck > 0 ? 1 : 0), w: crabImg.width, h: crabImg.height, tint: "lamp", frame: true,
    hit: { x: L.burrow.x0, y: L.burrow.top, w: L.burrow.x1 - L.burrow.x0, h: L.burrow.floor - L.burrow.top + 1 },
  };
  return P;
}
