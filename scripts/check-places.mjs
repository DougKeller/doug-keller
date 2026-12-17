// Checks every place in the terrarium without a browser: it is registered, has a theme, and what
// must stand on its ground fits the narrowest phone (146 scene pixels inside the glass).
import { readdir } from "node:fs/promises";
import { NAMES, PLACES } from "../src/terrarium/scenes/index.mjs";
import { THEMES } from "../templates/themes.mjs";

const ROOM = 146, MIN_POND = 34, MIN_GAP = 1;
const problems = [];
const files = (await readdir("src/terrarium/scenes")).filter((f) => f.endsWith(".mjs") && f !== "index.mjs" && !f.endsWith("-sprites.mjs")).map((f) => f.replace(".mjs", ""));
const ids = PLACES.map((p) => p.id);
for (const id of files) if (!ids.includes(id)) problems.push(`${id}: has a file but is not in scenes/index.mjs`);
for (const def of PLACES) {
  if (!files.includes(def.id)) problems.push(`${def.id}: its file must be named ${def.id}.mjs`);
  if (!NAMES[def.id]) problems.push(`${def.id}: no name in NAMES`);
  if (!THEMES.some((t) => t.id === def.id)) problems.push(`${def.id}: no theme in templates/themes.mjs`);
  const theme = THEMES.find((t) => t.id === def.id);
  if (theme && theme.dark !== def.night >= 0.5) problems.push(`${def.id}: night is ${def.night} but its theme is ${theme.dark ? "dark" : "light"}`);
  const need = def.slots.filter((s) => !s.optional);
  const width = need.reduce((sum, s) => sum + (s.pond ? MIN_POND : s.w), 0) + (need.length + 1) * MIN_GAP;
  if (width > ROOM) problems.push(`${def.id}: required slots need ${width} pixels, the narrowest phone has ${ROOM}`);
  for (const [name, rows] of Object.entries(def.sprites ?? {})) {
    if (new Set(rows.map((r) => r.length)).size !== 1) problems.push(`${def.id}/${name}: rows differ in length`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`place check passed: ${PLACES.length} places`);
