import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Amazing how my idea was 'not quite there yet' for three weeks, then became your vision on slide 4 of Tuesday's all-hands — do I get co-author credit, or just the action items?";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("line must be a single line with no control characters");
}

const output = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
const bytes = line + "\n";
writeFileSync(output, bytes, "utf8");

const readBack = readFileSync(output, "utf8");
if (readBack !== bytes) {
  throw new Error("read-back verification failed: bytes differ");
}

console.log(`wrote ${chars} characters to ${output}`);
