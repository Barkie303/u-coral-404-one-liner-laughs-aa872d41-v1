// One-Liner Laughs — v1: setup asks an AI for a joke, payoff lands on the double meaning of "at my own expense".
// Writes a single original one-line joke to entry.txt (gate: 1-200 chars, UTF-8).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const joke = "I asked an AI to write my one-liner; it charged me a dollar and told me to laugh at my own expense.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`Wrote ${joke.length} characters to entry.txt`);
