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

// The great gate: tiled roof, painted beam, weathered wood pillars and the shared door mark:
// vermilion leaves with one brass knob.
const gate = [
  "kk.........................kk",
  "kukkkkkkkkkkkkkkkkkkkkkkkkkuk",
  "kuTtTtTtTtTtTtTtTtTtTtTtTtTuk",
  ".kuTuTuTuTuTuTuTuTuTuTuTuTuk.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kBcaBcaBcaBcaBcaBcaBcBk...",
  "...kRRRRRRRRRRRRRRRRRRRRRk...",
  "...kbbBkkkkkkkkkkkkkkkbbBk...",
  "...kbbBkrrrrrrkrrrrrrkbbBk...",
  "...kbbBkrRRRRrkrRRRRrkbbBk...",
  "...kbbBkrRrrRrkrRrrRrkbbBk...",
  "...kbbBkrRrrRrkrRrrRrkbbBk...",
  "...kbbBkrRRRRrkrRRRRrkbbBk...",
  "...kbbBkrrrrrrkyrrrrrkbbBk...",
  "...kbbBkrRRRRrkrRRRRrkbbBk...",
  "...kbbBkrRrrRrkrRrrRrkbbBk...",
  "...kbbBkrRrrRrkrRrrRrkbbBk...",
  "...kbbBkrRrrRrkrRrrRrkbbBk...",
  "...kbbBkrRRRRrkrRRRRrkbbBk...",
  "...kbbBkrrrrrrkrrrrrrkbbBk...",
  "..kttttttttttttttttttttttTk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkk.",
];
// The doors swung in, with lamplight behind them.
const gateOpen = gate.map((row, y) => (y > 7 && y < 20 ? `${row.slice(0, 8)}rRkyyyhyyykRr${row.slice(21)}` : row));

// A rack of prayer plaques under a little roof: four hung tablets, each with two lines of writing.
const tablets = (one, two) => [".kbkSSSSSSSSSSSSSkbk.", ".kbkBB444BBB444BBkbk.", `.kbkB${one[0]}B${two[0]}Bkbk.`, ".kbkB44444B44444Bkbk.", `.kbkB${one[1]}B${two[1]}Bkbk.`, ".kbkB44444B44444Bkbk."];
const ema = [
  "..kkkkkkkkkkkkkkkkk..",
  ".kuTTTTTTTTTTTTTTTuk.",
  "kkkkkkkkkkkkkkkkkkkkk",
  ...tablets(["4NNN4", "4NN44"], ["4NN44", "4NNN4"]),
  ...tablets(["4NN44", "4NNN4"], ["4NNN4", "44NN4"]),
  ".kbkkkkkkkkkkkkkkkbk.",
  ".kbk.............kbk.",
  ".kbk.............kbk.",
  "kkkkk...........kkkkk",
];
// The same rack with the tablets swung a pixel to one side.
const emaSwing = ema.map((row, y) => ((y > 3 && y < 9) || (y > 9 && y < 15) ? `${row.slice(0, 4)}B${row.slice(4, 16)}${row.slice(17)}` : row));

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

// Where the train goes: Osaka's emblem, a yellow billboard with a red disc, on a post behind it.
const plate = [
  "....................kkkkkkkkk.",
  "....................kyyyyyyyk.",
  "....................kyyrrryyk.",
  "....................kyrrrrryk.",
  "....................kyyrrryyk.",
  "....................kyyyyyyyk.",
  "....................kkkkkkkkk.",
];
// A carriage waiting at the platform. It is already night where it is going.
const carriage = [
  "............kkkkkk......k.....",
  ".............k..k.......k.....",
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
const train = [...plate, ...carriage];
const trainOpen = carriage.map((row, y) => (y > 4 && y < 11 ? `${row.slice(0, 12)}kyyyyk${row.slice(18)}` : row)).map((row, y) => (y > 4 && y < 8 ? row.replaceAll("6y", "y6").replaceAll("67", "76") : row));
trainOpen.unshift(...plate);

// A carved wooden deer on a street railing, in plain wood browns. Scenery only.
const woodDeer = [
  "...B...B.....",
  "...BB.BB.....",
  "...Bbbbs.....",
  "...bkbks.....",
  "...Bbbbs.....",
  "....Bbs......",
  "...Bbbbbs....",
  "...Bbbbbs....",
  "...Bs..Bs....",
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
