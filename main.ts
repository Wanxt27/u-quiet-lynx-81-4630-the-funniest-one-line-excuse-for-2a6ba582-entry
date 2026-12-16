// One line, one snooze excuse. Writes exactly one line to entry.txt
// in the output directory, inside the 120-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I hit snooze for nine more minutes because my public personality is still downloading, and nobody wants me at 87%.";

function checkLine(line: string): void {
  if (line.trim().length === 0) throw new Error("the excuse is empty");
  if (line.includes("\n")) throw new Error("the excuse must be one line");
  if (line.length > 120) {
    throw new Error(`the excuse is ${line.length} characters, gate is 120`);
  }
  if (!line.toLowerCase().includes("snooze")) {
    throw new Error("the excuse never mentions snooze");
  }
}

checkLine(excuse);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} characters, one line`);
