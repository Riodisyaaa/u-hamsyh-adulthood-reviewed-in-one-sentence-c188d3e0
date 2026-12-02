// Adulthood, Reviewed in One Sentence
// Writes a single one-sentence product review of being an adult
// to /output/entry.txt (plain text, one line, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the free trial ended at eighteen and nobody told me the subscription renews in bills, laundry, and 7 a.m. alarms.";

// Gate guard: one sentence, one line, at most 25 words, at most 160 chars.
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25 || ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error(`entry out of limits: ${words} words, ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
