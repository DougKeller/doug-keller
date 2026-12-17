// Hakone's pixel art. Letters are PAL keys plus the place's own (see `palette` in hakone.mjs):
// 1 2 3 browns, 4 5 pale and slate blue, 6 7 train red. "f" is a lit window or lamp.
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

// The timetable and notices under a little roof. Marks, not letters.
const board = [
  "...kkkkkkkkkkk...",
  ".kk55u55u55u55kk.",
  "kkkkkkkkkkkkkkkkk",
  "..k11111111111k..",
  "..k1aaaaa1aaa1k..",
  "..k1aAAAa1ara1k..",
  "..k1aaaaa1aaa1k..",
  "..k1aAAaa1aAa1k..",
  "..k1aaaaa1aAa1k..",
  "..k1aAAAa1aaa1k..",
  "..k1aaaaa1yyy1k..",
  "..k11111111111k..",
  "..kkkkkkkkkkkkk..",
  "...k1k.....k1k...",
  "...k1k.....k1k...",
  "...k1k.....k1k...",
  "..kkkkk...kkkkk..",
];
const boardFlip = board.map((row, y) => ({ 5: "..k1aaAAa1aaa1k..", 7: "..k1aAAAa1ara1k..", 9: "..k1aaAaa1aAa1k.." })[y] ?? row);

// What the painting shows: bamboo and a vermilion gate. It leads to Kyoto.
const picture = [
  "G4l4G44444444",
  "GlG4G4rrrrrrr",
  "G4G4Gl4r444r4",
  "GlG4G44rrrrr4",
  "G4GlG44r444r4",
  "G4G4Gl4r444r4",
  "GlG4G44r444r4",
  "G4G4G44r444r4",
  "gggggggRgggRg",
  "ggglgggggglgg",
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

// A ropeway gondola on its hanger: big lit windows in a blue frame, a red belly.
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
  "k5555555555555k",
  "kaaaaaaaaaaaaak",
  ".k66666666666k.",
  "..kkkkkkkkkkk..",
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

// Scenery, so no dark outline: the museum garden's fountain pool, a bench, a red parasol.
const fountain = [
  ".............tt.............",
  ".............TT.............",
  "..wwhwwwwwwwwwwwwwwwwwhwww..",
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
  "....rrrrr....",
  "..rrrrrrrrr..",
  ".rrrRrrrRrrr.",
  "rrrRrrrrrRrrr",
  "R..R..1..R..R",
  ...Array(12).fill("......1......"),
  "....uuuuu....",
];

export const sprites = {
  station, stationOpen: station.map((row) => row.replace(DOOR, "kffffk")),
  board, boardFlip, easel, picture, gondola, car, fountain, bench, parasol,
};
