// Pets Complain: One Line, One Laugh — make.fun entry (u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
// Writes the one-line complaint to /output/entry.txt for the house judge.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fallback copy of the entry, kept identical to entry.txt in this repo.
const FALLBACK_ENTRY = "You moved my sunbeam three inches to charge your phone, and now I must live like this.";

const here = dirname(fileURLToPath(import.meta.url));
const sibling = join(here, "entry.txt");
const entry = existsSync(sibling)
  ? readFileSync(sibling, "utf8").trim()
  : FALLBACK_ENTRY;

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts every character in /output/entry.txt.
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
