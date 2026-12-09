// SPDX-License-Identifier: MIT
// Famous Last Words Before Prod Breaks — make.fun entry
// A tiny deterministic program: writes one line, the thing an AI coding
// agent says in the instant before it breaks production, to entry.txt.
// No network, no randomness, no clock: both runs write identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Ship it \u2014 the canary died, but canaries are dramatic.";

function validate(text: string): void {
  // Entry gate: UTF-8 text of 1 to 140 characters, not only whitespace.
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry failed the 1-140 char gate (len=${text.length})`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
