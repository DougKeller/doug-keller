// Kyoto: a bamboo grove, a pond with a vermilion bridge, a notebook on a rock. The window looks
// onto Tokyo at night, and the torii gate leads to Nara.
import { makeBamboo, drawVines } from "../bamboo.mjs";
import { PAL, ROOM } from "../palette.mjs";

const px = (g, colour, x, y, w = 1, h = 1) => { g.fillStyle = colour; g.fillRect(x, y, w, h); };

const sprites = {
  // A small house: the door is the way in to the household's apps.
  house: [
    "............kk............",
    "..........kkuukk..........",
    "........kkuuTTuukk........",
    "......kkuuTTTTTTuukk......",
    "....kkuuTTTTuuTTTTuukk....",
    "..kkuuTTTTuuTTTTuuTTuukk..",
    "kkuuTTTTuuTTTTTTTTuuTTuukk",
    "kkkkkkkkkkkkkkkkkkkkkkkkkk",
    "..kBaaaaaaaaaaaaaaaaaaBk..",
    "..kBaaaaaaaaaaaaaaaaaaBk..",
    "..kBakkkkkkkaaakkkkkkaBk..",
    "..kBakffkffkaaakrrrrkaBk..",
    "..kBakffkffkaaakrrrrkaBk..",
    "..kBakkkkkkkaaakrrrrkaBk..",
    "..kBakffkffkaaakrryrkaBk..",
    "..kBakffkffkaaakrrrrkaBk..",
    "..kBakkkkkkkaaakrrrrkaBk..",
    "..kBAAAAAAAAAAAkrrrrkABk..",
    ".kkkkkkkkkkkkkkkkkkkkkkkk.",
  ],
  // Stone lantern. "f" is the fire box: lit at night, cold by day.
  lantern: [
    ".....k.....",
    "....kTk....",
    "..kkkkkkk..",
    ".ktttttTTk.",
    "kkkkkkkkkkk",
    "..ktfffTk..",
    "..ktfffTk..",
    "..ktfffTk..",
    ".kkkkkkkkk.",
    "...kttTk...",
    "....ktk....",
    "....kTk....",
    "....ktk....",
    "....kTk....",
    "...kttTk...",
    "..kttttTk..",
    ".kkkkkkkkk.",
  ],
  rockBook: [
    "....................rr..",
    "....kkkkkkk.kkkkkkkrr...",
    "...kaaaaaaakaaaaaaark...",
    "...kaAAAAaakaAAAAarak...",
    "...kaaaaaaakaaaaarAak...",
    "...kaAAAaaakaAAAnaaak...",
    "...kAaaaaaakaaaaaaaAk...",
    "....kkkkkkkkkkkkkkkk....",
    "...kkttttttttttttttkk...",
    "..kttttthhttttttttTTTk..",
    ".ktttttttttttttttTTTTTk.",
    "kttttttttttttttTTTTTTuuk",
    "kttttttttttTTTTTTTTuuuuk",
    "kTTTTTTTTTTTTTTTuuuuuuuk",
    ".kkkkkkkkkkkkkkkkkkkkkk.",
  ],
  rockBookFlip: [
    "....................rr..",
    "....kkkkkkk.kkkkkkkrr...",
    "...kaaaaaaakaaAkaaark...",
    "...kaAAAAaakaaAkAarak...",
    "...kaaaaaaakaAkaarAak...",
    "...kaAAAaaakaAknaaaak...",
    "...kAaaaaaakAkaaaaaAk...",
    "....kkkkkkkkkkkkkkkk....",
    "...kkttttttttttttttkk...",
    "..kttttthhttttttttTTTk..",
    ".ktttttttttttttttTTTTTk.",
    "kttttttttttttttTTTTTTuuk",
    "kttttttttttTTTTTTTTuuuuk",
    "kTTTTTTTTTTTTTTTuuuuuuuk",
    ".kkkkkkkkkkkkkkkkkkkkkk.",
  ],
  torii: [
    ".kkkkkkkkkkkkkkk.",
    "kkrrrrrrrrrrrrrkk",
    ".kkrrrrrrrrrrrkk.",
    "...rR.......rR...",
    "..rrrrrrrrrrrrr..",
    "..RRRRRRRRRRRRR..",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "..kkkk.....kkkk..",
  ],
};

// The window: Tokyo after dark, with a moon. It keeps these colours whatever the hour in the tank.
function tokyoWindow(g, L, rng) {
  const { x, y, w, h } = L.win;
  const rand = rng(7);
  const frame = "#a58c6e";
  px(g, frame, x - 2, y - 2, w + 4, h + 4);
  px(g, ROOM.skyNight, x, y, w, h);
  for (let i = 0; i < 14; i++) px(g, PAL.h, x + Math.floor(rand() * w), y + Math.floor(rand() * h * 0.5));
  const mx = x + Math.round(w * 0.72), my = y + Math.round(h * 0.24);
  for (let dy = -3; dy <= 3; dy++) {
    const half = Math.round(Math.sqrt(12.5 - dy * dy));
    px(g, ROOM.moon, mx - half, my + dy, half * 2 + 1, 1);
  }
  let bx = x;
  while (bx < x + w) {
    const bw = 4 + Math.floor(rand() * 6), bh = Math.round(h * (0.2 + rand() * 0.4));
    px(g, "#0f1030", bx, y + h - bh, Math.min(bw, x + w - bx), bh);
    for (let wy = y + h - bh + 2; wy < y + h - 1; wy += 3) {
      for (let wx = bx + 1; wx < Math.min(bx + bw - 1, x + w); wx += 2) {
        if (rand() < 0.45) px(g, rand() < 0.3 ? ROOM.neon : PAL.y, wx, wy);
      }
    }
    bx += bw + 1;
  }
  px(g, frame, x + Math.floor(w / 2), y, 1, h);
  px(g, frame, x, y + Math.floor(h * 0.45), w, 1);
  px(g, PAL.b, x - 3, y + h + 2, w + 6, 2);
}

// A pale grove at the back of the tank, for depth. Only the front grove can be clicked.
function farGrove(g, L, rand) {
  const { inner } = L;
  for (let x = inner.x0 + 3; x < inner.x1 - 3; x += 5 + Math.floor(rand() * 9)) {
    // Stalks in front of the window stay below its sill, so the view out is clear.
    const behindWindow = x > L.win.x - 5 && x < L.win.x + L.win.w + 4;
    const tall = behindWindow ? Math.min(L.gy - L.win.y - L.win.h - 6, 30) : Math.round((L.gy - inner.y0) * (0.45 + rand() * 0.55));
    if (tall < 8) continue;
    const colour = rand() < 0.5 ? "#c3cdb0" : "#b3c1a0";
    px(g, colour, x, L.gy - tall, 2, tall);
    for (let y = L.gy - 6; y > L.gy - tall; y -= 8 + Math.floor(rand() * 4)) px(g, "#a3b38f", x, y, 2, 1);
    for (let n = 0; n < 4; n++) {
      const ly = L.gy - tall + Math.floor(rand() * tall * 0.5), dir = rand() < 0.5 ? -1 : 1;
      for (let i = 1; i < 5; i++) px(g, colour, x + dir * i + (dir > 0 ? 1 : 0), ly + Math.floor(i / 2));
    }
  }
}

export default {
  id: "kyoto",
  night: 0,
  sprites,
  slots: [{ id: "about", w: 40 }, { id: "signin", w: 26 }, { id: "lamp", w: 11, optional: true }, { id: "pond", pond: true }, { id: "writing", w: 24 }, { id: "go2", w: 17 }],
  fx: { leaves: "about" },
  make(L, A, t) {
    const bamboo = makeBamboo(44, L.tallH, t.rng(5));
    return {
      back(g) {
        tokyoWindow(g, L, t.rng);
        farGrove(g, L, t.rng(3));
        drawVines(g, L, t.rng(23));
      },
      bright: [L.win],
      statics: L.at.lamp === undefined ? [] : [t.stand(A.lantern, L.at.lamp)],
      things: (S) => ({
        about: { img: bamboo, x: L.at.about - 2, y: L.gy - L.tallH + 2, sway: S.hover === "about" ? 2.6 : 1.3, tint: "moon" },
        signin: t.stand(A.house, L.at.signin),
        writing: t.stand(S.hover === "writing" && Math.floor(S.time / 0.3) % 2 ? A.rockBookFlip : A.rockBook, L.at.writing),
        go1: { x: L.win.x, y: L.win.y, w: L.win.w, h: L.win.h, to: "tokyo" },
        go2: { ...t.stand(A.torii, L.at.go2), to: "nara" },
      }),
    };
  },
};
