// Fails when a workflow job has no timeout-minutes or one above the ceiling, so a stuck or
// slow pipeline is stopped instead of running up minutes. Run: node scripts/check-workflows.mjs
import { readdirSync, readFileSync } from "node:fs";

const MAX_MINUTES = 5;
const dir = ".github/workflows";
const problems = [];

for (const file of readdirSync(dir).filter((f) => /\.ya?ml$/.test(f))) {
  const lines = readFileSync(`${dir}/${file}`, "utf8").split("\n");
  const start = lines.findIndex((l) => /^jobs:\s*$/.test(l));
  if (start < 0) throw new Error(`${file}: no jobs block`);
  let job = null;
  const jobs = new Map();
  for (const line of lines.slice(start + 1)) {
    if (/^\S/.test(line)) break;
    const name = line.match(/^ {2}([\w-]+):\s*$/);
    if (name) jobs.set((job = name[1]), null);
    const limit = line.match(/^ {4}timeout-minutes:\s*(\d+)\s*$/);
    if (limit && job) jobs.set(job, Number(limit[1]));
  }
  if (jobs.size === 0) throw new Error(`${file}: found no jobs`);
  for (const [name, minutes] of jobs) {
    if (minutes === null) problems.push(`${file}: job "${name}" has no timeout-minutes`);
    else if (minutes > MAX_MINUTES) problems.push(`${file}: job "${name}" allows ${minutes} minutes; the ceiling is ${MAX_MINUTES}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("workflow timeouts ok");
