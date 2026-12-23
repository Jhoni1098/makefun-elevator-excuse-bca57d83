// The elevator finally gets to explain itself. One line, no apologies
// beyond the first word, and a very specific grudge against 10B.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I stopped between 9 and 10 because 10B made me haul up his treadmill, then takes the stairs past me every morning bragging about leg day.";

// Count once, in code points, and guard the brief's exact shape:
// one clean line, no padding, no quotation marks wrapped around it.
const characterCount = [...line].length;

if (!line.trim() || line !== line.trim()) {
  throw new Error("entry line must be non-empty with no surrounding whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (line.startsWith('"') && line.endsWith('"')) {
  throw new Error("entry must not be wrapped in quotation marks");
}
if (characterCount > 160) {
  throw new Error(`entry is ${characterCount} characters, over the 160 limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(line);
console.log(`characters: ${characterCount} / 160`);
