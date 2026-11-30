// One-Line Language Roast — entry program.
// Writes one roast line (at most 160 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: SQL's NULL is not equal to anything — not even itself.
// The gate allows 1–160 characters; this line is 125, written with no trailing newline.
// No network, no secrets, no dependencies — the roast is a constant.
const ROAST =
  "In SQL, NULL is not equal to anything, not even itself, which is the most honest thing a database ever said about commitment.";

if ([...ROAST].length > 160) {
  throw new Error("roast line exceeds the 160-character cap");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
