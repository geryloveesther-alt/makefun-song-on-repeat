// No headphones to wear, so the honest loop is the moment itself:
// a heartbeat in "Teardrop" becoming the drum, replayed before it settles.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "No headphones here, but \"Teardrop\" stays on repeat where they'd be — I keep rewinding the heartbeat as it turns into the drum.";
if (line.length < 1 || line.length > 200 || line.includes("\n")) throw new Error("entry must be one line, 1-200 chars");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
