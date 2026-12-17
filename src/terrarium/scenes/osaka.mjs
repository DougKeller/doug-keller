// Osaka after dark: a tower of billboards, an izakaya's wall of paper menus, a shop with a
// vermilion door, and the mouth of a covered arcade (the way to Tokyo). The print lit on the
// museum wall is the way to Nara. People drift past.
import { C, makeArcade, makeTower, paintPrint, palette, sprites } from "./osaka-sprites.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };
// Scenery is kept dimmer than the things a visitor can press.
const SIGNS = ["#6a5632", "#5c302d", "#31525a", "#696156", "#6a5632"];
const WALLS = ["#3a2628", "#45302d", "#33252b", "#2e2a3a", "#4a3330"];

function sky(g, L, rand, floor) {
  const { x0, x1, y0 } = L.inner, w = x1 - x0, H = floor - y0;
  const bands = [["#141833", 0.3], ["#1b2145", 0.2], ["#252c56", 0.16], ["#333a63", 0.12], ["#4a476a", 0.1], ["#6d5560", 0.07], ["#94694f", 1]];
  let y = y0;
  bands.forEach(([colour, part], i) => {
    const h = i === bands.length - 1 ? L.gy - y : Math.round(H * part);
    px(g, colour, x0, y, w, h);
    if (i) for (let x = x0 + (i % 2); x < x1; x += 2) px(g, colour, x, y - 1);
    y += h;
  });
  for (let n = 0; n < w / 8; n++) px(g, "#8f96b8", x0 + Math.floor(rand() * w), y0 + Math.floor(rand() * H * 0.3));
}

// The far skyline: office towers with lit floors. On a tall phone they climb most of the sky.
function towers(g, L, rand) {
  const { x0, x1, y0 } = L.inner, H = L.gy - y0;
  for (let x = x0 - 3; x < x1;) {
    const w = 9 + Math.floor(rand() * 9), h = Math.round(48 + (Math.max(62, H * 0.86) - 48) * rand() ** 1.6);
    const top = L.gy - h;
    px(g, h > H * 0.55 ? "#1c2040" : "#262846", x, top, w, h);
    px(g, "#30345a", x, top, 1, h);
    if (rand() < 0.5) px(g, "#1c2040", x + 2, top - 3, w - 5, 3);
    if (h > H * 0.5) { px(g, "#1c2040", x + (w >> 1), top - 6, 1, 6); px(g, "#b5342a", x + (w >> 1), top - 7); }
    for (let wy = top + 2; wy < L.gy - 30; wy += 3) {
      const floorLit = rand() < 0.22;
      for (let wx = x + 2; wx < x + w - 1; wx += 2) {
        if (floorLit || rand() < 0.2) px(g, rand() < 0.8 ? "#a8853c" : "#d9c9a0", wx, wy);
        else if (rand() < 0.3) px(g, "#3a3f63", wx, wy);
      }
    }
    x += w + 1 + Math.floor(rand() * 4);
  }
}

// Poles and sagging wires across the street.
function wires(g, L, rand) {
  const { x0, x1 } = L.inner, w = x1 - x0, dark = "#0f0e16";
  const poles = [x0 + Math.round(w * 0.31), x0 + Math.round(w * 0.9)];
  const ends = [x0 - 8, ...poles, x1 + 8];
  for (let i = 0; i < ends.length - 1; i++) {
    for (const [dy, sag] of [[0, 7], [3, 5], [8, 9]]) {
      const a = ends[i], b = ends[i + 1];
      for (let x = a; x <= b; x++) { const u = (x - a) / (b - a); px(g, dark, x, L.gy - 56 + dy + Math.round(sag * 4 * u * (1 - u))); }
    }
  }
  for (const x of poles) {
    px(g, dark, x, L.gy - 58, 2, 58);
    px(g, dark, x - 4, L.gy - 56, 10, 1);
    px(g, dark, x - 3, L.gy - 53, 8, 1);
    px(g, "#24222c", x - 3, L.gy - 48, 3, 5);
    if (rand() < 2) px(g, SIGNS[0], x + 2, L.gy - 44, 3, 7), px(g, dark, x + 3, L.gy - 42, 1, 3);
  }
}

// The near wall of the street: dim buildings crowded with small signs, lit windows and shop fronts.
function street(g, L, rand) {
  const { x0, x1 } = L.inner, gy = L.gy;
  for (let x = x0 - 2; x < x1;) {
    const w = 13 + Math.floor(rand() * 11), h = 27 + Math.floor(rand() * 17), top = gy - h;
    const wall = WALLS[Math.floor(rand() * WALLS.length)];
    px(g, wall, x, top, w, h);
    px(g, "#1f171c", x + w - 1, top, 1, h);
    px(g, "#1f171c", x, top, w, 1);
    for (let wy = top + 3; wy < gy - 14; wy += 5) {
      for (let wx = x + 2; wx < x + w - 3; wx += 4) px(g, rand() < 0.3 ? "#74602f" : rand() < 0.5 ? "#4f4144" : "#241c22", wx, wy, 2, 3);
    }
    // A sign hung down the side of the building, with marks on it.
    const signs = 1 + Math.floor(rand() * 2);
    for (let n = 0; n < signs; n++) {
      const sx = x + 1 + Math.floor(rand() * (w - 5)), sh = 8 + Math.floor(rand() * 7), sy = top + 2 + Math.floor(rand() * Math.max(1, h - sh - 15));
      const colour = SIGNS[Math.floor(rand() * SIGNS.length)];
      px(g, "#1f171c", sx - 1, sy - 1, 5, sh + 2);
      px(g, colour, sx, sy, 3, sh);
      for (let my = sy + 1; my < sy + sh - 1; my += 2 + Math.floor(rand() * 2)) px(g, "#1f171c", sx + 1, my);
    }
    if (rand() < 0.45) {
      const colour = SIGNS[Math.floor(rand() * SIGNS.length)];
      px(g, "#1f171c", x + 1, top - 8, w - 3, 8);
      px(g, colour, x + 2, top - 7, w - 5, 5);
      px(g, "#1f171c", x + 4, top - 5, w - 10, 1);
      px(g, SIGNS[1], x + 3, top - 6, 2, 3);
    }
    // The shop at street level: an awning over a lit window.
    px(g, SIGNS[Math.floor(rand() * 3)], x, gy - 13, w - 1, 2);
    px(g, "#1f171c", x, gy - 11, w - 1, 1);
    px(g, "#56422f", x + 1, gy - 10, w - 3, 8);
    px(g, "#665036", x + 1, gy - 10, w - 3, 2);
    for (let wx = x + 4; wx < x + w - 3; wx += 4) px(g, "#3c2c22", wx, gy - 10, 1, 8);
    px(g, "#241c22", x + w - 6, gy - 9, 3, 7);
    x += w;
  }
  px(g, C.ink, x0, gy - 2, x1 - x0, 6);
}

// The ukiyo-e museum, with its print lit by two lamps.
function museum(g, t, L, print) {
  const { x, y, w, h } = print, mx = x - 9, mw = w + 18;
  px(g, "#1f171c", mx - 1, y - 12, mw + 2, L.gy - y + 12);
  px(g, "#4b4046", mx, y - 10, mw, L.gy - y + 10);
  px(g, "#2a2230", mx + 4, y - 14, mw - 8, 2);
  px(g, "#6a5a58", x - 6, y - 6, w + 12, h + 11);
  for (let cx = mx + 1; cx < mx + mw - 1; cx += 6) px(g, "#3a3038", cx, y + h + 6, 2, L.gy - y - h - 6);
  px(g, "#1f171c", x + 8, L.gy - 12, 10, 12);
  px(g, "#85653c", x + 9, L.gy - 11, 8, 9);
  px(g, "#1f171c", x + 13, L.gy - 11, 1, 9);
  paintPrint(t, g, x, y);
  for (const lx of [x + 4, x + w - 5]) { px(g, C.ink, lx - 1, y - 7, 3, 1); px(g, C.hot, lx, y - 6); }
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
// Which of four frames to show at this rate. Safe if the clock is not a number yet.
const frame4 = (S, rate) => (Math.floor(S.time * rate) % 4 + 4) % 4 || 0;

export default {
  id: "osaka",
  night: 1,
  sprites,
  palette,
  surface: ["#b9b2a6", "#8f8a86", "#6b6670"],
  decor: [],
  slots: [{ id: "about", w: 24 }, { id: "signin", w: 26 }, { id: "writing", w: 25 }, { id: "go2", w: 30 }],
  make(L, A, t) {
    const { inner, gy } = L, top = inner.y0;
    const print = { w: 26, h: 34, y: Math.max(top + 16, gy - 42 - 34) };
    print.x = clamp(Math.round(L.win.x + L.win.w / 2 - 13), L.at.about + 24 + 14, inner.x1 - 26 - 12);
    // Billboard frames: all lit; one board flickering; and a chase, one board at a time.
    const tower = { on: makeTower(t, () => 1), flick: [0, 1, 2, 3].map((n) => makeTower(t, (i) => i !== n)), chase: [0, 1, 2, 3].map((n) => makeTower(t, (i) => i === n)) };
    const arcade = [0, 1, 2, 3].map((n) => makeArcade(t, n));
    const stand = (img, x) => ({ ...t.stand(img, x), tint: "none" });
    // Scenery goes in the gaps, where there is room for it.
    const gap = L.at.writing - L.at.about - 24;
    const lamp = gap >= 16 ? t.stand(A.lamp, L.at.writing - Math.round(gap / 2) - 4) : null;
    const signal = gap >= 16 ? t.stand(A.signal, L.at.go2 - Math.round(gap / 2) - 6) : null;
    const lights = [[L.at.about + 12, 15], [L.at.writing + 12, 15], [L.at.signin + 9, 18], [L.at.go2 + 15, 20]].map(([x, r]) => ({ x, y: gy - 3, r, colour: [90, 62, 24] }));
    if (lamp) lights.push({ x: lamp.x + 4, y: gy - 6, r: 22, colour: [70, 50, 26] });
    // Two passers-by, no more. They walk behind the things on the street, never in front of them.
    const walkers = [A.walkerA, A.walkerB].map((img, i) => ({
      img, x: inner.x0 + 12 + (inner.x1 - inner.x0 - 24) * [0.28, 0.66][i], v: [6, -5][i], step: i * 0.4,
    }));
    const open = new Path2D();
    open.rect(inner.x0, top, inner.x1 - inner.x0, gy + 8 - top);
    for (const [id, w] of [["about", 24], ["writing", 25], ["signin", 26], ["go2", 30]]) open.rect(L.at[id], gy - 30, w, 40);
    return {
      back(g) {
        sky(g, L, t.rng(3), gy - 34);
        towers(g, L, t.rng(12));
        wires(g, L, t.rng(5));
        street(g, L, t.rng(8));
        museum(g, t, L, print);
      },
      // The whole street keeps the colours it was painted in; only the paving takes the dark.
      bright: [{ x: inner.x0, y: top, w: inner.x1 - inner.x0, h: gy - 2 - top }],
      lights,
      statics: [lamp, signal].filter(Boolean),
      things(S) {
        const beat = Math.floor(S.time * 2);
        const about = S.hover === "about" ? tower.chase[frame4(S, 6)] : beat % 7 === 0 ? tower.flick[frame4(S, 2 / 7)] : tower.on;
        return {
          about: stand(about, L.at.about),
          writing: stand(S.hover === "writing" && Math.floor(S.time / 0.25) % 2 ? A.menuFlip : A.menu, L.at.writing),
          signin: stand(S.hover === "signin" ? A.shopOpen : A.shop, L.at.signin),
          go1: { ...print, to: "nara" },
          go2: { ...stand(arcade[S.hover === "go2" ? 3 - frame4(S, 8) : frame4(S, 1.2)], L.at.go2), to: "tokyo" },
        };
      },
      update(S, dt) {
        for (const w of walkers) {
          w.x += w.v * dt;
          w.step += Math.abs(w.v) * dt * 0.45;
          if (w.x < inner.x0 + 3 || w.x > inner.x1 - 9) { w.v = -w.v; w.x = clamp(w.x, inner.x0 + 3, inner.x1 - 9); }
        }
      },
      draw(g, S) {
        g.save();
        g.clip(open, "evenodd");
        for (const w of walkers) {
          const x = Math.round(w.x), feet = L.ground(x + 2) + 1, apart = Math.floor(w.step) % 2;
          g.drawImage(w.img, x, feet - 11 - (apart ? 0 : 1));
          px(g, C.ink, x + (apart ? 1 : 2), feet - 3, 1, 4);
          px(g, C.ink, x + (apart ? 3 : 2), feet - 3, 1, apart ? 4 : 3);
        }
        g.restore();
      },
      // The traffic light changes, and the mast on the tower blinks. Both are above head height.
      lit(g, S, P) {
        if (Math.floor(S.time * 1.5) % 2) px(g, C.red, P.about.x + 18, P.about.y - 1);
        if (!signal) return;
        const phase = S.time % 14, i = phase < 6 ? 2 : phase < 12 ? 0 : 1;
        px(g, [C.cyan, C.yellow, C.red][i], signal.x + 1 + i * 3, signal.y + 1, 2, 2);
      },
    };
  },
};
