// Starts the terrarium: sizes it to the window, runs the frame loop, and connects the pointer,
// travel between places and the panels to the scene.
import { startle, updateCrab, updateFigure, updateKoi } from "./actors.mjs";
import { updateFx } from "./fx.mjs";
import { layout } from "./layout.mjs";
import { bindPanels } from "./panels.mjs";
import { mosaic, render } from "./render.mjs";
import { makeAssets, makeScene, pose } from "./scene.mjs";
import { NAMES, PLACES, placeById } from "./scenes/index.mjs";
import { bindSpots } from "./spots.mjs";

const stage = document.getElementById("stage");
const cv = document.getElementById("world");
const nav = document.getElementById("spots");
const g = cv.getContext("2d");
const scratch = document.createElement("canvas");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const noHover = matchMedia("(hover: none)");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const A = makeAssets(PLACES);
let S, P;

const spots = bindSpots(nav, (id) => { S.hover = id; });

// The place is the theme. The radios are the one record of it (styles.css reads them for the
// colours of the panels and pages); with none chosen, day starts in Kyoto and night in Tokyo.
const chosenPlace = () => {
  const choice = document.querySelector('input[name="theme"]:checked').value;
  return choice === "system" ? (systemDark.matches ? "tokyo" : "kyoto") : choice;
};

// Builds the scene for a place at the window's size. `arrive` plays the opening.
function build(def, arrive) {
  S = makeScene(innerWidth, innerHeight, A, def, S);
  const { L } = S;
  cv.width = L.W;
  cv.height = L.H;
  cv.style.width = `${L.W * L.scale}px`;
  cv.style.height = `${L.H * L.scale}px`;
  cv.style.transform = "";
  document.documentElement.style.setProperty("--px", `${L.scale}px`);
  S.intro = arrive && !still.matches ? 0 : 1;
  if (still.matches) S.night = S.nightTo;
  // The two ways out are named for where they lead.
  const things = S.made.things(S);
  for (const id of ["go1", "go2"]) {
    const el = nav.querySelector(`[data-spot="${id}"]`);
    const name = NAMES[things[id].to];
    if (!name) throw new Error(`${def.id}: "${id}" leads to an unknown place "${things[id].to}"`);
    el.setAttribute("aria-label", `Go to ${name}`);
    el.querySelector(".tag").textContent = name;
  }
  frame(0);
  drawIcons();
}

function resize() {
  // A phone's address bar sliding away fires resize without changing the scene's size: skip those.
  const next = layout(innerWidth, innerHeight, S.def.slots);
  if (next.W !== S.L.W || next.H !== S.L.H || next.scale !== S.L.scale) build(S.def, false);
}

// Leaving: the picture closes in on the way out and breaks into blocks; then the place changes.
function travel(to, spot) {
  if (S.leaving) return;
  const from = P[spot];
  cv.style.transformOrigin = `${(from.x + from.w / 2) * S.L.scale}px ${(from.y + from.h / 2) * S.L.scale}px`;
  S.leaving = { to, t: still.matches ? 1 : 0 };
}
function arrive(to) {
  const radio = document.getElementById(`t-${to}`);
  if (!radio) throw new Error(`no theme choice for the place "${to}"`);
  radio.checked = true;
  radio.dispatchEvent(new Event("change", { bubbles: true }));
}
for (const id of ["go1", "go2"]) nav.querySelector(`[data-spot="${id}"]`).addEventListener("click", () => travel(P[id].to, id));
const syncPlace = () => { if (chosenPlace() !== S.def.id) build(placeById(chosenPlace()), true); };
document.addEventListener("change", (e) => { if (e.target.name === "theme") syncPlace(); });
systemDark.addEventListener("change", syncPlace);

// Hints that things can be clicked. Each in turn glints (and on a touch screen, which has no
// hover, shows its name for a moment): what there is to read first, then the ways out, then round again in
// a new order, more slowly. Nothing is skipped and nothing repeats within a round.
const FIRST_ROUND = ["writing", "about", "build", "go1", "go2", "signin"];
function hints(dt) {
  if (S.hinting && (S.hintLeft -= dt) <= 0) {
    nav.querySelector(`[data-spot="${S.hinting}"]`).classList.remove("hint");
    S.hinting = null;
  }
  if (S.intro < 1 || S.leaving || panels.isOpen() || S.hover) return;
  S.hint -= dt;
  if (S.hint > 0) return;
  if (!S.queue?.length) {
    S.queue = S.rounds ? [...FIRST_ROUND].sort(() => S.rand() - 0.5) : [...FIRST_ROUND];
    S.rounds = (S.rounds ?? 0) + 1;
  }
  const id = S.queue.shift();
  const p = P[id];
  S.hint = S.rounds > 1 ? 4 + S.rand() * 3 : 2.5;
  S.fx.sparkles.push({ x: p.x + Math.round(p.w * (0.3 + S.rand() * 0.4)), y: p.y + Math.round(Math.min(p.h, 30) * S.rand() * 0.5), life: 0.7 });
  if (noHover.matches) {
    S.hinting = id;
    S.hintLeft = 1.8;
    nav.querySelector(`[data-spot="${id}"]`).classList.add("hint");
  }
}

function update(dt) {
  S.time += dt;
  updateFigure(S.actors.fig, S, dt);
  updateCrab(S.actors.crab, S, dt);
  for (const k of S.actors.koi) updateKoi(k, S, dt);
  updateFx(S, dt);
  S.made.update?.(S, dt);
  hints(dt);
  S.nextRain = (S.nextRain ?? 50 + S.rand() * 60) - dt;
  if (S.nextRain <= 0) { S.rain = 7; S.nextRain = 80 + S.rand() * 80; }
}

let nightClock = 0;
function frame(dt) {
  // The flash of rings ends by the clock even when nothing else moves (reduced motion).
  S.flash = Math.max(0, (S.flash ?? 0) - dt);
  if (!still.matches) update(dt);
  // Day and night change in six hard steps, not a smooth fade.
  nightClock += dt;
  if (S.night !== S.nightTo && nightClock > 0.07) {
    nightClock = 0;
    S.night = Math.round((S.night + Math.sign(S.nightTo - S.night) / 6) * 6) / 6;
  }
  P = pose(S);
  render(g, S, P);
  if (S.leaving) mosaic(g, S, scratch, 1 - S.leaving.t);
  else if (S.intro < 1) mosaic(g, S, scratch, S.intro);
  spots.update(P, S.L.scale, S.L.inner.y0);
}

// Pointer: the fireflies follow it; a click on the ground sends Doug there; a tap on the glass
// startles the animals; the mister on the lid makes it rain.
const toScene = (e) => ({ x: Math.floor(e.clientX / S.L.scale), y: Math.floor(e.clientY / S.L.scale) });
stage.addEventListener("pointermove", (e) => { S.pointer = toScene(e); });
stage.addEventListener("pointerleave", () => { S.pointer = null; });
cv.addEventListener("pointerdown", (e) => {
  if (panels.isOpen()) { panels.close(); return; }
  const { x, y } = toScene(e);
  const { inner, tank, gy, walkRange } = S.L;
  if (x < tank.x || x >= tank.x + tank.w) return;
  if (y < inner.y0) { S.rain = 9; return; }
  if (y > gy - 24 && y < inner.y1) {
    const fig = S.actors.fig;
    fig.to = Math.min(walkRange[1], Math.max(walkRange[0], x));
    fig.wave = 0;
    S.flash = 1.2;
    return;
  }
  // A tap on empty glass startles the animals and, for a moment, rings everything that can be clicked.
  if (y < inner.y1) {
    startle(S, x, y);
    S.flash = 1.2;
  }
});
nav.querySelector('[data-spot="doug"]').addEventListener("click", () => {
  const fig = S.actors.fig;
  fig.to = null;
  fig.wave = 1.6;
  fig.rest = 3;
});

// The small pictures in the panel headers are this place's own things: the crown of whatever
// stands for experience, the crab, and whatever stands for writing.
function drawIcons() {
  for (const icon of document.querySelectorAll("canvas[data-icon]")) {
    const src = P[icon.dataset.icon].icon ?? P[icon.dataset.icon].img;
    const w = Math.min(24, src.width), h = Math.min(16, src.height);
    icon.width = 24;
    icon.height = 16;
    icon.getContext("2d").drawImage(src, Math.floor((src.width - w) / 2), 0, w, h, Math.floor((24 - w) / 2), 16 - h, w, h);
  }
}

let panels = { isOpen: () => false };
build(placeById(chosenPlace()), true);
panels = bindPanels({ nav, originOf: (id) => spots.rect(P[id], S.L.scale) });
addEventListener("resize", resize);

let before = performance.now();
function tick(now) {
  // The opening runs on the wall clock, so a slow first few frames cannot stretch it.
  if (S.intro < 1) S.intro = Math.min(1, S.intro + (now - before) / 1100);
  if (S.leaving) {
    S.leaving.t = Math.min(1, S.leaving.t + (now - before) / 450);
    // Closing in on the way out, in five hard steps.
    cv.style.transform = `scale(${1 + Math.floor(S.leaving.t * 5) * 0.12})`;
    if (S.leaving.t >= 1) arrive(S.leaving.to);
  }
  frame(Math.min(0.05, (now - before) / 1000));
  before = now;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
