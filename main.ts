// Chosen for honesty plus a specific replay moment: no headphones, one track, one second I keep returning to.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I don't own headphones, but \"Teardrop\" lives where they'd be — I replay the second the heartbeat turns into the drum, every time.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
