// Kanazawa: a stone-paved teahouse street under a clear sky. A utility pole with four cross-arms,
// a lattice house with a curtain over its door, a bookshop, a print of Tokyo on an easel, and an
// alley that leads to Kyoto.
import { palette, sprites } from "./kanazawa-sprites.mjs";
import { PAL } from "../palette.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const WIRE = "#5a6b84", INK = "#3d342f";
const POLE_W = 23, MID = 11;

// The pole is as tall as the tank allows. Four cross-arms, one for each place on the timeline.
function makePole(t, h) {
  const c = t.canvas(POLE_W, h);
  const g = c.getContext("2d");
  const step = clamp(Math.round(h * 0.115), 9, 26);
  px(g, PAL.k, MID - 1, 0, 3, 1);
  px(g, PAL.k, MID - 2, 1, 5, h - 1);
  px(g, PAL.t, MID - 1, 1, 2, h - 1);
  px(g, PAL.T, MID + 1, 1, 1, h - 1);
  const arms = [11, 8, 11, 6].map((half, i) => {
    const y = 5 + i * step, x = MID - half, w = half * 2 + 1;
    px(g, PAL.k, x, y, w, 4);
    px(g, palette[3], x + 1, y + 1, w - 2, 1);
    px(g, palette[2], x + 1, y + 2, w - 2, 1);
    for (const ix of half > 8 ? [x + 1, x + 5, x + w - 6, x + w - 2] : [x + 1, x + w - 2]) {
      px(g, PAL.k, ix, y - 3);
      px(g, PAL.h, ix, y - 2, 1, 2);
    }
    return { y, x0: x + 1, x1: x + w - 2 };
  });
  // A transformer can under the lowest arm, climbing pegs, and warning stripes at the foot.
  const can = arms[3].y + 6;
  px(g, PAL.k, 2, can, 8, 10);
  px(g, PAL.T, 3, can + 1, 6, 8);
  px(g, PAL.t, 3, can + 1, 2, 8);
  px(g, PAL.u, 3, can + 4, 6, 1);
  for (let y = can + 15, n = 0; y < h - 18; y += 6, n++) px(g, PAL.k, n % 2 ? MID - 3 : MID + 3, y);
  for (let y = h - 15; y < h - 5; y++) for (let x = MID - 1; x <= MID + 1; x++) px(g, ((x + y) >> 1) % 2 ? PAL.y : PAL.k, x, y);
  return { img: c, arms };
}

function sky(g, L, rand) {
  const { x0, x1, y0 } = L.inner, h = L.gy - y0 + 4;
  const bands = ["#6c9ddf", "#7aabe8", "#89b9f2", "#9bc1ee", "#adc8ea", "#c2d6ee"];
  const each = Math.ceil(h / bands.length);
  bands.forEach((colour, i) => {
    px(g, colour, x0, y0 + i * each, x1 - x0, each);
    if (i > 0) for (let x = x0; x < x1; x++) px(g, bands[i - 1], x, y0 + i * each + (x % 2), 1, 1);
  });
  // A clear day: only a few thin clouds, high up.
  const count = 1 + Math.round(h / 70);
  for (let n = 0; n < count; n++) {
    const w = 10 + Math.floor(rand() * 14), x = x0 + Math.floor(rand() * (x1 - x0 - w)), y = y0 + 6 + Math.floor(rand() * h * 0.45);
    px(g, "#dfeaf7", x, y, w, 2);
    px(g, "#eef4fb", x + 3, y - 1, Math.round(w * 0.5), 1);
    px(g, "#c9dbf0", x + 2, y + 2, w - 5, 1);
  }
}

// A far hill and a row of pale tiled houses along the street behind, low in contrast.
function farTown(g, L, rand) {
  const { x0, x1 } = L.inner, gy = L.gy + 3;
  const rise = Math.min(30, Math.round((L.gy - L.inner.y0) * 0.2));
  for (let x = x0; x < x1; x++) {
    const top = Math.round(rise * (0.62 + 0.3 * Math.sin(x * 0.045 + 1.2) + 0.08 * Math.sin(x * 0.21)));
    px(g, "#a9c0b3", x, gy - top - 12, 1, top + 12);
    if ((x * 7) % 5 < 2) px(g, "#9bb4a4", x, gy - top - 12 + 2 + ((x * 3) % 5), 2, 2);
  }
  let x = x0 - 3;
  while (x < x1) {
    const w = 12 + Math.floor(rand() * 10), h = 10 + Math.floor(rand() * 8);
    px(g, "#b7aca0", x + 1, gy - h, w - 2, h);
    for (let lx = x + 2; lx < x + w - 2; lx += 2) px(g, "#a89d91", lx, gy - h + 4, 1, h - 4);
    px(g, "#b7aca0", x + 1, gy - Math.round(h * 0.5), w - 2, 1);
    px(g, "#93a0ad", x, gy - h - 1, w, 3);
    px(g, "#a4b0bb", x + 1, gy - h - 2, w - 2, 1);
    x += w + (rand() < 0.3 ? 3 : 0);
  }
  // Far poles, pale against the sky.
  for (const at of [0.33, 0.7, 0.93]) {
    const fx = Math.round(x0 + (x1 - x0) * at), tall = Math.min(64, Math.round((L.gy - L.inner.y0) * 0.42));
    px(g, "#9aabc0", fx, gy - tall - 14, 1, tall);
    px(g, "#9aabc0", fx - 3, gy - tall - 11, 7, 1);
    px(g, "#9aabc0", fx - 2, gy - tall - 7, 5, 1);
  }
}

// Wires run from each cross-arm to both sides of the tank, sagging a little.
function wires(g, L, pole, at) {
  const { x0, x1 } = L.inner;
  const span = (ax, ay, bx, by) => {
    const len = Math.abs(bx - ax), sag = clamp(len / 9, 2, 14);
    for (let i = 0; i <= len; i++) {
      const k = i / Math.max(1, len);
      px(g, WIRE, ax + Math.sign(bx - ax) * i, Math.round(ay + (by - ay) * k + sag * 4 * k * (1 - k)));
    }
  };
  pole.arms.forEach((arm, i) => {
    const y = at.y + arm.y - 2;
    span(at.x + arm.x0, y, x0, y + 3 - i * 2);
    span(at.x + arm.x1, y, x1, y - 5 + i * 3);
  });
}

function bird(g, x, y, up) {
  px(g, INK, x, y - 2 - up, 3, 2);
  px(g, INK, x - 1, y - 1 - up);
  px(g, PAL.Y, x + 3, y - 2 - up);
  if (up) px(g, INK, x - 1, y - 3 - up - (up % 2), 4, 1);
}

export default {
  id: "kanazawa",
  night: 0,
  sprites,
  palette,
  fire: "#8d8474",
  surface: ["#cbc4b6", "#aca598", "#8a8478"],
  decor: ["paver", "paver", "paver", "moss", "mossWide"],
  slots: [
    { id: "garden", w: 20, optional: true }, { id: "signin", w: 30 }, { id: "about", w: 21 }, { id: "writing", w: 30 },
    { id: "go1", w: 15 }, { id: "lamp", w: 9, optional: true }, { id: "go2", w: 28 },
  ],
  make(L, A, t) {
    const pole = makePole(t, L.tallH);
    const poleAt = t.stand(pole.img, L.at.about - 1);
    const { x0, x1, y0 } = L.inner;
    const perch = { x: poleAt.x + 4, y: poleAt.y + pole.arms[0].y };
    // One bird crosses the sky now and then.
    const flyer = { x: 0, y: 0, v: 0, wait: 3 };
    const statics = [];
    if (L.at.garden !== undefined) statics.push(t.stand(A.garden, L.at.garden));
    if (L.at.lamp !== undefined) statics.push(t.stand(A.paperLantern, L.at.lamp));
    const lamp = statics.find((s) => s.img === A.paperLantern);
    return {
      back(g) {
        sky(g, L, t.rng(11));
        farTown(g, L, t.rng(4));
        wires(g, L, pole, poleAt);
      },
      statics,
      lights: lamp ? [{ x: lamp.x + 4, y: lamp.y + 6, r: 26, colour: [70, 40, 16] }] : [],
      lit(g) {
        if (lamp) px(g, PAL.y, lamp.x + 2, lamp.y + 3, 5, 7);
      },
      things: (S) => {
        const beat = Math.floor(S.time / 0.26) % 2;
        const on = (id) => S.hover === id && beat;
        const breeze = on("signin") || (S.time % 11 < 1.3 && beat);
        return {
          about: { ...poleAt },
          signin: t.stand(breeze ? A.machiyaB : A.machiya, L.at.signin),
          writing: t.stand(on("writing") ? A.bookshopB : A.bookshop, L.at.writing),
          go1: { ...t.stand(on("go1") ? A.easelB : A.easel, L.at.go1), to: "tokyo", tint: "none" },
          go2: { ...t.stand(on("go2") || (S.time % 7 < 0.5) ? A.alleyB : A.alley, L.at.go2), to: "kyoto" },
        };
      },
      update(S, dt) {
        if (flyer.wait > 0) {
          flyer.wait -= dt;
          if (flyer.wait <= 0) {
            const right = S.rand() < 0.5;
            flyer.v = (right ? 1 : -1) * (14 + S.rand() * 8);
            flyer.x = right ? x0 + 2 : x1 - 6;
            flyer.y = y0 + 8 + S.rand() * (L.gy - y0) * 0.4;
          }
          return;
        }
        flyer.x += flyer.v * dt;
        flyer.y += Math.sin(S.time * 2) * dt * 2;
        if (flyer.x < x0 + 2 || flyer.x > x1 - 6) flyer.wait = 5 + S.rand() * 9;
      },
      draw(g, S) {
        // Two sparrows on the top arm; they flutter up when the pole is pointed at.
        const stir = S.hover === "about";
        bird(g, perch.x, perch.y, stir ? 1 + (Math.floor(S.time / 0.15) % 2) : 0);
        bird(g, perch.x + 9, perch.y, stir ? 2 - (Math.floor(S.time / 0.15) % 2) : Math.floor(S.time / 2.3) % 5 === 0 ? 1 : 0);
        if (flyer.wait > 0) return;
        const fx = Math.round(flyer.x), fy = Math.round(flyer.y), flap = Math.floor(S.time / 0.18) % 2;
        px(g, INK, fx + 1, fy, 2, 1);
        px(g, INK, fx, fy + (flap ? 1 : -1));
        px(g, INK, fx + 3, fy + (flap ? 1 : -1));
      },
    };
  },
};
