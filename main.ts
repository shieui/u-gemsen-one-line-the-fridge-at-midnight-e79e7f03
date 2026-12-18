// One Line: The Fridge at Midnight
// Writes a single sentence (max 280 characters) to /output/entry.txt.
// Deterministic: the same line on every run, no dependencies.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

// The joke: the midnight fridge stare, reframed as a casting session —
// the same ingredients audition every night and nobody gets the part.
const LINE =
  "I open the fridge at midnight like a casting director, watch the same three ingredients audition for dinner, and close the door without casting any of them.";

function writeEntry(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  // OUTPUT_DIR lets the entry run locally for testing; the grader uses /output.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  // The grader reads as a different user; the file must be world-readable.
  // Only the file we created is chmodded, never /output itself.
  chmodSync(outPath, 0o644);
}

writeEntry();
