// Nara: deer on the dirt in front of the great temple hall, under pines and a bright sky. A pagoda
// stands for the timeline, prayer plaques for writing, the temple gate is the way in. The waiting
// train goes to Osaka and the torii leads back to Kyoto's bamboo.
import { PAL } from "../palette.mjs";
import { palette, sprites } from "./nara-sprites.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// A pagoda with four roofed tiers and a spire, as tall as the tank allows. `lit` tiers have a lamp in the window.
function makePagoda(canvas, H, lit) {
  const W = 29, cx = 14;
  const c = canvas(W, H);
  const g = c.getContext("2d");
  const spire = Math.round(H * 0.17);
  const tier = Math.floor((H - spire - 3) / 4);
  px(g, PAL.k, 1, H - 3, 27, 3);
  px(g, PAL.t, 2, H - 3, 25, 1);
  let y = H - 3; // the row under this tier's floor
  for (let i = 0; i < 4; i++) {
    const half = 8 - i, eave = 14 - i, top = y - (tier - 5);
    px(g, PAL.k, cx - half - 1, top, half * 2 + 3, y - top);
    px(g, PAL.a, cx - half, top, half * 2 + 1, y - top);
    px(g, PAL.B, cx - half, top, half * 2 + 1, 1);
    px(g, PAL.A, cx - half, top + 1, half * 2 + 1, 1);
    for (const dx of [-half, -3, 3, half]) px(g, dx > 0 ? PAL.R : PAL.r, cx + dx, top + 1, 1, y - top - 1);
    px(g, lit > i ? PAL.y : PAL.S, cx - 1, top + 3, 3, y - top - 6);
    if (lit > i) px(g, PAL.h, cx, top + 4, 1, Math.max(1, y - top - 8));
    // The balcony rail.
    px(g, PAL.k, cx - half - 2, y - 3, half * 2 + 5, 1);
    px(g, PAL.r, cx - half - 1, y - 2, half * 2 + 3, 1);
    px(g, PAL.k, cx - half - 2, y - 1, half * 2 + 5, 1);
    // The roof: five rows, widening to eaves that turn up at the tips.
    px(g, PAL.k, cx - eave, top - 1, eave * 2 + 1, 1);
    px(g, PAL.k, cx - eave, top - 2, eave * 2 + 1, 1);
    px(g, PAL.u, cx - eave + 1, top - 2, eave * 2 - 1, 1);
    px(g, PAL.k, cx - eave, top - 3, 1, 1);
    px(g, PAL.k, cx + eave, top - 3, 1, 1);
    px(g, PAL.k, cx - eave + 2, top - 3, eave * 2 - 3, 1);
    px(g, PAL.T, cx - eave + 3, top - 3, eave * 2 - 5, 1);
    px(g, PAL.k, cx - eave + 5, top - 4, eave * 2 - 9, 1);
    px(g, PAL.t, cx - eave + 6, top - 4, eave * 2 - 11, 1);
    px(g, PAL.k, cx - half + 2, top - 5, half * 2 - 3, 1);
    for (let x = cx - eave + 4; x < cx + eave - 3; x += 2) px(g, PAL.u, x, top - 3);
    y = top - 5;
  }
  // The spire: a mast with rings and a jewel.
  px(g, PAL.k, cx, 1, 1, y);
  for (let ry = y - 2; ry > 4; ry -= 2) px(g, PAL.Y, cx - 1, ry, 3, 1);
  px(g, PAL.y, cx - 1, 1, 3, 2);
  px(g, PAL.k, cx, 0);
  return c;
}

const SKY = ["#7fabea", "#93b9ee", "#a6c8f1", "#b9d7f4", "#cce8f8", "#dff1f8"];

function sky(g, L, rand) {
  const { inner } = L, h = L.gy - inner.y0, w = inner.x1 - inner.x0;
  // On a tall phone the sky runs through every band; a wide window only has room for the paler ones.
  const bands = h > 150 ? SKY : SKY.slice(2);
  bands.forEach((colour, i) => {
    const y = inner.y0 + Math.round((h * i) / bands.length);
    px(g, colour, inner.x0, y, w, Math.ceil(h / bands.length) + 6);
    if (i) for (let x = inner.x0 + (i % 2); x < inner.x1; x += 2) px(g, colour, x, y - 1);
  });
  for (let n = 0; n < Math.max(3, Math.round(h / 22)); n++) {
    const cw = 12 + Math.floor(rand() * 16);
    const x = inner.x0 + Math.floor(rand() * (w - cw)), y = inner.y0 + 4 + Math.floor(rand() * h * 0.62);
    px(g, "#e3eff8", x, y + 2, cw, 2);
    px(g, "#f7fbfd", x + 2, y, cw - 6, 2);
    px(g, "#f7fbfd", x + 1, y + 1, cw - 2, 2);
    px(g, "#f7fbfd", x + 5, y - 1, Math.max(3, cw - 14), 1);
  }
  // Low hills behind the park.
  for (let x = inner.x0; x < inner.x1; x++) {
    const top = Math.round(13 + 5 * Math.sin(x * 0.045 + 1) + 2 * Math.sin(x * 0.13));
    px(g, "#c3dab9", x, L.gy - top, 1, top + 3);
    px(g, "#b4cfac", x, L.gy - top + 5 + ((x * 7) % 3), 1, top);
  }
}

// A pine with flat pads of needles on a leaning trunk.
function pine(g, x, base, h, rand) {
  let tx = x;
  const lean = rand() < 0.5 ? -1 : 1;
  for (let i = 0; i < h; i++) {
    if (i % 9 === 8) tx += rand() < 0.7 ? lean : -lean;
    px(g, "#b8a08e", tx, base - i, 2, 1);
    px(g, "#a58d7c", tx + 1, base - i);
    if (i > h * 0.35 && i % 7 === 3) {
      const side = (i >> 2) % 2 ? -1 : 1, pw = Math.round(8 + rand() * 6 + (1 - i / h) * 7);
      const left = tx + (side < 0 ? -pw + 3 : -1);
      px(g, "#8fae88", left + 1, base - i + 1, pw - 2, 1);
      px(g, "#a3c098", left, base - i - 1, pw, 2);
      px(g, "#b5cea6", left + 2, base - i - 2, pw - 4, 1);
    }
  }
  px(g, "#a3c098", tx - 4, base - h - 1, 10, 2);
  px(g, "#b5cea6", tx - 2, base - h - 2, 6, 1);
  px(g, "#8fae88", tx - 3, base - h + 1, 8, 1);
}

// The great hall: two tiled roofs, the upper with gold horns on its ridge, over red pillars.
function hall(g, cx, base, hw) {
  const roof = "#9ba7b4", roofDark = "#8693a2", wall = "#efe6d9", red = "#dba596", wood = "#b9a190";
  const tier = (y, half, rows, grow) => {
    for (let j = 0; j < rows; j++) {
      const r = Math.round(half + j * grow);
      px(g, j === rows - 1 || j % 2 ? roofDark : roof, cx - r, y + j, r * 2 + 1, 1);
    }
    const r = Math.round(half + (rows - 1) * grow);
    px(g, roofDark, cx - r - 1, y + rows - 2, 1, 1);
    px(g, roofDark, cx + r + 1, y + rows - 2, 1, 1);
  };
  const walls = (y, half, rows) => {
    px(g, wall, cx - half, y, half * 2 + 1, rows);
    px(g, wood, cx - half, y, half * 2 + 1, 1);
    for (let x = -half; x <= half; x += 5) px(g, red, cx + x, y + 1, 1, rows - 1);
    px(g, red, cx + half, y + 1, 1, rows - 1);
  };
  const up = Math.round(hw * 0.62);
  walls(base - 12, hw - 5, 14);
  px(g, wood, cx - 4, base - 9, 9, 11);
  px(g, "#a38a79", cx - 3, base - 8, 7, 10);
  tier(base - 19, hw - 9, 7, 1.6);
  walls(base - 25, up - 3, 6);
  px(g, "#f5d98f", cx - 2, base - 23, 5, 3);
  tier(base - 35, up * 0.5, 10, (up * 0.62 + 4) / 9);
  px(g, roofDark, cx - Math.round(up * 0.5), base - 36, Math.round(up * 0.5) * 2 + 1, 1);
  for (const s of [-1, 1]) {
    px(g, "#e6c970", cx + s * Math.round(up * 0.5) - (s > 0 ? 1 : 0), base - 38, 2, 2);
    px(g, "#e6c970", cx + s * (Math.round(up * 0.5) - 1) - (s > 0 ? 1 : 0), base - 39, 2, 1);
  }
}

// When the things stand shoulder to shoulder (a phone), layout has no free ground to offer: only
// seams between things, or the whole walk range. Then the hall goes up on a hill and the deer live up there.
const cramped = (L) => !L.gaps.some(([a, b]) => b - a >= 2 && b - a < L.walkRange[1] - L.walkRange[0]);
const LIFT = 36;
function hillOf(L) {
  const w = L.inner.x1 - L.inner.x0, cx = L.inner.x0 + Math.round(w * 0.56), hw = Math.round(clamp(w * 0.27, 34, 58));
  return { cx, hw, top: (x) => Math.round(clamp(LIFT - (Math.abs(x - cx) - hw - 11) * 0.8, 4, LIFT)) };
}

// Deer: they wander and graze, come a little way toward the pointer and bow to it, and bow to Doug.
// They rest only on free ground (the gaps between things), or on the hill's shoulders when there is none.
function makeHerd(L, A, t) {
  const [lo, hi] = L.walkRange, high = cramped(L), hill = hillOf(L);
  const rests = high ? [-1, 1].map((s) => [hill.cx + s * (hill.hw - 2) - 3, hill.cx + s * (hill.hw - 2) + 3]) : L.gaps;
  const feet = high ? (x) => L.gy - hill.top(x) + 1 : L.walk;
  const off = ([a, b], x) => Math.max(a - x, x - b, 0);
  const home = (x) => rests.reduce((a, b) => (off(a, x) <= off(b, x) ? a : b));
  const flip = (img) => { const c = t.canvas(img.width, img.height), g = c.getContext("2d"); g.translate(img.width, 0); g.scale(-1, 1); g.drawImage(img, 0, 0); return c; };
  const frames = {};
  for (const name of ["Stand", "Step", "Bow", "Graze", "Chew"]) frames[name] = [flip(A[`deer${name}`]), A[`deer${name}`]];
  const count = high || L.W < 200 ? 2 : 3;
  const wide = [...rests].sort((a, b) => b[1] - b[0] - (a[1] - a[0]));
  const spot = (i) => { const [a, b] = wide[i % wide.length]; return clamp((a + b) / 2, lo + 6, hi - 6); };
  const deer = Array.from({ length: count }, (_, i) => ({ x: spot(i), dir: i % 2 ? 1 : -1, mode: i === 1 ? "graze" : "stand", t: 1 + i * 1.7, to: 0, cool: 0 }));
  const birds = Array.from({ length: L.portrait ? 3 : 2 }, (_, i) => ({ x: L.inner.x0 + 20 + i * 47, y: L.inner.y0 + 8 + i * 9 + Math.round((L.gy - L.inner.y0) * 0.12 * i), v: 5 + i * 2 }));
  return {
    update(S, dt) {
      const p = S.pointer, fig = S.actors.fig;
      // Not while a thing is pointed at: a deer must not walk in front of what is about to be clicked.
      const called = !high && !S.hover && !S.hinting && p && p.y > L.gy - 40 && p.y < L.gy + 14 && p.x > lo && p.x < hi ? p.x : null;
      const nearest = called === null ? null : deer.reduce((a, b) => (Math.abs(a.x - called) < Math.abs(b.x - called) ? a : b));
      for (const d of deer) {
        d.t -= dt;
        d.cool -= dt;
        if (d === nearest && Math.abs(called - d.x) < 70) {
          d.dir = called > d.x ? 1 : -1;
          d.mode = Math.abs(called - d.x) > 13 ? "walk" : "bow";
          d.to = called - d.dir * 12;
          d.t = 1.5;
        } else if (d.mode !== "walk" && d.mode !== "bow" && d.cool <= 0 && !high && Math.abs(fig.x - d.x) < 17) {
          d.dir = fig.x > d.x ? 1 : -1;
          d.mode = "bow";
          d.t = 1.6;
          d.cool = 9;
        } else if (d.t <= 0) {
          // Left in front of a thing (it came to the pointer, or bowed there): go back to free ground.
          const away = off(home(d.x), d.x) > 1, r = away ? 0 : S.rand();
          d.mode = r < 0.4 ? "walk" : r < 0.8 ? "graze" : "stand";
          d.t = d.mode === "walk" ? 9 : 2 + S.rand() * 4;
          if (d.mode === "walk") {
            const [a, b] = away ? home(d.x) : rests[Math.floor(S.rand() * rests.length)];
            d.to = clamp(a + S.rand() * (b - a), lo + 6, hi - 6);
            d.dir = d.to > d.x ? 1 : -1;
          }
        }
        if (d.mode === "walk") {
          d.x = clamp(d.x + d.dir * 8 * dt, lo, hi);
          if ((d.to - d.x) * d.dir <= 0) { d.mode = "stand"; d.t = 0.8 + S.rand() * 2; }
        }
      }
      for (const b of birds) {
        b.x += b.v * dt;
        if (b.x > L.inner.x1 - 5) b.x = L.inner.x0 + 2;
      }
    },
    draw(g, S, T) {
      const beat = Math.floor(S.time * 3);
      for (const b of birds) {
        const x = Math.round(b.x), flap = (beat + b.v) % 2;
        px(g, "#6f7f99", x + 1, b.y + 1);
        px(g, "#6f7f99", x, b.y + (flap ? 0 : 1));
        px(g, "#6f7f99", x + 2, b.y + (flap ? 0 : 1));
      }
      for (const d of deer) {
        const name = d.mode === "walk" ? (Math.floor(S.time * 5) % 2 ? "Step" : "Stand") : d.mode === "graze" ? (beat % 3 ? "Graze" : "Chew") : d.mode === "bow" ? (Math.floor(S.time * 2.4) % 2 ? "Bow" : "Stand") : "Stand";
        const x = Math.round(d.x);
        g.drawImage(t.tinted(frames[name][d.dir > 0 ? 1 : 0], T.ambient), x - (d.dir > 0 ? 5 : 9), feet(x) - 10);
      }
    },
  };
}

export default {
  id: "nara",
  night: 0,
  sprites,
  palette,
  surface: ["#dcc6b4", "#c7ab97", "#a98b77"],
  decor: ["tuft", "tuft", "flower", "fern"],
  slots: [{ id: "about", w: 29 }, { id: "signin", w: 29 }, { id: "writing", w: 21 }, { id: "rail", w: 13, optional: true }, { id: "go1", w: 30 }, { id: "go2", w: 19 }],
  make(L, A, t) {
    const H = clamp(L.tallH - 2, 60, 128);
    const pagodas = [0, 1, 2, 3, 4].map((lit) => makePagoda(t.canvas, H, lit));
    const herd = makeHerd(L, A, t);
    const blink = (S, id, on, off, rate = 0.3) => (S.hover === id && Math.floor(S.time / rate) % 2 ? on : off);
    return {
      back(g) {
        const { inner } = L, w = inner.x1 - inner.x0, rand = t.rng(11);
        sky(g, L, rand);
        const { cx, hw, top: hillTop } = hillOf(L);
        const tall = L.portrait ? Math.min(L.tallH * 0.62, 150) : Math.min(L.tallH * 0.8, 120);
        for (let x = inner.x0 + 6; x < inner.x1 - 4; x += 17 + Math.floor(rand() * 22)) pine(g, x, L.gy + 2, Math.round(tall * (0.45 + rand() * 0.55)), rand);
        // On a phone the hall stands on a hill with a stair, so it shows above the things in front.
        const lift = L.portrait || cramped(L) ? LIFT : 0;
        if (lift) {
          for (let x = inner.x0; x < inner.x1; x++) {
            const top = hillTop(x);
            px(g, "#b6d0a8", x, L.gy - top, 1, top + 3);
            px(g, "#cbdfbd", x, L.gy - top, 1, 1 + ((x * 5) % 3 === 0 ? 1 : 0));
          }
          px(g, "#e6ded1", cx - 5, L.gy - lift, 11, lift + 3);
          for (let y = L.gy - lift + 2; y < L.gy + 3; y += 3) px(g, "#cdc3b4", cx - 5, y, 11, 1);
        }
        hall(g, cx, L.gy + 2 - lift, hw);
      },
      statics: L.at.rail === undefined ? [] : [t.stand(A.woodDeer, L.at.rail)],
      things: (S) => ({
        // Pointed at, the pagoda lights its windows tier by tier.
        about: { img: pagodas[S.hover === "about" ? 1 + (Math.floor(S.time / 0.28) % 4) : 0], x: L.at.about, y: L.ground(L.at.about + 14) - H + 2 },
        writing: t.stand(blink(S, "writing", A.emaSwing, A.ema), L.at.writing),
        signin: t.stand(S.hover === "signin" ? A.gateOpen : A.gate, L.at.signin),
        go1: { ...t.stand(blink(S, "go1", A.trainOpen, A.train, 0.45), L.at.go1), to: "osaka" },
        go2: { ...t.stand(blink(S, "go2", A.toriiSway, A.torii, 0.4), L.at.go2), to: "kyoto" },
      }),
      update: herd.update,
      draw: herd.draw,
    };
  },
};
