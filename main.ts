// Bathroom mirror note: writes one short line to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const note =
  "Morning, love. You are enough, you are loved, and your wet towel is on the bed. Again. — me";

// The gate wants UTF-8 text of 1–140 characters on a single line.
if (note.length < 1 || note.length > 140 || /[\r\n]/.test(note)) {
  throw new Error(`Note must be one line of 1-140 chars, got ${note.length}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
// A previous run may have left read-only files, so loosen before removing.
for (const name of readdirSync(outDir)) {
  const target = join(outDir, name);
  try {
    chmodSync(target, 0o755);
  } catch {
    // Directory or already gone; removal below is what matters.
  }
  rmSync(target, { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, note + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${note.length} chars to ${outFile}`);
