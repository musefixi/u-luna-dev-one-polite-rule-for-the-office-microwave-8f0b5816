import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rule, sharpened: smell, splatter, and the forgotten second.
const line = "Please: no fish, cover anything explosive, and clear your 00:01 — it's a shared microwave, not a crime scene.";

// Entry goes to the output directory when provided, and to stdout regardless.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
