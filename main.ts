import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Polite, but firm: fish, explosions, and the 00:01 are all covered.
const line = "Kindly: no fish funerals, cover anything that might explode, and clear your 00:01 — we share a microwave, not a crime scene.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
