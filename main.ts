import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// Reject a trailing blank line so a stray empty line can never sneak in.
if (/\r?\n[ \t]*\r?\n$/.test(raw)) {
  throw new Error("entry.txt must not end with a blank line");
}

const line = raw.trim();

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Guard: confirm what landed on disk is exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("output entry.txt does not match the validated line");
}
