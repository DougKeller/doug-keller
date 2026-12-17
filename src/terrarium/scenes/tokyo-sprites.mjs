// Tokyo's pixel art. Letters are the shared palette plus the ones in `palette` below.
// "f" is anything lit from inside (windows, headlights, a lantern's flame).
export const palette = {
  m: "#9c7b69", // the board's mocha: paving in lamplight
  e: "#d6bd9e", // the board's beige
  q: "#e0607f", // neon pink
  Q: "#af3750", // neon red
  v: "#414b9c", // blue-hour blue: noren, station sign
  V: "#232a5c",
  j: "#6fd0d8", // neon cyan
  x: "#3b3438", // wall after dark
  X: "#1d1a1e",
  z: "#5a2a12", // unlit paper between the pagoda's posts
};

// Replaces some rows of a sprite, for a second frame.
const swap = (rows, changes) => rows.map((row, i) => changes[i] ?? row);

// An izakaya: tiled eave, lattice window, a noren over a vermilion door with a brass knob, a red lantern.
const izakaya = [
  "...kkkkkkkkkkkkkkkkkkkk...",
  "..kTuTuTuTuTuTuTuTuTuTuk..",
  ".kuTuTuTuTuTuTuTuTuTuTuTk.",
  "kkkkkkkkkkkkkkkkkkkkkkkkkk",
  "..kSSSSSSSSSSSSSSSSSk..k..",
  "..kBkkkkkkkBkkkkkkkBk.kkk.",
  "..kBkfkfkfkBvvvvvvvBkkrrrk",
  "..kBkfkfkfkBvhvhvhvBkkrfrk",
  "..kBkkkkkkkBvvvkvvvBkkrfrk",
  "..kBkfkfkfkBrrrrrrrBkkrrrk",
  "..kBkfkfkfkBrrrrrrrBk.kkk.",
  "..kBkkkkkkkBrrrrrrrBk..k..",
  "..kBSSSSSSSBrrrrryrBk.....",
  "..kBSbbbbbSBrrrrrrrBk.....",
  "..kBSSSSSSSBrrrrrrrBk.....",
  "..kBSSSSSSSBRRRRRRRBk.....",
  ".kttttttttttttttttttTk....",
  ".kkkkkkkkkkkkkkkkkkkkk....",
];

// A print kiosk: a plain indigo awning, ruled sheets pegged on a line, an open book on the counter.
const kiosk = [
  "kkkkkkkkkkkkkkkkkkkkkk",
  "kvvvvvvvvvvvvvvvvvvvvk",
  "kVVVVVVVVVVVVVVVVVVVVk",
  ".kkkkkkkkkkkkkkkkkkkk.",
  ".kXXXyXXXXXyXXXXyXXXk.",
  ".kXaaaaaXaaaaXaaaaaXk.",
  ".kXauuuaXauuaXauuuaXk.",
  ".kXaaaaaXaaaaXaaaaaXk.",
  ".kXauuaaXauaaXauuaaXk.",
  ".kXaaaaaXaaaaXaaaaaXk.",
  ".kbbbbbbbbbbbbbbbbbbk.",
  ".kBXXXXXXXXXXXXXXXXBk.",
  ".kBXaaaaaaAAaaaaaaXBk.",
  ".kBXauuuuaAAauuuuaXBk.",
  ".kBXaaaaaaAAaaaaaaXBk.",
  ".kBXauuuaaAAauuaaaXBk.",
  ".kBXAAAAAAAAAAAAAAXBk.",
  ".kBBBBBBBBBBBBBBBBBBk.",
  ".kkkkkkkkkkkkkkkkkkkk.",
];

// A station platform seen side on: canopy, a hanging sign with a mountain on it, and the red
// Hakone mountain train standing at the yellow line.
const station = [
  "kkkkkkkkkkkkkkkkkkkkkkk",
  "kttttttttttttttttttttTk",
  "kkkkkkkkkkkkkkkkkkkkkkk",
  ".kTXXXXkVVVhVVVkXXXXTk.",
  ".kTXXXXkVVWhWVVkXXXXTk.",
  ".kTXXXXkVWWWWWVkXXXXTk.",
  ".kTkkkkkkkkkkkkkkkkkTk.",
  ".kTuuuuuuuuuuuuuuuuuTk.",
  ".kTRRRRRRkkkkkRRRRRRTk.",
  ".kTrffrffkfkfkffrffrTk.",
  ".kTrffrffkfkfkffrffrTk.",
  ".kTrrrrrrkrkrkrrrrrrTk.",
  ".kTaaaaaakakakaaaaaaTk.",
  ".kTRRRRRRkRkRkRRRRRRTk.",
  "kyyyyyyyyyyyyyyyyyyyyyk",
  "kttttttttttttttttttttTk",
  "kTTTTTTTTTTTTTTTTTTTTTk",
  "kkkkkkkkkkkkkkkkkkkkkkk",
];
const doors = ".kTrrrrrrkfffkrrrrrrTk.";

// An alley between two buildings, under Osaka's yellow billboard with its red disc: neon signs,
// a string of lanterns, a lit door far in.
const alley = [
  "kkkkkkkkkkkkkkkkkkk",
  "kxxxkyyyyyyyyykxxxk",
  "kxfxkyyyrrryyykxxxk",
  "kxfxkyyrrrrryykxfxk",
  "kxxxkyyyrrryyykxfxk",
  "kxxxkyyyyyyyyykxxxk",
  "kxxxkkkkkkkkkkkxxxk",
  "kxfxkqqVrVrVrVkxxxk",
  "kxfxkqhVVVVVjjkxfxk",
  "kxxxkqqXXXXXhjkxfxk",
  "kxxxkqhXfXfXjjkxxxk",
  "kxfxkqqXXXXXhjkxxxk",
  "kxfxkkkXfXfXjjkxfxk",
  "kxxxkXXXXXXXhjkxfxk",
  "kxxxkXrXXXXXjjkxxxk",
  "kxfxkXrXfffXkkkxxxk",
  "kxfxkXXXfffXXXkxfxk",
  "kxxxkXXXfffXrXkxfxk",
  "kxxxkXXXfffXrXkxxxk",
  "kxxxkuuuTTTuuukxxxk",
  "kxxxkuuuTYTuuukxxxk",
  "kxxxkuuTTTTTuukxxxk",
  "kxxxkuuTTYTTuukxxxk",
  "kxxxkuTTTTTTTukxxxk",
  "kxxxkuTTTYTTTukxxxk",
  "kkkkkTTTTTTTTTkkkkk",
  "kkkkkkkkkkkkkkkkkkk",
];

export const sprites = {
  izakaya,
  // The door stands ajar, light behind it.
  izakayaOpen: swap(izakaya, Object.fromEntries([9, 10, 11, 12, 13, 14, 15].map((i) => [i, izakaya[i].replace("Brrr", "Bfff").replace("BRRR", "Bfff")]))),
  kiosk,
  // The pegged sheets lift in a draught.
  kioskFlutter: swap(kiosk, { 8: ".kXXauuaaXauaaXauuaak.", 9: ".kXXXaaaaaXaaaaXaaaak." }),
  station,
  // The doors slide open.
  stationOpen: swap(station, { 9: ".kTrffrffkfffkffrffrTk.", 10: ".kTrffrffkfffkffrffrTk.", 11: doors, 12: ".kTaaaaaakfffkaaaaaaTk.", 13: ".kTRRRRRRkfffkRRRRRRTk." }),
  alley,
  // A goldfish bowl on a stool, unlit: scenery, kept dimmer than the things. The fish is drawn live.
  bowl: [
    "...kkkkk...",
    "..kTtttTk..",
    ".kTcccccTk.",
    "kTcccccccTk",
    "kTcccccccTk",
    "ktcccccccTk",
    "kTccGcGccTk",
    "kTcGGGcGcTk",
    ".kTTGTTGTk.",
    "..kTTTTTk..",
    "...kkkkk...",
    "..kBBBBBk..",
    "..kBkkkBk..",
    "..kBk.kBk..",
    "..kBk.kBk..",
  ],
  // A traffic signal on a pole.
  signal: [
    "kkkkk",
    "kXfXk",
    "kXXXk",
    "kXXXk",
    "kkkkk",
    "..k..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    "..T..",
    ".kTk.",
    ".kkk.",
  ],
};
