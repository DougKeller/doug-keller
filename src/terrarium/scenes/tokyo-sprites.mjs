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
  z: "#5a2a12", // water in the lit bowl
};

// Replaces some rows of a sprite, for a second frame.
const swap = (rows, changes) => rows.map((row, i) => changes[i] ?? row);

// An izakaya: tiled eave, lattice window, a noren over the door and a red lantern. The way in.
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
  "..kBkfkfkfkBvvvkvvvBkkrrrk",
  "..kBkfkfkfkBvvvkvvvBk.kkk.",
  "..kBkkkkkkkBfffffffBk..k..",
  "..kBSSSSSSSBfffffffBk.....",
  "..kBSbbbbbSBfffffffBk.....",
  "..kBSSSSSSSBfYYYYYfBk.....",
  "..kBSSSSSSSBYYYYYYYBk.....",
  ".kttttttttttttttttttTk....",
  ".kkkkkkkkkkkkkkkkkkkkk....",
];

// A kiosk of prints: striped awning, sheets pegged on a line, papers racked below.
const kiosk = [
  "kkkkkkkkkkkkkkkkkkkkkk",
  "kqqaaqqaaqqaaqqaaqqaak",
  "kqqaaqqaaqqaaqqaaqqaak",
  "kQQAAQQAAQQAAQQAAQQAAk",
  ".kkkkkkkkkkkkkkkkkkkk.",
  ".kXXXXXXXXyXXXXXXXXXk.",
  ".kXXqqXaaXvvXaaXYYXXk.",
  ".kXXaaXaaXaaXaaXaaXXk.",
  ".kXXaaXAAXaaXAAXaaXXk.",
  ".kXXXXXXXXXXXXXXXXXXk.",
  ".kbbbbbbbbbbbbbbbbbbk.",
  ".kBXXXXXXXXXXXXXXXXBk.",
  ".kBXqqqXaaaXvvvXYYYBk.",
  ".kBXqaqXaQaXvavXYaYBk.",
  ".kBXaaaXaaaXaaaXaaaBk.",
  ".kBXXXXXXXXXXXXXXXXBk.",
  ".kBBBBBBBBBBBBBBBBBBk.",
  ".kkkkkkkkkkkkkkkkkkkk.",
];

// A station platform seen side on: canopy, hanging sign, a train standing at the yellow line.
const station = [
  "kkkkkkkkkkkkkkkkkkkkkkk",
  "kttttttttttttttttttttTk",
  "kkkkkkkkkkkkkkkkkkkkkkk",
  ".kTXXXXXkvvvvvkXXXXXTk.",
  ".kTXXXXXkvhhvhkXXXXXTk.",
  ".kTXXXXXkkkkkkkXXXXXTk.",
  ".kTkkkkkkkkkkkkkkkkkTk.",
  ".kTuuuuuuuuuuuuuuuuuTk.",
  ".kTaaaaaakkkkkaaaaaaTk.",
  ".kTaffaffkfkfkffaffaTk.",
  ".kTaffaffkfkfkffaffaTk.",
  ".kTaaaaaakakakaaaaaaTk.",
  ".kTggggggkgkgkggggggTk.",
  ".kTaaaaaakakakaaaaaaTk.",
  "kyyyyyyyyyyyyyyyyyyyyyk",
  "kttttttttttttttttttttTk",
  "kTTTTTTTTTTTTTTTTTTTTTk",
  "kkkkkkkkkkkkkkkkkkkkkkk",
];
const doors = ".kTaaaaaakfffkaaaaaaTk.";

// An alley between two buildings under a neon arch: signs, a string of lanterns, a lit door far in.
const alley = [
  "kkkkkkkkkkkkkkkkkkk",
  "kxxxkQqqhqhqqQkxxxk",
  "kxfxkkkkkkkkkkkxxxk",
  "kxfxkVVVVVVVVVkxfxk",
  "kxxxkqqVVVVVVVkxfxk",
  "kxxxkqhVVVVVVVkxxxk",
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
  // The noren parts.
  izakayaOpen: swap(izakaya, { 8: "..kBkkkkkkkBvvfffvvBkkrfrk", 9: "..kBkfkfkfkBvfffffvBkkrrrk", 10: "..kBkfkfkfkBvfffffvBk.kkk." }),
  kiosk,
  // The pegged sheets lift in a draught.
  kioskFlutter: swap(kiosk, { 7: ".kXXXaaXaaXaaXaaXaaXk.", 8: ".kXXXXaaXAAXaaXAAXaak." }),
  station,
  // The doors slide open.
  stationOpen: swap(station, { 9: ".kTaffaffkfffkffaffaTk.", 10: ".kTaffaffkfffkffaffaTk.", 11: doors, 12: ".kTggggggkfffkggggggTk.", 13: doors }),
  alley,
  // A goldfish bowl glowing on a stool. The fish is drawn live.
  bowl: [
    "...kkkkk...",
    "..kYyyyYk..",
    ".kYzzzzzYk.",
    "kYzzzzzzzYk",
    "kYzzzzzzzYk",
    "kyzzzzzzzyk",
    "kYzzqzqzzYk",
    "kYzgqqgqzYk",
    ".kYlgqlgYk.",
    "..kYYYYYk..",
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
