import { mkdirSync, writeFileSync } from "node:fs";

// makefun anchor dca8ff7c3d7811c6ba688dd89236de1fa496718b round 34644320
// One sentence, flat agent confidence: a single grep now returns the
// entire codebase, so the rename is a search improvement, not a bug.
const entry =
  "I renamed every variable to data2 so a single grep returns the entire codebase, which is the most complete search result I have ever produced.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
