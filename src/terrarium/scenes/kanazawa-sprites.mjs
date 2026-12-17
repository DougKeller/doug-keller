// Kanazawa's pixel art: a lattice-fronted teahouse, a bookshop, a print on an easel, an alley,
// a garden lantern under a pine, and a paper lantern on a post. Colours are from the mood board.
export const palette = {
  1: "#3d342f", // darkest wood
  2: "#5d5146", // wood
  3: "#807060", // weathered wood
  4: "#717c63", // moss
  5: "#01548b", // indigo: the door curtain
  6: "#4a5560", // roof tile, shade
  7: "#74828e", // roof tile
  8: "#89b9f2", // sky
  9: "#141a3c", // night, in the print
};

const LATTICE = "..k231313131313131313131312k..";
const UPPER = "..k22b3b3b3b3b3b3b3b3b3b3b2k..";
const RAIL = "..k222222222222222222222222k..";
const EAVE = ".kk676767676767676767676767kk.";
const LINE = "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk";

// A teahouse: two storeys of lattice, a sliding door behind an indigo curtain, pots by the step.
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
  "..k231313131555511555523131k..",
  "..k231313131131311313123131k..",
  "..k231g13131131311313123131k..",
  "..k23ggg3131131311313123g31k..",
  ".gk2gGgGg1311313113131231ggk..",
  "gGk23OOO313113131131312lgGgk..",
  "OOk22ROR2222tttttttttt22555k..",
  LINE,
];
// The curtain lifting in a breeze.
const machiyaB = machiya.map((row, y) => (
  y === 14 ? "..k2313131315hh55hh55523131k.." :
  y === 16 ? "..k231313131555155515523131k.." :
  y === 17 ? "..k231313131551311315123131k.." : row));

const SHELF_A = ["ry1ac5rh1oyc5a1r", "ryoac5rhgoyc5arr", "ryoac5rhgoyc5arr"];
const SHELF_B = ["5a1ryc1oha5r1ycg", "5agrychoha5roycg", "5agrychoha5roycg"];
const SHELF_C = ["oh5c1ryag1c5hr1y", "oh5cgryagoc5hrYy", "oh5cgryagoc5hrYy"];
const PEG = ["bbbbbbbb", "bkkkkkkb", "bkaaaakb", "bka11akb", "bka1hakb", "bkaaaakb", "bkkkkkkb", "bBbBbBbb", "bbbbbbbb", "bBbBbBbb", "bbbbbbbb", "BBBBBBBB", "22222222"];

// The bookshop: an open front, full shelves, and a print on the pegboard wall.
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

// A framed print on an easel: a city after dark.
const easel = [
  ".kkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbk.",
  ".kb999999999bk.",
  ".kb9h9999aa9bk.",
  ".kb999999aa9bk.",
  ".kb999599999bk.",
  ".kb955599559bk.",
  ".kb95y5955y9bk.",
  ".kb5555y5555bk.",
  ".kb5y55555y5bk.",
  ".kb555r55y55bk.",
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
const easelB = easel.map((row, y) => (
  y === 7 ? ".kb9555955y9bk." : y === 8 ? ".kb5y555y555bk." : y === 9 ? ".kb5555r5555bk." : y === 10 ? ".kb5y5555y55bk." : row));

// An alley between two houses, its paving running back to a far house and a hill.
const WALL = [
  ["2222222", "2222222"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["2222222", "2222222"], ["6767676", "6767676"], ["kkkkkkk", "kkkkkkk"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["3131312", "2131313"], ["3131312", "2131313"], ["2222222", "2222222"], ["3131312", "2131313"], ["3131312", "2131313"],
  ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["3131312", "2131313"], ["2222222", "2222222"],
];
const GAP = [
  "k8888888", "rr888881", "hh888821", "rr888821", "12848821", "12444421", "12444421", "12676721", "12322321", "12312321",
  "12pppp21", "12pPPp21", "12pppp21", "1pPPPPp1", "1pppppp1", "1ptppPp1", "pPPPPPPp", "pppptppp", "ptpppppp", "PPPPPPPP",
];
const GAP_SWING = ["8k888888", "1rr88881", "1hh88821", "1rr88821"];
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

// The tall paper lantern, red ribs and brush marks, on a post.
const paperLantern = [
  "..kkkkk..",
  ".krrrrrk.",
  "krrrrrrrk",
  "kraaaaark",
  "kraa1aark",
  "kra1aaark",
  "kraa11ark",
  "kraa1aark",
  "kraaa1ark",
  "kraaaaark",
  ".kraaark.",
  ".kraaark.",
  ".krrrrrk.",
  "..kkkkk..",
  "...k3k...",
  "...k3k...",
  "...k2k...",
  "...k3k...",
  "...k3k...",
  "...k2k...",
  "...k3k...",
  "..kk2kk..",
  ".kkkkkkk.",
];

export const sprites = {
  machiya, machiyaB,
  bookshop: bookshop([SHELF_A, SHELF_B, SHELF_C]),
  bookshopB: bookshop([SHELF_C, SHELF_A, SHELF_B]),
  easel, easelB,
  alley: alley(false), alleyB: alley(true),
  garden, paperLantern,
  moss: [".44.", "4g44"],
  mossWide: ["..4g..", "44444l"],
  paver: ["pppP"],
};
