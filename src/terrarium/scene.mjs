// Builds the scene for a window size, and works out where each thing is on a given frame.
import { crabFrame, figureFrame, makeActors } from "./actors.mjs";
import { makeBackdrop, makeGlass, makeShaft } from "./backdrop.mjs";
import { bake, canvas, mirror, rng } from "./bake.mjs";
import { makeBamboo, makeBridge } from "./bamboo.mjs";
import { makeFx, seedFx } from "./fx.mjs";
import { layout, SIZES } from "./layout.mjs";
import { PAL } from "./palette.mjs";
import { SPRITES } from "./sprites.mjs";

// Where the "f" (fire) pixels of a sprite are, so the renderer can light them at night.
const fires = (rows) => rows.flatMap((row, y) => [...row].flatMap((ch, x) => (ch === "f" ? [{ x, y }] : [])));

export function makeAssets() {
  const A = { fires: { house: fires(SPRITES.house), lantern: fires(SPRITES.lantern) } };
  for (const [name, rows] of Object.entries(SPRITES)) A[name] = bake(name, rows, { f: name === "house" ? "#5f8891" : PAL.u });
  for (const name of Object.keys(SPRITES).filter((n) => n.startsWith("fig") || n.startsWith("koi"))) A[`${name}Left`] = mirror(A[name]);
  return A;
}

function decor(L, A) {
  const rand = rng(77);
  const list = [];
  const count = Math.round((L.inner.x1 - L.inner.x0) / 11);
  for (let n = 0; n < count; n++) {
    const roll = rand();
    const sprite = roll < 0.5 ? "tuft" : roll < 0.75 ? "fern" : roll < 0.9 ? "flower" : "mushroom";
    const img = A[sprite];
    const x = L.inner.x0 + 2 + Math.floor(rand() * (L.inner.x1 - L.inner.x0 - img.width - 4));
    if (x + img.width > L.pond.x0 - 3 && x < L.pond.x1 + 3) continue;
    list.push({ img, x, y: L.ground(x + (img.width >> 1)) - img.height + 1 });
  }
  return list;
}

export function makeScene(vw, vh, A, before) {
  const L = layout(vw, vh);
  const S = {
    L, A, rand: Math.random, time: before?.time ?? 0, night: before?.night ?? 0, nightTo: before?.nightTo ?? 0,
    hover: null, pointer: null, rain: 0, intro: before ? 1 : 0, hint: 3,
    backDay: makeBackdrop(L, false, A), backNight: makeBackdrop(L, true, A), glass: makeGlass(L), shaft: makeShaft(L),
    bamboo: makeBamboo(SIZES.bamboo + 4, L.bambooH, rng(5)), bridge: makeBridge(L), light: canvas(L.W, L.H),
    decor: decor(L, A), fx: makeFx(), actors: makeActors(L, Math.random),
  };
  seedFx(S);
  return S;
}

// The clickable things: which image each shows this frame and where it stands.
export function pose(S) {
  const { L, A, actors } = S;
  const stand = (img, x) => ({ img, x, y: L.ground(x + (img.width >> 1)) - img.height + 2, w: img.width, h: img.height });
  const fig = actors.fig, crab = actors.crab;
  const figImg = A[figureFrame(fig) + (fig.dir < 0 ? "Left" : "")];
  const figX = Math.round(fig.x) - 4;
  const crabImg = A[crabFrame(crab, S)];
  const crabX = Math.round(crab.x) - 7;
  const page = S.hover === "writing" && Math.floor(S.time / 0.3) % 2 ? A.rockBookFlip : A.rockBook;
  return {
    about: { img: S.bamboo, x: L.at.bamboo - 2, y: L.gy - L.bambooH + 2, w: S.bamboo.width, h: L.bambooH, sway: S.hover === "about" ? 2.6 : 1.3 },
    signin: stand(A.house, L.at.house),
    theme: stand(A.lantern, L.at.lantern),
    writing: stand(page, L.at.rock),
    doug: { img: figImg, x: figX, y: L.walk(Math.round(fig.x)) - figImg.height + 1, w: figImg.width, h: figImg.height },
    // The crab moves, so the whole burrow is its click area.
    build: { img: crabImg, x: crabX, y: L.burrow.floor - crabImg.height + 1 + (crab.duck > 0 ? 1 : 0), w: crabImg.width, h: crabImg.height,
      hit: { x: L.burrow.x0, y: L.burrow.top, w: L.burrow.x1 - L.burrow.x0, h: L.burrow.floor - L.burrow.top + 1 } },
  };
}
