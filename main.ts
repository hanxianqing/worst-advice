// The Worst Advice You Ever Actually Followed — one line, written to
// /output/entry.txt. The joke: Dad's advice to skip the fine print,
// followed literally, and the "free" puppy that has now billed $4,000.
// One line, 131 characters, inside the 140-character gate. No network,
// no randomness: the line is a literal in this file, so every run
// writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dad said never read the fine print, it only slows you down — I signed the 'free' puppy contract and it has billed me $4,000 so far.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt: ${LINE.length} characters`);
