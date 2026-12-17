// Kanazawa's pixel art: a lattice-fronted teahouse, a bookshop, a print on an easel, an alley,
// and a garden lantern under a pine. Colours are from the mood board.
export const palette = {
  1: "#3d342f", // darkest wood
  2: "#5d5146", // wood
  3: "#807060", // weathered wood
  4: "#717c63", // moss
  5: "#01548b", // indigo: the door curtain
  6: "#4a5560", // roof tile, shade
  7: "#74828e", // roof tile
  8: "#89b9f2", // sky
  9: "#2c3f6e", // near mountain at dusk, in the print
  0: "#5b74a6", // far mountain
};

const LATTICE = "..k231313131313131313131312k..";
const UPPER = "..k22b3b3b3b3b3b3b3b3b3b3b2k..";
const RAIL = "..k222222222222222222222222k..";
const EAVE = ".kk676767676767676767676767kk.";
const LINE = "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk";

// A teahouse: two storeys of lattice, a vermilion door with a brass knob under an indigo curtain.
const machiya = [
  ".....kkkkkkkkkkkkkkkkkkkk.....",
  "...kk67676767676767676767kk...",
  EAVE,
  LINE,
  RAIL,
  UPPER,
  UPPER,
  UPPER,
  UPPER,
  RAIL,
  EAVE,
  LINE,
  "..k222222222kkkkkkkkkk22222k..",
  "..k231313131555555555523131k..",
  "..k23131313155hh55hh5523131k..",
  "..k23131313155hh55hh5523131k..",
  "..k2313131315555RR555523131k..",
  "..k231313131krrrrrrrRk23131k..",
  "..k231g13131krrrrrrrRk23131k..",
  "..k23ggg3131krrrrrryRk23g31k..",
  ".gk2gGgGg131krrrrrrrRk231ggk..",
  "gGk23OOO3131krrrrrrrRk2lgGgk..",
  "OOk22ROR2222tttttttttt22555k..",
  LINE,
];
// The curtain lifting in a breeze.
const machiyaB = machiya.map((row, y) => (
  y === 14 ? "..k2313131315hh55hh55523131k.." :
  y === 16 ? "..k231313131555R555R5523131k.." :
  y === 17 ? "..k23131313155rrrrrr5k23131k.." : row));

const SHELF_A = ["ry1ac5rh1oyc5a1r", "ryoac5rhgoyc5arr", "ryoac5rhgoyc5arr"];
const SHELF_B = ["5a1ryc1oha5r1ycg", "5agrychoha5roycg", "5agrychoha5roycg"];
const SHELF_C = ["oh5c1ryag1c5hr1y", "oh5cgryagoc5hrYy", "oh5cgryagoc5hrYy"];
const PEG = ["bbbbbbbb", "bBbBbBbb", "bbbbbbbb", "kkkkkkkk", "aaaAaaaa", "auuAauua", "aaaAaaaa", "auuAauaa", "aaaAaaaa", "kkkkkkkk", "bbbBBbbb", "BBBBBBBB", "22222222"];

// The bookshop: an open front, full shelves, and an open book with ruled lines on a stand.
function bookshop(shelves) {
  const board = "BBBBBBBBBBBBBBBB";
  const right = [...shelves[0], board, ...shelves[1], board, ...shelves[2], board, "2222222222222222"];
  return [
    LINE,
    "k6767676767676767676767676767k",
    LINE,
    ".k22222222222222222222222222k.",
    ...PEG.map((left, i) => `.k${left}2${right[i]}2k.`),
    ".kkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ];
}

// A framed print on an easel: Hakone at dusk, layered blue mountains and a red gondola on its cable.
const easel = [
  ".kkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbk.",
  ".kb8888888kkbk.",
  ".kb88888kk88bk.",
  ".kbnnnkknn0nbk.",
  ".kbnkkrrr000bk.",
  ".kbk00rhr000bk.",
  ".kb000000090bk.",
  ".kb099000999bk.",
  ".kb999909999bk.",
  ".kb995999959bk.",
  ".kbbbbbbbbbbbk.",
  ".kkkkkkkkkkkkk.",
  "..kbk.....kbk..",
  "..kbk.....kbk..",
  "..kbk..k..kbk..",
  ".kbk...k...kbk.",
  ".kbk...k...kbk.",
  ".kbk...k...kbk.",
  "kbk....k....kbk",
  "kkk....k....kkk",
];
// The gondola a little further up the cable.
const easelB = easel.map((row, y) => (
  y === 4 ? ".kbnnnkkrrrnbk." : y === 5 ? ".kbnkknnrhr0bk." : y === 6 ? ".kbk00000000bk." : row));

// An alley between two houses, a small paper lantern at its mouth; its paving runs back to
// Kyoto: a vermilion torii with bamboo behind it.
const WALL = [
  ["2222222", "2222222"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["2222222", "2222222"], ["6767676", "6767676"], ["kkkkkkk", "kkkkkkk"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["3131312", "2131313"], ["3131312", "2131313"], ["2222222", "2222222"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["2222222", "2222222"],
];
const GAP = [
  "k8888888", "rr88l881", "hhlgGl21", "rrgGlg21", "12GlgG21", "1rrrrrr1", "12rGgr21", "12rrrr21", "12rdGr21", "12rGdr21",
  "12rppr21", "12pPPp21", "12pppp21", "1pPPPPp1", "1pppppp1", "1ptppPp1", "pPPPPPPp", "pppptppp", "ptpppppp", "PPPPPPPP",
];
const GAP_SWING = ["8k888888", "1rr8l881", "1hhgGl21", "1rrGlg21"];
function alley(swing) {
  const gap = swing ? [...GAP_SWING, ...GAP.slice(4)] : GAP;
  return [
    "kkkkkkkkkk88888888kkkkkkkkkk",
    "k67676767k88888888k67676767k",
    "kkkkkkkkkkk888888kkkkkkkkkkk",
    ...WALL.map(([left, right], i) => `.k${left}k${gap[i]}k${right}k.`),
    ".kkkkkkkkkppppppppkkkkkkkkk.",
  ];
}

const STONE_LANTERN = [
  ".....k.....", "....k4k....", "..kkkkkkk..", ".k44tttTTk.", "kkkkkkkkkkk", "..ktfffTk..", "..ktfffTk..", ".kkkkkkkkk.", "...kttTk...",
  "....ktk....", "....kTk....", "....ktk....", "...kttTk...", "..k44ttTk..", ".k4444tTTk.", "k44g4tttTTk", "kkkkkkkkkkk",
];
const PINE = [
  ".....BS.", ".....BS.", ".ddd.BS.", "dGgGdBS.", "dGGGGBS.", ".dddBS..", "....BS..", "....BS..", "...BS...",
  "...BS...", "...BS...", "...BS...", "..BBS...", "..BBS...", ".4BBSt..", "44tBStT.", "kkkkkkkk",
];
// A mossy stone lantern under a leaning pine, as in the garden.
const garden = [
  "....dddddd..........",
  "..ddGGgGGGdd........",
  ".dGGgGGGGgGGd.......",
  ".dGGGGGdGGGGGd......",
  "..ddddBSdddddd......",
  "......BS............",
  ...PINE.map((left, i) => `${left}${STONE_LANTERN[i]}.`),
];

export const sprites = {
  machiya, machiyaB,
  bookshop: bookshop([SHELF_A, SHELF_B, SHELF_C]),
  bookshopB: bookshop([SHELF_C, SHELF_A, SHELF_B]),
  easel, easelB,
  alley: alley(false), alleyB: alley(true),
  garden,
  moss: [".44.", "4g44"],
  mossWide: ["..4g..", "44444l"],
  paver: ["pppP"],
};
