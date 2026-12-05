// The Pettiest Line a Program Ever Delivered — v2 entry.
// A session-timeout betrayal, a different angle from v1's ad-button swap:
// the program asks whether you are still there, then punishes you for
// reading the question. One line, 94 chars, under the 140 cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "The app asked 'Are you still there?' and logged me out while I was still reading the question.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
