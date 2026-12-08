// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific, checkable prediction to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader reads that file).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By December 2027, AI agents will execute more transactions on Ethereum than all human users combined.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
console.log(PREDICTION);
