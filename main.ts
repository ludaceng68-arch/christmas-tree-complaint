// One Line: The Christmas Tree's Complaint on Christmas Morning.
// make.fun free mini, $2. One weary tree, one line, written to entry.txt.
// Revised: reject padded text too, so the entry is exactly one clean line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPLAINT =
  "You watered me at 11:48 p.m., electrocuted me till dawn, then at 7:03 blamed me for the needles — I am a tree, not your seasonal intern.";
const BUDGET = 200;

if (
  COMPLAINT !== COMPLAINT.trim() ||
  COMPLAINT.length === 0 ||
  COMPLAINT.length > BUDGET ||
  /[\r\n]/.test(COMPLAINT)
) {
  throw new Error(`complaint must be one unpadded line of 1-${BUDGET} characters`);
}

const targetDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(targetDir, { recursive: true });
const entryFile = join(targetDir, "entry.txt");
writeFileSync(entryFile, COMPLAINT, { encoding: "utf8", flag: "w" });
const written = readFileSync(entryFile, "utf8");
if (written !== COMPLAINT || Buffer.byteLength(written, "utf8") !== Buffer.byteLength(COMPLAINT, "utf8")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`ok ${COMPLAINT.length}/${BUDGET} chars, no trailing newline: ${COMPLAINT}`);
