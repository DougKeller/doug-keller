// Hakone at dusk: a little mountain station under misty ridges. A red train slides in and out
// behind the platform, the ropeway gondola leads to Kanazawa, and the painting on the easel in the
// museum garden leads to Tokyo. The ropeway pylon, with its four lit cross-arms, is Experience.
import { PAL } from "../palette.mjs";
import { sprites } from "./hakone-sprites.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const palette = { 1: "#614c38", 2: "#9b8369", 3: "#5a3d2e", 4: "#b0c8e6", 5: "#728aab", 6: "#cf3a2e", 7: "#96241f", 8: "#1b1f4a", 9: "#e0607f", 0: "#3a4178", m: "#9a7468" };
const LAMP = "#e8c98a"; // a lamp or window before it is lit
const SKY = ["#7f96bd", "#93abd0", "#b0c8e6", "#c9d6e8", "#e6d3c4", "#eec3a6"];
// Four ridges, far to near: how high each stands (as a part of the tank's height), colour, wavelength, relief.
const RIDGES = [[0.62, "#a7bbd8", 0.021, 7], [0.48, "#8fa5c6", 0.034, 6], [0.36, "#7b90b0", 0.05, 5], [0.2, "#8a7d76", 0.08, 3]];
const CAR = 34, TRAIN = CAR * 2 + 1;

// Dusk sky in bands from slate blue down to a warm horizon, each band dithered into the next.
function sky(g, L, rand, horizon) {
  const { inner } = L;
  const band = Math.max(3, Math.ceil((horizon - inner.y0) / SKY.length));
  SKY.forEach((colour, i) => {
    const y = inner.y0 + i * band;
    px(g, colour, inner.x0, y, inner.x1 - inner.x0, i === SKY.length - 1 ? L.gy - y : band);
    if (i > 0) for (let x = inner.x0 + (i % 2); x < inner.x1; x += 2) px(g, colour, x, y - 1);
  });
  // Thin evening cloud.
  for (let n = 0; n < Math.round((horizon - inner.y0) / 12); n++) {
    const w = 14 + Math.floor(rand() * 26), x = inner.x0 + Math.floor(rand() * (inner.x1 - inner.x0 - w));
    const y = inner.y0 + 6 + Math.floor(rand() * Math.max(1, horizon - inner.y0 - 16));
    px(g, "#dfe3ee", x, y, w, 1);
    px(g, "#dfe3ee", x + 4, y - 1, Math.round(w * 0.5), 1);
  }
}

// Layered mountains with mist lying in the valleys between them.
function mountains(g, L, rand) {
  const { inner, gy } = L;
  const tallH = L.tallH * (L.portrait ? 1.2 : 1);
  RIDGES.forEach(([part, colour, wave, relief], i) => {
    for (let x = inner.x0; x < inner.x1; x++) {
      const top = gy - Math.round(tallH * part + relief * (Math.sin(x * wave + i * 1.7) + 0.5 * Math.sin(x * wave * 2.7 + i)));
      px(g, colour, x, top, 1, gy - top + 3);
      // Bare winter woods on the nearest slope.
      if (i === 3 && rand() < 0.5) px(g, rand() < 0.5 ? "#7c6f68" : "#978a80", x, top + 1 + Math.floor(rand() * tallH * part), 1, 2);
    }
    const next = RIDGES[i + 1];
    if (!next) return;
    const y = gy - Math.round(tallH * next[0]) - next[3] - 6;
    g.globalAlpha = 0.45;
    px(g, "#e4eaf4", inner.x0, y, inner.x1 - inner.x0, 3);
    g.globalAlpha = 0.25;
    px(g, "#e4eaf4", inner.x0, y - 2, inner.x1 - inner.x0, 7);
    g.globalAlpha = 1;
  });
}

// The line behind the platform: ballast and a rail, catenary poles and the overhead wire.
function railway(g, L, poles) {
  const { inner, gy } = L;
  px(g, "#7d7068", inner.x0, gy - 2, inner.x1 - inner.x0, 6);
  px(g, "#4f4843", inner.x0, gy - 3, inner.x1 - inner.x0, 1);
  for (let x = inner.x0 + 1; x < inner.x1; x += 4) px(g, "#5f5650", x, gy - 2, 2, 1);
  px(g, "#5d5964", inner.x0, gy - 23, inner.x1 - inner.x0, 1);
  for (const x of poles) {
    px(g, "#6a6570", x, gy - 29, 2, 27);
    px(g, "#6a6570", x - 3, gy - 26, 8, 1);
    px(g, "#5d5964", x - 3, gy - 25, 1, 2);
    px(g, "#5d5964", x + 4, gy - 25, 1, 2);
  }
}

// The ropeway pylon: a tapering lattice tower in four sections, each topped by a cross-arm with a
// lamp. Returns the picture and where its lamps are. `pad` narrows the arms (for the small icon).
function makePylon(t, h, tiers = 4, pad = 0) {
  const img = t.canvas(26, h), g = img.getContext("2d");
  const leg = (y) => 4 * (y / (h - 1));
  for (let y = 1; y < h; y++) {
    const lx = Math.round(10 - leg(y)), rx = Math.round(15 + leg(y));
    px(g, PAL.k, lx, y);
    px(g, palette[4], lx + 1, y);
    px(g, palette[5], rx - 1, y);
    px(g, PAL.k, rx, y);
    // Bracing zigzags between the legs.
    const span = rx - lx - 3, step = y % (2 * span || 1);
    if (span > 0) px(g, palette[5], lx + 2 + (step < span ? step : 2 * span - step), y);
  }
  const lamps = [];
  for (let i = 0; i < tiers; i++) {
    const y = 2 + Math.round((i * (h - 6)) / tiers), x0 = (i === 0 ? 0 : i + 1) + pad, w = 26 - 2 * x0;
    px(g, PAL.k, x0, y, w, 3);
    px(g, palette[4], x0 + 1, y + 1, w - 2, 1);
    for (const x of [x0, x0 + w - 1]) px(g, PAL.k, x, y + 3, 1, 2);
    px(g, PAL.k, 11, y - 1, 4, 5);
    px(g, LAMP, 12, y, 2, 3);
    lamps.push({ x: 12, y });
  }
  px(g, PAL.R, 12, 0, 2, 1);
  px(g, PAL.k, 5, h - 3, 16, 3);
  px(g, PAL.t, 6, h - 2, 14, 1);
  return { img, lamps };
}

export default {
  id: "hakone",
  night: 0.67,
  sprites,
  palette,
  fire: LAMP,
  surface: ["#b3a48e", "#9b8369", "#614c38"],
  decor: ["tuft"],
  slots: [
    { id: "about", w: 26 }, { id: "signin", w: 30 }, { id: "bench", w: 13, optional: true }, { id: "writing", w: 17 },
    { id: "fountain", w: 28, optional: true }, { id: "parasol", w: 13, optional: true }, { id: "go2", w: 19 },
  ],
  make(L, A, t) {
    const { inner, gy } = L;
    const pylon = makePylon(t, clamp(Math.round(L.tallH * 0.82), 50, 100));
    const at = t.stand(pylon.img, L.at.about);
    // For the panel header: the top two tiers of a shorter pylon, so it reads as a tower.
    const icon = t.canvas(24, 16);
    icon.getContext("2d").drawImage(makePylon(t, 22, 2, 1).img, -1, 0);
    // The ropeway cable runs over the pylon's top arm and climbs to the right.
    const cx = at.x + 25, cy = at.y + 7;
    const slope = Math.min(L.portrait ? 0.45 : 0.1, (cy - inner.y0 - 8) / (inner.x1 - cx));
    const cable = (x) => Math.round(cy - (x - cx) * slope);
    const poles = [L.at.signin + 33, L.at.go2 - 4];

    // Lit pixels of a sprite, as a picture to lay over it after dark.
    const glow = (name) => {
      const c = t.canvas(A[name].width, A[name].height), g = c.getContext("2d");
      for (const f of t.fires(name)) px(g, PAL.y, f.x, f.y);
      return c;
    };
    const lit = { station: glow("station"), stationOpen: glow("stationOpen"), gondola: glow("gondola"), car: glow("car") };
    const still = ["fountain", "bench", "parasol"].filter((id) => L.at[id] !== undefined).map((id) => t.stand(A[id], L.at[id]));
    const jet = L.at.fountain === undefined ? null : { x: L.at.fountain + 13, y: t.stand(A.fountain, L.at.fountain).y };
    const mid = L.at.fountain ?? L.at.writing + 8; // where the train stops

    // The gondola rides the cable back and forth, and waits while it is pointed at.
    const ride = { lo: cx + 8, hi: inner.x1 - 20, x: cx + 8 + (inner.x1 - 28 - cx) * 0.4, dir: 1 };
    // The train: away, then in, a stop at the platform, and out the other side.
    const rail = { phase: "away", t: 4, dir: -1, stop: clamp(mid + 14 - (TRAIN >> 1), inner.x0 + 2, inner.x1 - TRAIN - 2) };
    const ends = () => (rail.dir > 0 ? [inner.x0 - TRAIN - 2, inner.x1 + 2] : [inner.x1 + 2, inner.x0 - TRAIN - 2]);

    const things = (S) => {
      const gx = Math.round(ride.x), gy0 = cable(gx);
      return {
        about: { img: pylon.img, x: at.x, y: at.y, tint: "moon", icon },
        signin: { ...t.stand(S.hover === "signin" ? A.stationOpen : A.station, L.at.signin), tint: "lamp" },
        writing: { ...t.stand(S.hover === "writing" && Math.floor(S.time / 0.3) % 2 ? A.boardFlip : A.board, L.at.writing), tint: "lamp" },
        go1: { img: A.gondola, x: gx - 7, y: gy0, to: "kanazawa", tint: "moon", hit: { x: gx - 15, y: gy0 - 5, w: 30, h: 30 } },
        go2: { ...t.stand(A.easel, L.at.go2), to: "tokyo", tint: "moon" },
      };
    };

    return {
      back(g) {
        sky(g, L, t.rng(31), gy - Math.round(L.tallH * (L.portrait ? 0.68 : 0.5)));
        mountains(g, L, t.rng(13));
        // The return cable, paler, then the near one.
        for (let x = inner.x0; x < inner.x1; x++) {
          px(g, "#8793ad", x, cable(x + 25));
          px(g, "#4b4650", x, cable(x));
        }
        railway(g, L, poles);
      },
      lights: [
        { x: L.at.signin + 20, y: gy - 10, r: 12, colour: [70, 46, 18] },
        { x: at.x + 13, y: gy - 6, r: 9, colour: [34, 26, 14] },
      ],
      things,
      update(S, dt) {
        if (S.hover !== "go1" && S.hinting !== "go1") {
          ride.x += ride.dir * 2.5 * dt;
          if (ride.x > ride.hi) ride.dir = -1;
          if (ride.x < ride.lo) ride.dir = 1;
        }
        rail.t -= dt;
        if (rail.t > 0) return;
        if (rail.phase === "away") { rail.phase = "in"; rail.t = 5; rail.dir = -rail.dir; }
        else if (rail.phase === "in") { rail.phase = "stop"; rail.t = 7; }
        else if (rail.phase === "stop") { rail.phase = "out"; rail.t = 5; }
        else { rail.phase = "away"; rail.t = 16 + Math.random() * 18; }
      },
      draw(g, S, T) {
        if (rail.phase !== "away") {
          const [from, to] = ends();
          const u = clamp(1 - rail.t / 5, 0, 1);
          const x = Math.round(rail.phase === "in" ? from + (rail.stop - from) * (1 - (1 - u) ** 2) : rail.phase === "out" ? rail.stop + (to - rail.stop) * u * u : rail.stop);
          const img = t.tinted(A.car, T.ambient), y = gy - 17;
          for (const cx0 of [x, x + CAR + 1]) {
            g.drawImage(img, cx0, y);
            if (S.night >= 0.5) g.drawImage(lit.car, cx0, y);
          }
          px(g, PAL.k, x + CAR, y + 4, 1, 7);
          // Pantograph up to the wire, and a headlamp on the leading end.
          px(g, PAL.k, x + 15, y - 5, 5, 1);
          px(g, PAL.k, x + 16, y - 4, 1, 2);
          px(g, PAL.k, x + 18, y - 4, 1, 2);
          px(g, PAL.k, x + 15, y - 2, 5, 2);
          if (rail.phase !== "stop") px(g, PAL.h, rail.dir > 0 ? x + TRAIN - 1 : x, y + 9, 1, 2);
          // The train runs behind the platform, so what stands on it is drawn again in front.
          const P = things(S);
          for (const id of ["about", "signin", "writing", "go2"]) g.drawImage(t.tinted(P[id].img, T[P[id].tint]), P[id].x, P[id].y);
        }
        for (const s of still) g.drawImage(t.tinted(s.img, T.ambient), s.x, s.y);
        // The fountain: a low, slow jet and a drop falling back either side. Quiet, as it is only scenery.
        if (!jet) return;
        px(g, "#8fa0c2", jet.x, jet.y - 5, 2, 5);
        const p = (S.time * 0.3) % 1, reach = 2 + Math.round(p * 5), fall = Math.round(p * p * 6) - 5;
        px(g, "#8fa0c2", jet.x - reach, jet.y + fall);
        px(g, "#8fa0c2", jet.x + 1 + reach, jet.y + fall);
      },
      lit(g, S, P) {
        g.drawImage(S.hover === "signin" ? lit.stationOpen : lit.station, P.signin.x, P.signin.y);
        g.drawImage(lit.gondola, P.go1.x, P.go1.y);
        // Its paper lantern glows; pointed at, the lantern flickers.
        const flick = S.hover === "go1" && Math.floor(S.time / 0.3) % 2;
        px(g, flick ? "#e0563a" : PAL.r, P.go1.x + 6, P.go1.y + 14, 3, 3);
        px(g, flick ? PAL.h : PAL.a, P.go1.x + 6, P.go1.y + 15, 3, 1);
        // The painting keeps its daylight.
        g.drawImage(A.picture, P.go2.x + 3, P.go2.y + 3);
        // The pylon's four lamps; pointed at, they light one after another. Its beacon blinks.
        const turn = S.hover === "about" ? 3 - (Math.floor(S.time * 5) % 4) : -1;
        pylon.lamps.forEach((l, i) => px(g, turn === i ? PAL.h : turn < 0 ? PAL.y : PAL.Y, at.x + l.x, at.y + l.y, 2, 3));
        if (Math.floor(S.time) % 2) px(g, "#ff5a48", at.x + 12, at.y, 2, 1);
        // A thin moon.
        const mx = inner.x0 + Math.round((inner.x1 - inner.x0) * 0.3), my = inner.y0 + 7;
        px(g, "#f3ecc9", mx + 1, my, 2, 1);
        px(g, "#f3ecc9", mx, my + 1, 1, 3);
        px(g, "#f3ecc9", mx + 1, my + 4, 2, 1);
      },
    };
  },
};
