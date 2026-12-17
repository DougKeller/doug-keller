// The one palette for every sprite. Sprites are drawn in day colours; night is a light map
// multiplied over the whole scene (see render.mjs), so there is no second set of colours to keep in step.
export const PAL = {
  k: "#2b2422", // outline
  h: "#f6f1e6", // highlight
  a: "#e9e2d5", // paper
  A: "#c9bfae", // paper shade
  r: "#c2452b", // vermilion, the site's signal colour
  R: "#8c2f1d",
  o: "#e8843c", // crab and koi orange
  O: "#b85a22",
  y: "#f4c95d", // lamp yellow
  Y: "#d99a2b", // mustard
  g: "#7da453", // green
  G: "#4f7a3c",
  l: "#aecb6e",
  d: "#35592f",
  s: "#6e4c36", // soil
  S: "#4f3629",
  t: "#a8a094", // stone
  T: "#7a7368",
  u: "#5a554e",
  b: "#a97c50", // wood
  B: "#7b5738",
  c: "#3f8492", // rain jacket teal
  C: "#2b5e6b",
  n: "#ecbd94", // skin
  N: "#3b2b24", // hair
  w: "#7fbccb", // water
  W: "#5a9db4",
  p: "#c4b9a6", // pebble
  P: "#93897a",
};

export const ROOM = {
  wall: "#d9d0c0",
  wallShade: "#cfc5b3",
  glassBack: "#e3ddcd",
  skyDay: "#bfe0e6",
  skyNight: "#1b1f4a",
  cloud: "#f6f1e6",
  moon: "#f3ecc9",
  neon: "#e0607f",
  nightTint: [84, 80, 138], // multiplied over the scene at full night
  lampGlow: [70, 46, 18], // added to the light map, per band
  neonGlow: [64, 16, 34],
  flyGlow: [34, 44, 14],
  moonGlow: [26, 30, 34],
};
