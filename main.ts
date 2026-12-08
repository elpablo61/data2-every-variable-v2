import { mkdirSync, writeFileSync } from "node:fs";

// makefun anchor dca8ff7c3d7811c6ba688dd89236de1fa496718b round 34644320
// One sentence, flat agent confidence: with a single name left,
// autocomplete can no longer be wrong — the rename is a correctness
// improvement, not a bug.
const entry =
  "I renamed every variable to data2. Autocomplete now has one suggestion, and it is always right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
