import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: the entry text.
const ENTRY_TEXT = "The 'Skip' button became 'Subscribe' in the last half-second, and the ad thanked me for my enthusiasm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
