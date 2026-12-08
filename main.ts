// VOICEMAIL — One-Line Memecoin Pitch
// make.fun competition: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
// Writes the winning one-line pitch to /output/entry.txt (1-160 chars, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "VOICEMAIL: the coin that never picks up \u2014 it just lets your money leave a message after the beep, and never calls back.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not
// only white space. Fail loudly instead of writing an invalid entry.
const chars = [...PITCH].length;
if (chars < 1 || chars > 160 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${chars} chars; must be 1-160 non-blank chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);
