// The Pettiest Line a Program Ever Delivered — v2.
// Writes one line (at most 140 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My alarm rang on time, in complete silence, because an overnight update had deleted my ringtones as 'unused files'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
