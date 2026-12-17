// Nara's pixel art. Letters are the shared palette plus the ones in `palette` below.
export const palette = {
  1: "#bf8b57", // deer tan
  2: "#8a6040", // deer shade
  3: "#f1e4cf", // deer cream: rump, belly, spots
  4: "#e8c592", // pale plaque wood
  5: "#d5e6c3", // bamboo light, seen through the torii
  6: "#1f2450", // night, seen through the train windows
  7: "#e0607f", // neon
};

const swap = (rows, from, to) => rows.map((row) => row.split(from).join(to));

// The great gate: tiled roof, painted beam, two red pillars and a studded double door.
const gate = [
  "kk.........................kk",
  "kukkkkkkkkkkkkkkkkkkkkkkkkkuk",
  "kuTtTtTtTtTtTtTtTtTtTtTtTtTuk",
  ".kuTuTuTuTuTuTuTuTuTuTuTuTuk.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kBcaBcaBcaBcaBcaBcaBcBk...",
  "...kRRRRRRRRRRRRRRRRRRRRRk...",
  "...krrRkkkkkkkkkkkkkkkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkByBByBkByBByBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkByBByBkByBByBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkBBBBBykyBBBBBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkByBByBkByBByBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkBBBBBBkBBBBBBkrrRk...",
  "...krrRkByBByBkByBByBkrrRk...",
  "..kttttttttttttttttttttttTk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
];
// The doors swung in, with lamplight behind them.
const gateOpen = gate.map((row, y) => (y > 7 && y < 20 ? `${row.slice(0, 8)}BBkyyyhyyykBB${row.slice(21)}` : row));

// A rack of prayer plaques hung in two rows under a little roof.
const ema = [
  "..kkkkkkkkkkkkkkkkk..",
  ".kuTTTTTTTTTTTTTTTuk.",
  "kkkkkkkkkkkkkkkkkkkkk",
  ".kbkBBBBBBBBBBBBBkbk.",
  ".kbkSS4SSS4SSS4SSkbk.",
  ".kbkS444S444S444Skbk.",
  ".kbkSbb4S4bbSbb4Skbk.",
  ".kbkS444S444S444Skbk.",
  ".kbkBBBBBBBBBBBBBkbk.",
  ".kbkSS4SSS4SSS4SSkbk.",
  ".kbkS444S444S444Skbk.",
  ".kbkS4bbSbb4S4bbSkbk.",
  ".kbkS444S444S444Skbk.",
  ".kbkkkkkkkkkkkkkkkbk.",
  ".kbk.............kbk.",
  ".kbk.............kbk.",
  ".kbk.............kbk.",
  "kkkkk...........kkkkk",
];
// The same rack with the plaques swung a pixel to one side.
const emaSwing = ema.map((row, y) => ((y > 4 && y < 8) || (y > 9 && y < 13) ? `${row.slice(0, 4)}S${row.slice(4, 16)}${row.slice(17)}` : row));

// A vermilion torii; through it, a bamboo grove and a path.
const torii = [
  "kk...............kk",
  "kRkkkkkkkkkkkkkkkRk",
  ".krrrrrrrrrrrrrrrk.",
  "..krRk.......krRk..",
  ".krrrrrrrrrrrrrrrk.",
  ".kkrRkkkkkkkkkrRkk.",
  "..krRk5G55g5GkrRk..",
  "..krRk5G5lg5GkrRk..",
  "..krRk5dl5g5GkrRk..",
  "..krRk5G55d5GkrRk..",
  "..krRklG55g5dkrRk..",
  "..krRk5G55g5GkrRk..",
  "..krRk5G5lg5GkrRk..",
  "..krRk5d55glGkrRk..",
  "..krRk5G55g5GkrRk..",
  "..krRklGpppgGkrRk..",
  "..krRkgpppppgkrRk..",
  ".kkkkkkkkkkkkkkkkk.",
];
// The grove a moment later: the leaves have moved.
const toriiSway = torii.map((row, y) => ({ 7: "..krRk5Gl5g5GkrRk..", 8: "..krRk5d55glGkrRk..", 10: "..krRk5G5lg5dkrRk..", 12: "..krRklG55g5GkrRk..", 13: "..krRk5d5lg5GkrRk.." })[y] ?? row);

// A carriage waiting at the platform. It is already night where it is going.
const train = [
  "............kkkkkk............",
  ".............k..k.............",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kAAAAAAAAAAAAAAAAAAAAAAAAAAk.",
  "kcccccccccccccccccccccccccccck",
  "kc6y66c6676ckC66Ckc6676c66y6ck",
  "kc667yc6y66ckC66Ckc66y6c7666ck",
  "kc6y66c6676ckCCCCkcy666c66y7ck",
  "kccccccccccckCCCCkccccccccccck",
  "kaaaaaaaaaaakCCCCkaaaaaaaaaaak",
  "kccccccccccckCCCCkccccccccccck",
  "kCCCCCCCCCCCkkkkkkCCCCCCCCCCCk",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "...kuuk..kuuk......kuuk..kuuk.",
  "...kuuk..kuuk......kuuk..kuuk.",
  "uTuuTuuTuuTuuTuuTuuTuuTuuTuuTu",
];
// Doors open, lights on, and the lit signs outside have slid along.
const trainOpen = train.map((row, y) => (y > 4 && y < 11 ? `${row.slice(0, 12)}kyyyyk${row.slice(18)}` : row)).map((row, y) => (y > 4 && y < 8 ? row.replaceAll("6y", "y6").replaceAll("67", "76") : row));

// A carved wooden deer on a street railing. Scenery only.
const woodDeer = [
  "...Y...Y.....",
  "...YY.YY.....",
  "...YyyyO.....",
  "...ykykO.....",
  "...YyyyO.....",
  "....YyO......",
  "...YyyyyO....",
  "...YyyyyO....",
  "...YO..YO....",
  "uuuuuuuuuuuuu",
  ".u....u....u.",
  "uuuuuuuuuuuuu",
  ".u....u....u.",
  ".u....u....u.",
  ".u....u....u.",
  ".u....u....u.",
];

// Deer face right; the place mirrors them. Scenery, so no dark outline.
const deerStand = [
  "...........2.2.",
  "...........111.",
  "...........1k1k",
  "..........111..",
  "31111111111....",
  "31113111112....",
  ".1131111312....",
  ".1333333312....",
  ".2.2....2.2....",
  ".2.2....2.2....",
  ".k.k....k.k....",
];
const deerStep = [...deerStand.slice(0, 8), "..22....22.....", ".2..2..2..2....", ".k..k..k..k...."];
const deerBow = [
  "...............",
  "...............",
  "...........2.2.",
  "...........111.",
  "31111111111k1k.",
  "3111311111211..",
  ...deerStand.slice(6),
];
const deerGraze = [
  "...............",
  "...............",
  "...............",
  "...............",
  "3111111111.....",
  "311131111111...",
  ".113111131211..",
  ".1333333312.11.",
  ".2.2....2.2.2.2",
  ".2.2....2.2.1k1",
  ".k.k....k.k..1k",
];
const deerChew = [...deerGraze.slice(0, 10), ".k.k....k.k.11k"];

export const sprites = { gate, gateOpen, ema, emaSwing, torii, toriiSway, train, trainOpen, woodDeer, deerStand, deerStep, deerBow, deerGraze, deerChew };
