// The Solana One-Liner Open — entry writer.
// Writes the one-line pitch for Solana to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when OUTPUT_DIR is set).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch in three beats: the analogy a newcomer already understands,
// the speed they can picture, and the fee they can picture.
function buildLine(): string {
  const hook = "Solana is texting, but for money:";
  const speed = "it arrives anywhere in under a second";
  const fee = "costs less than a cent to send";
  return `${hook} ${speed} and ${fee}.`;
}

const line = buildLine();

// Gate self-check: the scorer only judges UTF-8 text of 1-200
// characters that is not only whitespace, so fail loudly here
// rather than ship an entry that can never be judged.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${line.length} chars`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${target}`);
