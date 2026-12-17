// Tokyo after dark: a five-storey pagoda with four lit tiers, an izakaya door, a goldfish bowl
// glowing on a stool, a kiosk of prints, a station mouth (to Hakone) and a neon alley (to Osaka).
// Behind them towers at blue hour and an elevated railway with a train that passes now and then.
import { PAL, ROOM } from "../palette.mjs";
import { palette, sprites } from "./tokyo-sprites.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
const COLOURS = { ...PAL, ...palette, f: PAL.y };
const WARM = [60, 40, 16], PINK = [40, 10, 22], RED = [56, 16, 10], BLUE = [16, 24, 44];
const DECK = 36; // the railway's deck, in pixels above the ground

// Only the pixels of a sprite that glow, at full colour, to paint over it once the dark is applied.
function glowOf(t, rows, letters) {
  const c = t.canvas(rows[0].length, rows.length);
  const g = c.getContext("2d");
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (letters.includes(ch)) px(g, COLOURS[ch], x, y); }));
  return c;
}

// The pagoda is sized to the tank: a spire, then four roofed tiers, each wider than the one above.
function makePagoda(t, tallH) {
  const spire = 13, base = 3, w = 31, cx = 15;
  const tier = Math.max(13, Math.min(24, Math.floor((tallH - 4 - spire - base) / 4)));
  const h = spire + tier * 4 + base;
  const img = t.canvas(w, h), glow = t.canvas(w, h);
  const g = img.getContext("2d"), gl = glow.getContext("2d");
  const row = (ctx, colour, y, half) => px(ctx, colour, cx - half, y, half * 2 + 1, 1);
  // Spire: a gold mast with rings.
  px(g, PAL.k, cx, 0, 1, 2);
  for (let y = 2; y < spire; y++) {
    const ring = y > 3 && y % 2 === 0;
    row(g, PAL.k, y, ring ? 2 : 1);
    row(g, ring ? PAL.y : PAL.Y, y, ring ? 1 : 0);
    row(gl, ring ? PAL.y : PAL.Y, y, ring ? 1 : 0);
  }
  const eave = [10, 12, 13, 15], body = [5, 6, 7, 8], tiers = [];
  for (let i = 0; i < 4; i++) {
    const y0 = spire + i * tier, e = eave[i], b = body[i];
    // Roof: five rows, the eave tips turned up.
    [[b + 1, PAL.k], [b + 3, PAL.T], [e - 2, PAL.u], [e, PAL.T]].forEach(([half, colour], r) => {
      row(g, PAL.k, y0 + r, half);
      if (r) row(g, colour, y0 + r, half - 1);
    });
    px(g, PAL.t, cx - b - 1, y0 + 1, 2 * b + 3, 1);
    px(g, PAL.k, cx - e, y0 + 2);
    px(g, PAL.k, cx + e, y0 + 2);
    row(g, PAL.k, y0 + 4, e - 1);
    // Body: vermilion posts with lit paper between them, and a railed balcony.
    const top = y0 + 5, bottom = y0 + tier - 1;
    for (let y = top; y <= bottom; y++) {
      row(g, PAL.k, y, b);
      row(g, y === top ? PAL.R : PAL.r, y, b - 1);
    }
    for (let dx = -b + 1; dx <= b - 1; dx++) {
      if ((dx + b) % 3 === 0) continue;
      px(g, palette.z, cx + dx, top + 2, 1, bottom - top - 4);
      px(gl, PAL.y, cx + dx, top + 2, 1, bottom - top - 4);
      px(gl, PAL.h, cx + dx, top + 2);
    }
    row(g, PAL.k, bottom - 1, b + 2);
    row(g, PAL.a, bottom - 1, b + 1);
    row(g, PAL.R, bottom, b - 1);
    tiers.push({ y: top, h: bottom - top });
  }
  px(g, PAL.k, cx - 1, h - base - 6, 3, 6);
  px(gl, PAL.k, cx - 1, h - base - 6, 3, 4);
  for (let r = 0; r < base; r++) {
    row(g, PAL.k, h - base + r, body[3] + 2 + r);
    if (r < base - 1) row(g, r ? PAL.T : PAL.t, h - base + r, body[3] + 1 + r);
  }
  return { img, glow, tiers, spire };
}

// A three-car train for the elevated line, already in its night colours.
function makeTrain(t) {
  const car = 17, c = t.canvas(car * 3, 6);
  const g = c.getContext("2d");
  for (let n = 0; n < 3; n++) {
    const x = n * car;
    px(g, "#2c3044", x + 1, 0, car - 2, 1);
    px(g, "#59617c", x, 1, car - 1, 4);
    px(g, "#4f9a5c", x, 4, car - 1, 1);
    px(g, "#1c1d28", x + 2, 5, 3, 1);
    px(g, "#1c1d28", x + car - 6, 5, 3, 1);
    for (let wx = x + 2; wx < x + car - 3; wx += 3) px(g, PAL.y, wx, 2, 2, 2);
  }
  return c;
}

// Sky at blue hour, towers with lit windows, a neon sign or two, and the elevated railway.
// Colours are painted as by day; the night map darkens all but the `bright` rectangles.
function city(g, L, t, out) {
  const { inner, gy } = L;
  const x0 = inner.x0, x1 = inner.x1, top = inner.y0, h = gy - top;
  const rand = t.rng(11);
  const sky = ["#252c42", "#33405f", "#475a86", "#6584b4", "#93b6e6"];
  sky.forEach((colour, i) => {
    const y = top + Math.round((h * i) / 5);
    px(g, colour, x0, y, x1 - x0, Math.ceil(h / 5) + 6);
    if (i) for (let x = x0 + (i % 2); x < x1; x += 2) px(g, colour, x, y - 1);
  });
  for (let n = 0; n < Math.round((x1 - x0) / 9); n++) px(g, PAL.h, x0 + Math.floor(rand() * (x1 - x0)), top + 1 + Math.floor(rand() * h * 0.3));
  const mx = x1 - 14, my = top + 9;
  px(g, ROOM.moon, mx, my - 3, 3, 7);
  px(g, ROOM.moon, mx - 2, my - 1, 7, 3);
  px(g, ROOM.moon, mx - 1, my - 2, 5, 5);
  px(g, "#d8cfa4", mx + 1, my, 2, 1);
  out.bright.push({ x: mx, y: my - 3, w: 3, h: 7 }, { x: mx - 2, y: my - 1, w: 7, h: 3 }, { x: mx - 1, y: my - 2, w: 5, h: 5 });

  const pagoda = [L.at.about - 3, L.at.about + 34];
  const tower = (bx, bw, bh, wall, edge, chance, lowest) => {
    const by = gy - bh;
    px(g, wall, bx, by, bw, bh + 4);
    px(g, edge, bx + bw - 2, by, 2, bh + 4);
    for (let wy = by + 3; wy < lowest; wy += 4) {
      for (let wx = bx + 2; wx < bx + bw - 3; wx += 3) {
        if (rand() > chance || wx < x0 || wx + 2 > x1) continue;
        const pick = rand();
        px(g, pick < 0.72 ? PAL.y : pick < 0.86 ? "#f1e4c0" : pick < 0.94 ? palette.q : palette.j, wx, wy, 2, 2);
        out.bright.push({ x: wx, y: wy, w: 2, h: 2 });
      }
    }
    return by;
  };
  // Far towers, tall and pale. Behind the pagoda they stay low so its outline is against the sky.
  for (let bx = x0 - 3; bx < x1; ) {
    const bw = 9 + Math.floor(rand() * 10);
    const low = bx + bw > pagoda[0] && bx < pagoda[1];
    const bh = Math.round(h * (low ? 0.2 + rand() * 0.12 : 0.5 + rand() * 0.44));
    const by = tower(bx, bw, bh, rand() < 0.5 ? "#6678ae" : "#5c6da2", "#526295", 0.2, gy - DECK - 14);
    if (!low && rand() < 0.6 && by > top + 8) {
      px(g, "#526295", bx + (bw >> 1), by - 5, 1, 5);
      out.beacons.push({ x: bx + (bw >> 1), y: by - 6 });
    }
    bx += bw + 1 + Math.floor(rand() * 3);
  }
  // Nearer towers, lower and darker, some with a vertical neon sign.
  let signs = 0;
  for (let bx = x0 - 6 + Math.floor(rand() * 8); bx < x1; ) {
    const bw = 12 + Math.floor(rand() * 11);
    if (bx + bw > pagoda[0] && bx < pagoda[1]) { bx = pagoda[1] + 1; continue; }
    const bh = Math.round(Math.max(DECK + 16 + rand() * 30, h * (0.26 + rand() * 0.26)));
    const by = tower(bx, bw, bh, "#363c5a", "#2c3150", 0.3, gy - DECK - 12);
    if (signs < 5 && rand() < 0.75 && bx > x0 + 2 && bx + 4 < x1) {
      const sh = 10 + Math.floor(rand() * 7), sy = Math.min(by + 3 + Math.floor(rand() * 9), gy - DECK - 13 - sh), colour = [palette.q, palette.j, palette.Q][signs % 3];
      px(g, PAL.k, bx - 1, sy - 1, 5, sh + 2);
      px(g, colour, bx, sy, 3, sh);
      for (let y = sy + 1; y < sy + sh - 1; y += 2) px(g, PAL.h, bx + 1, y, 1 + (y % 4 === 0 ? 1 : 0), 1);
      out.bright.push({ x: bx, y: sy, w: 3, h: sh });
      out.lights.push({ x: bx + 1, y: sy + (sh >> 1), r: 10, colour: signs % 3 === 1 ? BLUE : PINK });
      signs++;
    }
    bx += bw + 2 + Math.floor(rand() * 9);
  }
  // The elevated line: pillars, a deck, masts and a wire.
  const deck = gy - DECK;
  for (let x = x0 + 9; x < x1; x += 34) {
    px(g, "#494754", x, deck, 4, DECK + 4);
    px(g, "#3c3a46", x + 3, deck, 1, DECK + 4);
    px(g, "#5b5966", x + 18, deck - 11, 1, 11);
  }
  px(g, "#3e4666", x0, deck - 10, x1 - x0, 1);
  px(g, "#6b6976", x0, deck - 1, x1 - x0, 1);
  px(g, "#56545f", x0, deck, x1 - x0, 3);
  px(g, "#3c3a46", x0, deck + 3, x1 - x0, 1);
}

export default {
  id: "tokyo",
  night: 1,
  sprites,
  palette,
  fire: "#8a5a3c",
  surface: ["#9a96a2", "#7b7784", "#5e5a68"],
  decor: [],
  fx: { flies: false },
  slots: [
    { id: "about", w: 31 }, { id: "signin", w: 26 }, { id: "bowl", w: 11 }, { id: "writing", w: 22 },
    { id: "signal", w: 5, optional: true }, { id: "go1", w: 23 }, { id: "go2", w: 19 },
  ],
  make(L, A, t) {
    const pagoda = makePagoda(t, L.tallH), train = makeTrain(t);
    const glow = {};
    for (const [name, letters] of [["izakaya", "fr"], ["izakayaOpen", "fr"], ["kiosk", "yaqvY"], ["kioskFlutter", "yaqvY"], ["station", "fhagy"], ["stationOpen", "fhagy"], ["bowl", "Yyzqgl"], ["alley", "fqQhjr"]]) {
      glow[name] = glowOf(t, sprites[name], letters);
    }
    const alleyDim = glowOf(t, sprites.alley, "fr");
    const bowl = t.stand(A.bowl, L.at.bowl);
    const signal = L.at.signal === undefined ? null : t.stand(A.signal, L.at.signal);
    const gy = L.gy, mid = (id, w) => L.at[id] + (w >> 1);
    const out = {
      bright: [],
      beacons: [],
      lights: [
        { x: mid("about", 31), y: gy - 12, r: 22, colour: [40, 24, 10] },
        { x: L.at.signin + 15, y: gy - 3, r: 12, colour: WARM },
        { x: L.at.signin + 23, y: gy - 10, r: 11, colour: RED },
        { x: bowl.x + 5, y: bowl.y + 5, r: 14, colour: [64, 34, 8] },
        { x: mid("writing", 22), y: gy - 9, r: 17, colour: WARM },
        { x: mid("go1", 23), y: gy - 6, r: 16, colour: BLUE },
        { x: mid("go2", 19), y: gy - 8, r: 16, colour: PINK },
        ...(signal ? [{ x: signal.x + 2, y: signal.y + 1, r: 7, colour: RED }] : []),
      ],
    };
    // The train: waits out of sight, then crosses one way or the other.
    const rail = { x: 0, dir: 1, wait: 2.5 };
    const trainY = gy - DECK - 7;
    const pagodaY = gy - pagoda.img.height + 2;
    return {
      back: (g) => city(g, L, t, out),
      bright: out.bright,
      lights: out.lights,
      statics: signal ? [bowl, signal] : [bowl],
      things: (S) => ({
        about: { img: pagoda.img, x: L.at.about, y: pagodaY, tint: "lamp" },
        signin: { ...t.stand(S.hover === "signin" ? A.izakayaOpen : A.izakaya, L.at.signin), tint: "lamp" },
        writing: { ...t.stand(S.hover === "writing" && Math.floor(S.time / 0.28) % 2 ? A.kioskFlutter : A.kiosk, L.at.writing), tint: "lamp" },
        go1: { ...t.stand(S.hover === "go1" ? A.stationOpen : A.station, L.at.go1), tint: "lamp", to: "hakone" },
        go2: { ...t.stand(A.alley, L.at.go2), tint: "lamp", to: "osaka" },
      }),
      update(S, dt) {
        if (rail.wait > 0) {
          rail.wait -= dt;
          if (rail.wait <= 0) { rail.dir = -rail.dir; rail.x = rail.dir > 0 ? L.inner.x0 - train.width : L.inner.x1; }
          return;
        }
        rail.x += rail.dir * 42 * dt;
        if (rail.x > L.inner.x1 || rail.x < L.inner.x0 - train.width) rail.wait = 5 + (S.time % 5);
      },
      draw(g, S, T) {
        if (rail.wait > 0) return;
        // Cropped to the glass, and the pagoda drawn again over it so the train passes behind.
        const x = Math.round(rail.x), a = Math.max(x, L.inner.x0), b = Math.min(x + train.width, L.inner.x1);
        if (b <= a) return;
        g.drawImage(train, a - x, 0, b - a, 6, a, trainY, b - a, 6);
        const sy = trainY - pagodaY;
        if (a < L.at.about + 31 && b > L.at.about && sy >= 0) g.drawImage(t.tinted(pagoda.img, T.lamp), 0, sy, 31, 6, L.at.about, trainY, 31, 6);
      },
      lit(g, S, P) {
        const time = S.time, hover = S.hover;
        // Pagoda: all four tiers lit; pointed at, they light one by one from the ground up.
        const from = hover === "about" ? 3 - (Math.floor(time / 0.24) % 5) : -1;
        g.drawImage(pagoda.glow, 0, 0, 31, pagoda.spire, P.about.x, P.about.y, 31, pagoda.spire);
        pagoda.tiers.forEach((tier, i) => {
          if (i >= from) g.drawImage(pagoda.glow, 0, tier.y, 31, tier.h, P.about.x, P.about.y + tier.y, 31, tier.h);
        });
        g.drawImage(hover === "signin" ? glow.izakayaOpen : glow.izakaya, P.signin.x, P.signin.y);
        g.drawImage(P.writing.img === A.kiosk ? glow.kiosk : glow.kioskFlutter, P.writing.x, P.writing.y);
        g.drawImage(glow.bowl, bowl.x, bowl.y);
        // Station: the train's doors open when pointed at.
        g.drawImage(hover === "go1" ? glow.stationOpen : glow.station, P.go1.x, P.go1.y);
        // Alley: the neon stutters now and then; pointed at, it pulses.
        const off = hover === "go2" ? Math.floor(time / 0.16) % 3 === 0 : Math.sin(time * 3.1) + Math.sin(time * 7.3) > 1.75;
        g.drawImage(off ? alleyDim : glow.alley, P.go2.x, P.go2.y);
        // The goldfish circles its bowl, tail flicking behind it.
        const dir = Math.cos(time * 0.8) > 0 ? 1 : -1;
        const fx = bowl.x + 5 + Math.round(2 * Math.sin(time * 0.8)), fy = bowl.y + 4 + Math.round(Math.sin(time * 1.9) * 0.8);
        px(g, PAL.o, fx - 1, fy, 3, 1);
        px(g, PAL.y, fx + dir, fy);
        px(g, PAL.r, fx - dir * 2, fy - (Math.floor(time * 4) % 2), 1, 2);
        // Signal: red, and green for a while.
        if (signal) {
          const go = time % 14 > 10;
          px(g, go ? "#58d6a0" : "#ff5340", signal.x + 2, signal.y + (go ? 3 : 1));
        }
        // Aircraft lights on the tall towers.
        if (Math.floor(time / 0.9) % 2) for (const b of out.beacons) px(g, "#ff5340", b.x, b.y);
      },
    };
  },
};
