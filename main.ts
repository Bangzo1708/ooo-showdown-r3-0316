import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One realistic out-of-office auto-reply: concrete dates, paired numbers,
// and a short dry verdict at the end instead of a generic joke.
const entry =
  "Out Dec 22-Jan 2: 0 emails read, 100% family fed. Back Jan 3, replies in order - panic last.";

if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`Entry must be one line of 1-120 characters, got ${entry.length}.`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
