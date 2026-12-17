// Fails when a source file is longer than the ceiling, so each file keeps one job.
// Run: node scripts/check-lines.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";

const MAX_LINES = 300;
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = `${dir}/${name}`;
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = ["build.mjs", ...walk("src"), ...walk("templates"), ...walk("scripts")].filter((f) => f.endsWith(".mjs"));
const long = files.map((f) => [f, readFileSync(f, "utf8").split("\n").length]).filter(([, n]) => n > MAX_LINES);
if (long.length) {
  console.error(long.map(([f, n]) => `${f}: ${n} lines; the ceiling is ${MAX_LINES}`).join("\n"));
  process.exit(1);
}
console.log(`line check passed: ${files.length} files, none over ${MAX_LINES} lines`);
