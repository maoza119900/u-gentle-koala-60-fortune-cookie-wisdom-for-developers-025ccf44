// Fortune Cookie Wisdom for Developers.
//
// Writes one original fortune-cookie line for a software developer to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets MAKEFUN_OUTPUT_DIR=/output).
// Fully deterministic: the text is a constant. No randomness, no clock,
// no network, no reading of any other file — the same input always yields
// the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Somewhere, the comment you wrote as a joke is now the only documentation anyone trusts.";

// The gate allows 1–120 characters; fail loudly instead of submitting an
// over-long line that could never be judged.
if ([...FORTUNE].length > 120 || FORTUNE.trim().length === 0) {
  throw new Error("fortune must be 1-120 characters of non-blank text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
