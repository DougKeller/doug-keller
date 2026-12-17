// Fits the scene to the window. The canvas is drawn at a low resolution and shown at a whole
// number of screen pixels per scene pixel, so the size of the scene (not of its pixels) changes with the window.
// What stands on the ground, left to right, comes from the place's `slots`.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Slots are placed left to right with equal gaps. A slot with `pond: true` takes up the slack; an
// `optional` slot is dropped when the window is too narrow for everything.
function place(slots, inner) {
  const iw = inner.x1 - inner.x0;
  const pondW = clamp(Math.round(iw * 0.26), 34, 96);
  const width = (list) => list.reduce((sum, s) => sum + (s.pond ? pondW : s.w), 0);
  let use = slots;
  if (iw - width(use) < (use.length + 1) * 2) use = use.filter((s) => !s.optional);
  const gap = Math.max(1, Math.floor((iw - width(use)) / (use.length + 1)));
  let x = inner.x0 + Math.max(0, Math.floor((iw - width(use) - gap * (use.length + 1)) / 2)) + gap;
  const at = {}, w = {};
  for (const s of use) {
    at[s.id] = x;
    w[s.id] = s.pond ? pondW : s.w;
    x += w[s.id] + gap;
  }
  return { at, w, order: use.map((s) => s.id), pondId: use.find((s) => s.pond)?.id };
}

export function layout(vw, vh, slots) {
  // Big pixels, but never so big that a narrow phone cannot fit the scene across.
  const scale = Math.max(2, Math.min(Math.round(Math.sqrt((vw * vh) / 38000)), Math.floor(vw / 165)));
  const W = Math.ceil(vw / scale), H = Math.ceil(vh / scale);
  const shelf = 10, top = 6, lid = 5, base = 5, post = 2;
  const th = H - shelf - top;
  const tw = Math.min(W - 8, Math.round(th * 2.3));
  const tank = { x: Math.round((W - tw) / 2), y: top, w: tw, h: th, lid, base };
  const inner = { x0: tank.x + post, x1: tank.x + tw - post, y0: top + lid, y1: top + th - base };
  const ih = inner.y1 - inner.y0;
  // On a tall window the ground is deep, which lifts the garden toward the middle of the screen.
  const portrait = H > W;
  const soil = clamp(Math.round(ih * (portrait ? 0.3 : 0.2)), 34, 170);
  const gy = inner.y1 - soil;
  const pebbleTop = inner.y1 - Math.min(24, Math.round(soil * 0.3));

  const { at, w, order, pondId } = place(slots, inner);
  let pond = null;
  if (pondId) {
    pond = { x0: at[pondId], x1: at[pondId] + w[pondId], surface: gy + 2, depth: [] };
    const maxDepth = clamp(Math.round(soil * 0.32), 6, 11);
    for (let i = 0; i < w[pondId]; i++) pond.depth.push(2 + Math.round(maxDepth * Math.sin((Math.PI * (i + 0.5)) / w[pondId]) ** 0.6));
  }

  const ground = (px) => gy + Math.round(1.2 * Math.sin(px * 0.13) + 0.8 * Math.sin(px * 0.31 + 1));
  const inPond = (px) => pond !== null && px >= pond.x0 - 2 && px < pond.x1 + 2;
  // Where feet go: the ground, or the bridge deck over the pond.
  const walk = (px) => {
    if (!inPond(px)) return ground(px);
    const t = (px - (pond.x0 - 2)) / (pond.x1 - pond.x0 + 4);
    return gy - Math.round(5 * Math.sin(Math.PI * t));
  };

  // A window on the room's back wall, for places that use one.
  const ww = Math.round(clamp(tw * (portrait ? 0.42 : 0.26), 40, 96));
  const wh = Math.round(clamp(ih * (portrait ? 0.24 : 0.44), 36, 110));
  const win = { x: Math.round(tank.x + tw * (portrait ? 0.5 : 0.6)), y: inner.y0 + Math.round(ih * 0.1), w: ww, h: wh };

  // The crab's burrow: a chamber in the soil, seen in cross-section. Beside the pond where there
  // is one; in a tall tank it sits deep, clear of the things above it and nearer the thumb.
  const burrowTop = gy + (portrait ? Math.round(soil * 0.4) : 8);
  const burrow = { x0: inner.x0 + 5, x1: portrait || !pond ? inner.x1 - 5 : pond.x0 - 5, top: burrowTop, floor: burrowTop + 11 };

  // Where Doug may stop: on the bridge, or in a gap between things, so he never stands in front of one.
  const gaps = pond ? [[pond.x0 + 4, pond.x1 - 4]] : [];
  let edge = inner.x0 + 7;
  for (const id of order) {
    gaps.push([edge, at[id] - 5]);
    edge = at[id] + w[id] + 5;
  }
  gaps.push([edge, inner.x1 - 7]);
  const open = gaps.filter(([lo, hi]) => hi - lo >= 2);
  // On the narrowest phones nothing is wide enough: then he stops at the seams between things,
  // so he covers an edge of two things and never the middle of one.
  const seams = order.slice(1).map((id) => [at[id] - 1, at[id] - 1]);

  return {
    scale, W, H, shelf, tank, inner, gy, soil, pebbleTop, pond, ground, walk, inPond, win, burrow, portrait, at, w,
    gaps: open.length ? open : seams,
    burrowLamp: { x: Math.round((burrow.x0 + burrow.x1) / 2) - 6, y: burrow.top + 3 },
    crabRange: [burrow.x0 + 9, burrow.x1 - 25],
    walkRange: [inner.x0 + 7, inner.x1 - 7],
    // The height from the ground to just under the lid: how tall the tallest thing may be.
    tallH: gy - inner.y0 - 3,
  };
}
