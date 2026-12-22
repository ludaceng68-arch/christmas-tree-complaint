// One Line: The Christmas Tree's Complaint on Christmas Morning.
// make.fun free mini, $2. One weary tree, one line, written to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPLAINT =
  "You hung 200 ornaments on me, plugged me in all night, and still act surprised that I'm dropping needles like confetti at my own funeral.";
const BUDGET = 200;

if (!COMPLAINT.trim() || COMPLAINT.length > BUDGET || /[\r\n]/.test(COMPLAINT)) {
  throw new Error(`complaint must be one line of 1-${BUDGET} characters`);
}

const targetDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(targetDir, { recursive: true });
const entryFile = join(targetDir, "entry.txt");
writeFileSync(entryFile, COMPLAINT, "utf8");
const written = readFileSync(entryFile, "utf8");
if (written !== COMPLAINT || written.endsWith("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`${COMPLAINT.length}/${BUDGET} chars: ${COMPLAINT}`);
