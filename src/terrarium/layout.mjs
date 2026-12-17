// Fits the scene to the window. The canvas is drawn at a low resolution and shown at a whole
// number of screen pixels per scene pixel, so the size of the scene (not of its pixels) changes with the window.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export const SIZES = { bamboo: 40, house: 26, lantern: 11, rock: 24 };

export function layout(vw, vh) {
  // Big pixels, but never so big that a narrow phone cannot fit the scene across.
  const scale = Math.max(2, Math.min(Math.round(Math.sqrt((vw * vh) / 38000)), Math.floor(vw / 165)));
  const W = Math.ceil(vw / scale), H = Math.ceil(vh / scale);
  const shelf = 10, top = 6, lid = 5, base = 5, post = 2;
  const th = H - shelf - top;
  const tw = Math.min(W - 8, Math.round(th * 2.3));
  const tank = { x: Math.round((W - tw) / 2), y: top, w: tw, h: th, lid, base };
  const inner = { x0: tank.x + post, x1: tank.x + tw - post, y0: top + lid, y1: top + th - base };
  const iw = inner.x1 - inner.x0, ih = inner.y1 - inner.y0;
  // On a tall window the ground is deep, which lifts the garden toward the middle of the screen.
  const portrait = H > W;
  const soil = clamp(Math.round(ih * (portrait ? 0.36 : 0.2)), 34, 170);
  const gy = inner.y1 - soil;
  const pebbleTop = inner.y1 - Math.min(24, Math.round(soil * 0.3));

  // Left to right: bamboo, house, lantern, pond, rock. The pond takes up the slack.
  const fixed = SIZES.bamboo + SIZES.house + SIZES.lantern + SIZES.rock;
  const pondW = clamp(Math.round(iw * 0.26), 34, 96);
  const gap = Math.max(2, Math.floor((iw - fixed - pondW) / 6));
  let x = inner.x0 + Math.max(0, Math.floor((iw - fixed - pondW - gap * 6) / 2)) + gap;
  const place = (w) => { const at = x; x += w + gap; return at; };
  const bambooX = place(SIZES.bamboo), houseX = place(SIZES.house), lanternX = place(SIZES.lantern);
  const pondX = place(pondW), rockX = place(SIZES.rock);

  const pond = { x0: pondX, x1: pondX + pondW, surface: gy + 2, depth: [] };
  const maxDepth = clamp(Math.round(soil * 0.32), 6, 11);
  for (let i = 0; i < pondW; i++) pond.depth.push(2 + Math.round(maxDepth * Math.sin((Math.PI * (i + 0.5)) / pondW) ** 0.6));

  const ground = (px) => gy + Math.round(1.2 * Math.sin(px * 0.13) + 0.8 * Math.sin(px * 0.31 + 1));
  const inPond = (px) => px >= pond.x0 - 2 && px < pond.x1 + 2;
  // Where feet go: the ground, or the bridge deck over the pond.
  const walk = (px) => {
    if (!inPond(px)) return ground(px);
    const t = (px - (pond.x0 - 2)) / (pondW + 4);
    return gy - Math.round(5 * Math.sin(Math.PI * t));
  };

  const ww = Math.round(clamp(tw * (portrait ? 0.42 : 0.26), 40, 96));
  const wh = Math.round(clamp(ih * (portrait ? 0.24 : 0.44), 36, 110));
  const win = { x: Math.round(tank.x + tw * (portrait ? 0.5 : 0.6)), y: inner.y0 + Math.round(ih * 0.1), w: ww, h: wh };

  // The crab's burrow: a chamber in the soil, seen in cross-section, left of the pond.
  // In a tall tank it sits deep, clear of the things above it and nearer the thumb.
  const burrowTop = gy + (portrait ? Math.round(soil * 0.4) : 8);
  const burrow = { x0: inner.x0 + 5, x1: portrait ? inner.x1 - 5 : pond.x0 - 5, top: burrowTop, floor: burrowTop + 11 };

  // Where Doug may stop: on the bridge, or in a gap between things, so he never stands in front of one.
  const gaps = [
    [pond.x0 + 4, pond.x1 - 4], [bambooX + SIZES.bamboo + 2, houseX - 5], [houseX + SIZES.house + 5, lanternX - 5],
    [lanternX + SIZES.lantern + 5, pond.x0 - 5], [pond.x1 + 5, rockX - 5], [rockX + SIZES.rock + 5, inner.x1 - 7],
  ].filter(([lo, hi]) => hi - lo >= 2);

  return {
    scale, gaps, W, H, shelf, tank, inner, gy, soil, pebbleTop, pond, ground, walk, inPond, win, burrow, burrowLamp: { x: Math.round((burrow.x0 + burrow.x1) / 2) - 6, y: burrow.top + 3 }, crabRange: [burrow.x0 + 9, burrow.x1 - 22],
    walkRange: [inner.x0 + 7, inner.x1 - 7],
    bambooH: gy - inner.y0 - 3,
    at: { bamboo: bambooX, house: houseX, lantern: lanternX, rock: rockX },
  };
}
