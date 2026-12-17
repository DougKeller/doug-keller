// Hakone's pixel art. Letters are PAL keys plus the place's own (see `palette` in hakone.mjs):
// 1 2 3 browns, 4 5 pale and slate blue, 6 7 train red, 8 9 0 Tokyo night, neon pink and towers, m faded cloth. "f" is a lit window or lamp.
const wall = (row) => `..k3${row}3k..`;
const DOOR = /kr(rr|hh|ry)rk/;

// The station building: slate roof, a lit window, a wall clock, and the red door under its lamp.
const station = [
  `...${"k".repeat(24)}...`,
  `..k${"55u".repeat(8)}k..`,
  `.k${"u55".repeat(8)}u5k.`,
  "k".repeat(30),
  wall("aaaaaaaaaaaaaaakffkaaa"),
  wall("aaaaaaaaaakkaaaaakkaaa"),
  wall("akkkkkkkakhhkakkkkkkaa"),
  wall("akffkffkakhkkakrrrrkaa"),
  wall("akffkffkaakkaakrrrrkaa"),
  wall("akffkffkaaaaaakrhhrkaa"),
  wall("akkkkkkkaaaaaakrhhrkaa"),
  wall("akffkffkaaaaaakrrrrkaa"),
  wall("akffkffkaaaaaakrrrrkaa"),
  wall("akkkkkkkaaaaaakrrrrkaa"),
  wall("22222222222222krryrk22"),
  wall("11111111111111krrrrk11"),
  wall("11111111111111krrrrk11"),
  wall("11111111111111krrrrk11"),
  wall("11111111111111krrrrk11"),
  `.${"k".repeat(28)}.`,
];

// The timetable: an open book on a one-legged lectern, its pages ruled with marks, not letters.
const board = [
  "..kkkkkk.kkkkkk..",
  ".kaaaaaakaaaaaak.",
  ".kauuuaakauuauak.",
  ".kaaaaaakaaaaaak.",
  ".kauauuakauuuaak.",
  ".kaaaaaakaaaaaak.",
  ".kauuaaakaruuaak.",
  ".kaaaaaakaaaaaak.",
  "kkkkkkkkkkkkkkkkk",
  "k222222222222222k",
  ".kkkkkkkkkkkkkkk.",
  "......k121k......",
  "......k121k......",
  "......k121k......",
  "......k121k......",
  "....kkk121kkk....",
  "....kkkkkkkkk....",
];
// A page turning: the right-hand page lifts and its lines change.
const boardFlip = board.map((row, y) => ({ 0: "..kkkkkk.kkkkk...", 1: ".kaaaaaakaaaaAk..", 2: ".kauuuaakauuaAk..", 4: ".kauauuakaauuaak.", 6: ".kauuaaakauuraak." })[y] ?? row);

// What the painting shows: a night skyline hung with pink neon. It leads to Tokyo.
const picture = [
  "8888888888h88",
  "8880008888888",
  "8880y08880008",
  "8880908889998",
  "0000900889998",
  "0y00900000y08",
  "0000900y00000",
  "0990y00009900",
  "0000000y00000",
  "0900090009090",
];
const easel = [
  "........kbk........",
  `.${"k".repeat(17)}.`,
  `.k${"Y".repeat(15)}k.`,
  ...picture.map((row) => `.kY${row}Yk.`),
  `.k${"Y".repeat(15)}k.`,
  `.${"k".repeat(17)}.`,
  "...kbk...kBk...kbk.",
  "...kbk...kBk...kbk.",
  "..kbk....kBk....kbk",
  "..kbk....kkk....kbk",
  "..kkk...........kkk",
];

// A ropeway gondola on its hanger: big lit windows in a blue frame. It leads to Kanazawa, so its
// side carries a band of dark lattice and a red-and-white paper lantern hangs beneath.
const gondola = [
  "......kkk......",
  ".......k.......",
  ".......k.......",
  ".......k.......",
  "..kkkkkkkkkkk..",
  ".k55555555555k.",
  "k5555555555555k",
  "k5kffffkffffk5k",
  "k5kffffkffffk5k",
  "k5kffffkffffk5k",
  "k5kkkkkkkkkkk5k",
  "k2k2k2k2k2k2k2k",
  "k2k2k2k2k2k2k2k",
  ".kkkkkkkkkkkkk.",
  ".....krrrk.....",
  ".....kaaak.....",
  ".....krrrk.....",
  "......kkk......",
];

// One car of the mountain railway. Two run coupled.
const side = "kffffkffffk";
const car = [
  `..${"k".repeat(30)}..`,
  `.k${"T".repeat(30)}k.`,
  `k${"6".repeat(32)}k`,
  ...Array(4).fill(`k6${side}66kffk66${side}6k`),
  `k6${"k".repeat(11)}66k66k66${"k".repeat(11)}6k`,
  `k${"a".repeat(14)}k66k${"a".repeat(14)}k`,
  `k${"6".repeat(14)}k66k${"6".repeat(14)}k`,
  `k${"7".repeat(14)}k77k${"7".repeat(14)}k`,
  "k".repeat(34),
  `..kuuk.kuuk${".".repeat(12)}kuuk.kuuk..`,
  `...kk...kk${".".repeat(14)}kk...kk...`,
];

// Scenery, so no dark outline: the museum garden's fountain pool, a bench, a faded parasol.
const fountain = [
  ".............tt.............",
  ".............TT.............",
  "..WWwWWWWWWWWWWWWWWWWWwWWW..",
  `.${"u".repeat(26)}.`,
  `u${"t".repeat(24)}TTu`,
  `up${"t".repeat(22)}TTTu`,
  `.u${"T".repeat(22)}uuu.`,
  `..${"u".repeat(24)}..`,
];
const bench = [
  "3222222222223",
  "3222222222223",
  "3...........3",
  "2222222222222",
  "3333333333333",
  ".3.........3.",
  ".3.........3.",
];
const parasol = [
  "......3......",
  "....mmmmm....",
  "..mmmmmmmmm..",
  ".mmm3mmm3mmm.",
  "mmm3mmmmm3mmm",
  "3..3..1..3..3",
  ...Array(12).fill("......1......"),
  "....uuuuu....",
];

export const sprites = {
  station, stationOpen: station.map((row) => row.replace(DOOR, "kffffk")),
  board, boardFlip, easel, picture, gondola, car, fountain, bench, parasol,
};
