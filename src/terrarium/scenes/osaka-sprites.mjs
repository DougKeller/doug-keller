// Osaka's pixel art. It is always night here, so everything is drawn in its night colours and
// shown as it is (tint "none"): dim walls, glowing signs. The billboard tower and the arcade mouth
// are painted in code, because their lights come in several frames.
export const C = {
  ink: "#1a1717", pink: "#e0607f", wall: "#62403e", wallDark: "#452c2f", brown: "#653c2d", sand: "#d2b9a1", yellow: "#f0b23c",
  red: "#e0392b", cyan: "#57c3d4", hot: "#fff1c4", slate: "#7d90ae", slateDark: "#3b4663", deep: "#2c2230", mid: "#8a6a5c",
};

export const palette = {
  "1": C.sand, "2": C.wall, "3": C.brown, "4": C.slate, "5": C.ink, "6": C.yellow, "7": C.red, "8": C.slateDark,
  "9": C.hot, e: C.cyan, m: C.mid, z: C.deep, o: "#33293a", u: "#2a2e44",
};

const rep = (s, n) => s.repeat(n);

// An izakaya's wall of paper: long menu strips hung from a beam, each with brush marks down it and
// some with a red seal, and the open ledger propped on the counter below, its pages ruled.
const MARK = { a: "1111", b: "1551", c: "1511", d: "1151", s: "1771", z: "zzzz" };
const HUNG = ["abcadbacbdsa", "acbdabcsazzz", "adbacbdabcaz", "abdcabsazzzz"];
const hung = (shift) => Array.from({ length: 12 }, (_, i) => {
  const row = i > 0 && i < 7 ? 1 + ((i - 1 + shift) % 6) : i;
  return `.5z${HUNG.map((strip) => MARK[strip[row]]).join("z")}z5.`;
});
const page = (...rows) => rows.map((r) => `.5zz5${r[0]}5${r[1]}5zz5.`);
const paper = (shift) => [
  `..${rep("5", 21)}..`,
  `.5${rep("3", 21)}5.`,
  `.${rep("5", 23)}.`,
  ...hung(shift),
  `.5zz${rep("5", 8)}z${rep("5", 8)}zz5.`,
  ...page(["9999999", "9999999"], ["9555559", "9555599"], ["9999999", "9999999"], ["9555599", "9555559"], ["9999999", "9999999"], ["9555559", "9559999"]),
  `.5zz${rep("5", 17)}zz5.`,
  `.5${rep("m", 21)}5.`,
  `.5${rep("3", 21)}5.`,
  `.${rep("5", 23)}.`,
];
const menu = paper(0);
// Pointed at: the brush marks shuffle, as if the slips were being rewritten.
const menuFlip = paper(2);

// A storefront under a lit sign: the vermilion door with its brass knob, and beside it a window
// with the shutter half down. Pointed at, the door swings in and the shutter rolls up.
const leaf = ["rrrrrrrrr", "rRRRrRRRr", "rRRRrRRRr", "rRRRrRRRr", "rrrrrrrrr", "rrrrrrryr", "rrrrrrrrr", "rRRRrRRRr", "rRRRrRRRr", "rRRRrRRRr", "rrrrrrrrr", "rrrrrrrrr"];
const ajar = leaf.map((row, i) => `${i > 9 ? "6666" : "9999"}5${i === 5 ? "yrRr" : "rrRr"}`);
const slatA = rep("4", 8), slatB = rep("8", 8), bar = rep("5", 8), glow = rep("9", 8), goods = "96699669", wall = rep("m", 8);
const shopTop = [
  `.${rep("5", 24)}.`,
  `5${rep("6", 24)}5`,
  "56677666666677776666667765",
  "56777767776677776677767775",
  "56677666666677776666667765",
  `5${rep("6", 24)}5`,
  rep("5", 26),
  `.5${rep("m", 22)}5.`,
  `.5m${rep("5", 11)}m${rep("5", 8)}m5.`,
];
const front = (door, win) => door.map((d, i) => `.5m5${d}5m${win[i]}m5.`);
const shopEnd = [`.${rep("5", 24)}.`];
const shop = [...shopTop, ...front(leaf, [slatA, slatB, slatA, slatB, bar, glow, goods, glow, bar, wall, wall, wall]), ...shopEnd];
const shopOpen = [...shopTop, ...front(ajar, [slatA, bar, glow, glow, glow, glow, goods, glow, bar, wall, wall, wall]), ...shopEnd];

// Scenery: a twin-globe street lamp and a traffic light on an arm (its lamps are lit in code).
const lamp = [
  ".66...66.",
  "6996.6996",
  "6996.6996",
  ".66.5.66.",
  ".5..5..5.",
  ".5555555.",
  "....5....",
  ...Array(15).fill("....8...."),
  "...585...",
  "..55555..",
];
const signal = [
  "5555555555",
  "5zz5zz5zz5",
  "5zz5zz5zz5",
  "5555555555",
  ...Array(18).fill("........8."),
  ".......585",
  ".......555",
];

// Passers-by: dim silhouettes against the shop windows. Their legs are drawn in code.
const walkerA = [".555.", ".555.", ".555.", "ooooo", "ooooo", "ooooo", ".ooo.", ".ooo."];
const walkerB = [".555.", "55555", ".555.", "uuuuu", "uuuuu", "uuuuu", ".uuu.", ".uuu."];

export const sprites = { menu, menuFlip, shop, shopOpen, lamp, signal, walkerA, walkerB };

const disc = (p, colour, cx, cy, r) => {
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r + r * 0.8 - dy * dy));
    p(colour, cx - half, cy + dy, half * 2 + 1, 1);
  }
};

// The four billboards, each 18 by 10: flat shapes and marks, nothing to read.
const BOARDS = [
  (p) => {
    p(C.yellow, 0, 0, 18, 10);
    disc(p, C.red, 5, 5, 3);
    p(C.hot, 4, 3, 2, 1);
    [[11, 2, 5], [11, 4, 3], [11, 6, 5], [11, 8, 4]].forEach(([x, y, w]) => p(C.ink, x, y, w, 1));
  },
  (p) => {
    p(C.red, 0, 0, 18, 10);
    for (let x = 0; x < 18; x++) {
      const zig = Math.abs((x % 6) - 3);
      p(C.hot, x, 1 + zig, 1, 2);
      p(C.yellow, x, 6 + zig, 1, 1);
    }
  },
  (p) => {
    p(C.cyan, 0, 0, 18, 10);
    disc(p, C.hot, 9, 10, 7);
    disc(p, C.yellow, 9, 10, 5);
    disc(p, C.red, 9, 10, 2);
    p(C.hot, 1, 1, 3, 1);
    p(C.hot, 14, 2, 3, 1);
  },
  (p) => {
    p(C.hot, 0, 0, 18, 10);
    for (let n = 0; n < 5; n++) {
      p(n % 2 ? C.ink : C.red, 2 + n * 3, 1, 2, 3 + (n * 2) % 3);
      p(n % 2 ? C.red : C.ink, 2 + n * 3, 6 + (n % 2), 2, 2);
    }
  },
];

// A narrow building with four lit billboards up its face. `state(i)` says how board i is lit:
// 1 full, 0 dimmed. Returns a canvas 24 wide and 66 tall.
export function makeTower(t, state) {
  const c = t.canvas(24, 66), g = c.getContext("2d");
  const p = (colour, x, y, w = 1, h = 1) => t.px(g, colour, x, y, w, h);
  p(C.ink, 0, 3, 24, 63);
  p(C.wall, 1, 4, 22, 61);
  p(C.wallDark, 1, 4, 1, 61);
  p(C.wallDark, 22, 4, 1, 61);
  // Roof: a water tank and a mast.
  p(C.ink, 3, 0, 7, 3);
  p(C.slateDark, 4, 1, 5, 2);
  p(C.ink, 18, 0, 1, 3);
  BOARDS.forEach((board, i) => {
    const y = 5 + i * 13;
    p(C.ink, 2, y - 1, 20, 12);
    board((colour, bx, by, w = 1, h = 1) => p(colour, 3 + bx, y + by, w, h));
    if (!state(i)) {
      g.globalAlpha = 0.62;
      p(C.deep, 3, y, 18, 10);
      g.globalAlpha = 1;
    }
    p(C.brown, 2, y + 11, 20, 1);
  });
  // Street level: an awning and a lit doorway.
  p(C.ink, 1, 56, 22, 1);
  for (let x = 1; x < 23; x++) p(x % 4 < 2 ? C.red : C.sand, x, 57, 1, 2);
  p(C.ink, 1, 59, 22, 1);
  p(C.wallDark, 2, 60, 20, 5);
  p(C.ink, 8, 60, 8, 5);
  p(C.hot, 9, 61, 6, 4);
  p(C.yellow, 9, 64, 6, 1);
  p(C.ink, 12, 61, 1, 4);
  p(C.yellow, 4, 61, 2, 2);
  p(C.yellow, 18, 61, 2, 2);
  return c;
}

// The mouth of the covered arcade: an arch, with the glass roof, shop fronts, lamps and crowd
// drawn smaller and smaller toward a vanishing point. `hot` is which pair of lamps burns brightest.
export function makeArcade(t, hot) {
  const W = 30, H = 27, cx = 14.5, vy = 19;
  const c = t.canvas(W, H), g = c.getContext("2d");
  const p = (colour, x, y, w = 1, h = 1) => t.px(g, colour, Math.round(x), Math.round(y), w, h);
  const outer = (x) => Math.round(7 * (1 - Math.sqrt(Math.max(0, 1 - ((x - cx) / 15.5) ** 2))));
  const inner = (x) => 6 + Math.round(6 * (1 - Math.sqrt(Math.max(0, 1 - ((x - cx) / 10.6) ** 2))));
  for (let x = 0; x < W; x++) {
    p(C.ink, x, outer(x), 1, H - outer(x));
    if (x > 0 && x < W - 1) {
      p(x < 3 || x > W - 4 ? C.slateDark : C.slate, x, outer(x) + 1, 1, H - outer(x) - 2);
      p(x > 4 && x < W - 5 ? C.pink : "#a9b8cf", x, outer(x) + 1);
    }
    if (x > 3 && x < W - 4) p(C.ink, x, inner(x) - 1, 1, H - inner(x));
    if (x > 4 && x < W - 5) p(C.deep, x, inner(x), 1, H - inner(x) - 1);
  }
  // From the mouth inward. Each step paints one slice of roof, both walls and the floor.
  for (let s = 1; s > 0.14; s -= 0.02) {
    const bay = Math.floor(1.6 / s) % 2 === 0;
    for (let x = 5; x < W - 5; x++) p(bay ? "#8fc0bd" : "#2c5b63", cx + (x - cx) * s, vy + (inner(x) - vy) * s);
    const wallTop = vy + (inner(5) - vy) * s, floorY = vy + (H - 2 - vy) * s;
    for (const dir of [-1, 1]) p(bay ? C.wallDark : "#c98f3d", cx + dir * 9.5 * s, wallTop, 1, Math.max(1, Math.round(floorY - wallTop)));
    for (let x = 5; x < W - 5; x++) p(Math.abs(x - cx) < 5 ? "#b89a74" : "#8a6a5c", cx + (x - cx) * s, floorY);
  }
  p(C.yellow, 13, 17, 4, 4);
  p(C.hot, 14, 18, 2, 2);
  // The crowd: heads and shoulders against the light.
  [[9, 23], [12, 22], [17, 22], [20, 23], [14, 23]].forEach(([x, y]) => { p(C.ink, x, y); p(C.ink, x, y + 1, 1, H - 2 - y - 1); });
  [0.86, 0.6, 0.4, 0.26].forEach((s, i) => {
    for (const dir of [-1, 1]) p(i === hot ? C.hot : C.yellow, cx + dir * 8 * s, vy + (inner(6) + 1 - vy) * s);
  });
  // Tokyo's emblem on the arch: a bar of pink neon.
  p(C.ink, 7, 0, 16, 5);
  p(C.pink, 8, 1, 14, 3);
  p("#ffd0dc", 10, 2, 10, 1);
  return c;
}

// An ukiyo-e print in flat colours, 26 by 34: a deer under a pagoda. The way to Nara.
export function paintPrint(t, g, ox, oy) {
  const p = (colour, x, y, w = 1, h = 1) => t.px(g, colour, ox + x, oy + y, w, h);
  const ink = "#3b2b24", fawn = "#a3683a";
  p(C.ink, -3, -3, 32, 40);
  p("#b98a3a", -2, -2, 30, 38);
  p("#e6d6b4", 0, 0, 26, 34);
  p("#3f5f8f", 0, 0, 26, 3);
  p(C.slate, 0, 3, 26, 2);
  for (let x = 0; x < 26; x += 2) p(C.slate, x, 5);
  disc(p, "#d2452b", 19, 10, 3);
  p("#7d9a5c", 0, 28, 26, 6);
  p("#7d9a5c", 9, 27, 17, 1);
  p("#5c7a47", 3, 31, 9, 1);
  p("#5c7a47", 16, 32, 8, 1);
  p(ink, 6, 5, 1, 5);
  for (let i = 0; i < 4; i++) {
    const y = 10 + i * 5, half = 2 + i;
    p(ink, 6 - half - 1, y, half * 2 + 3, 1);
    p(ink, 6 - half - 1, y - 1);
    p(ink, 6 + half + 1, y - 1);
    p("#c2452b", 6 - half + 1, y + 1, half * 2 - 1, 4);
    p(ink, 6, y + 2, 1, 2);
  }
  p(fawn, 14, 21, 8, 4);
  p("#c99564", 15, 24, 6, 1);
  p(fawn, 21, 18, 2, 4);
  p(fawn, 22, 16, 3, 2);
  p(ink, 24, 16);
  p(fawn, 21, 15);
  [[22, 12, 1, 3], [24, 13, 1, 2], [21, 12], [23, 13], [25, 12]].forEach(([x, y, w = 1, h = 1]) => p(C.brown, x, y, w, h));
  [14, 16, 19, 21].forEach((x) => p(C.brown, x, 25, 1, 4));
  [[15, 22], [18, 21], [20, 23], [13, 21]].forEach(([x, y]) => p("#f6f1e6", x, y));
  p(C.yellow, 22, 1, 3, 5);
  p(ink, 23, 2, 1, 1);
  p(ink, 23, 4, 1, 1);
}
