import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest deadline excuse: three small disasters stack up, then the
// punchline flips the blame onto the deadline itself, which filed for an
// extension without the human. One single line, 84 characters.
const EXCUSE =
  "My Wi-Fi died, my laptop updated, and my deadline filed for an extension without me.";

// The sealed gate accepts 1-120 characters of non-whitespace UTF-8 text.
// Validate the excuse line itself (before the trailing newline is added),
// so a line that is exactly at the limit still passes.
const MAX_CHARS = 120;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = EXCUSE + "\n";

if (EXCUSE.trim().length === 0 || EXCUSE.length > MAX_CHARS) {
  throw new Error(
    `Invalid excuse: must be 1-120 characters, got ${EXCUSE.length}.`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to entry.txt`);
