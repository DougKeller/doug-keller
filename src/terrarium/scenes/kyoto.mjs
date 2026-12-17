// Kyoto: a bamboo grove, a pond with a vermilion bridge, a notebook on a rock. The window looks
// onto Kanazawa, and the torii gate, where a deer waits, leads to Nara.
import { makeBamboo, drawVines } from "../bamboo.mjs";
import { PAL } from "../palette.mjs";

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
  // Nara's deer, standing in the gate.
  toriiDeer: [
    ".kkkkkkkkkkkkkkk.",
    "kkrrrrrrrrrrrrrkk",
    ".kkrrrrrrrrrrrkk.",
    "...rR.......rR...",
    "..rrrrrrrrrrrrr..",
    "..RRRRRRRRRRRRR..",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR.......rR...",
    "...rR..b.b..rR...",
    "...rR...OOk.rR...",
    "...rR...OO..rR...",
    "...rROOOOO..rR...",
    "...rROhOhO..rR...",
    "...rRO...O..rR...",
    "...rRO...O..rR...",
    "..kkkk.....kkkk..",
  ],
};

// The window looks onto Kanazawa: clear sky, a pole and its wires, dark lattice houses under tiled
// roofs and a red-and-white paper lantern.
function kanazawaWindow(g, L) {
  const { x, y, w, h } = L.win;
  const frame = "#a58c6e";
  px(g, frame, x - 2, y - 2, w + 4, h + 4);
  ["#6c9ddf", "#89b9f2", "#adc8ea"].forEach((sky, i) => px(g, sky, x, y + Math.round((h * i) / 3), w, Math.ceil(h / 3)));
  px(g, PAL.h, x + Math.round(w * 0.12), y + Math.round(h * 0.2), 9, 1);
  px(g, PAL.h, x + Math.round(w * 0.12) + 2, y + Math.round(h * 0.2) - 1, 5, 1);
  // The pole, with two cross-arms, and wires sagging to each side of the window.
  const poleX = x + Math.round(w * 0.7), poleTop = y + Math.round(h * 0.14);
  for (const [arm, sag] of [[0, 5], [4, 4]]) {
    for (let i = 0; i < w; i++) {
      const t = (x + i - poleX) / w;
      px(g, "#4a5560", x + i, poleTop + arm + 1 + Math.round(sag * 6 * Math.abs(t) * (1 - Math.abs(t))));
    }
    px(g, "#5d5146", poleX - 4, poleTop + arm, 9, 1);
  }
  px(g, "#807060", poleX, poleTop - 2, 1, y + h - poleTop + 2);
  // Two houses: tiled roof, an upper floor of lattice, a lower floor with a door.
  const houseH = Math.round(h * 0.42);
  let hx = x;
  for (const hw of [Math.round(w * 0.46), w - Math.round(w * 0.46) - 5]) {
    const top = y + h - houseH;
    px(g, "#4a5560", hx, top, hw, 3);
    px(g, "#74828e", hx, top, hw, 1);
    px(g, "#5d5146", hx + 1, top + 3, hw - 2, houseH - 3);
    for (let lx = hx + 2; lx < hx + hw - 2; lx += 2) px(g, "#3d342f", lx, top + 4, 1, houseH - 5);
    px(g, "#4a5560", hx, top + Math.round(houseH * 0.5), hw, 2);
    hx += hw + 5;
  }
  // The lantern in the gap between them.
  const lx = x + Math.round(w * 0.46) + 1, ly = y + h - Math.round(houseH * 0.75);
  px(g, PAL.h, lx, ly, 3, 7);
  px(g, PAL.r, lx, ly, 3, 1);
  px(g, PAL.r, lx, ly + 6, 3, 1);
  px(g, PAL.k, lx + 1, ly + 2, 1, 3);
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
  slots: [{ id: "about", w: 38 }, { id: "signin", w: 26 }, { id: "lamp", w: 11, optional: true }, { id: "pond", pond: true }, { id: "writing", w: 24 }, { id: "go2", w: 17 }],
  fx: { leaves: "about" },
  make(L, A, t) {
    const bamboo = makeBamboo(44, L.tallH, t.rng(5));
    return {
      back(g) {
        kanazawaWindow(g, L);
        farGrove(g, L, t.rng(3));
        drawVines(g, L, t.rng(23));
      },
      bright: [L.win],
      statics: L.at.lamp === undefined ? [] : [t.stand(A.lantern, L.at.lamp)],
      things: (S) => ({
        about: { img: bamboo, x: L.at.about - 2, y: L.gy - L.tallH + 2, sway: S.hover === "about" ? 2.6 : 1.3, tint: "moon" },
        signin: t.stand(A.house, L.at.signin),
        writing: t.stand(S.hover === "writing" && Math.floor(S.time / 0.3) % 2 ? A.rockBookFlip : A.rockBook, L.at.writing),
        go1: { x: L.win.x, y: L.win.y, w: L.win.w, h: L.win.h, to: "kanazawa" },
        go2: { ...t.stand(A.toriiDeer, L.at.go2), to: "nara" },
      }),
    };
  },
};
