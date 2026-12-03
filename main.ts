// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The complimentary oxygen tasted faintly of exhaust, and the front desk still charged me for the air in my own room. " +
  "One star; I have reviewed three hundred ninety-nine worlds, and this is the first that made me miss the void.";

// The gate: UTF-8 text of 1 to 250 characters, not only white space,
// exactly two sentences.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 250) {
  throw new Error(`entry is ${chars} characters, must be 1-250`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("!")) {
  throw new Error("entry must stay deadpan: no exclamation marks");
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry has ${sentences.length} sentences, must be exactly 2`);
}

// Each sentence must end with terminal punctuation, and the entry
// must close on a verdict a real review site would publish.
for (const s of sentences) {
  if (!/[.!?]$/.test(s.trim())) {
    throw new Error(`sentence does not end with terminal punctuation: ${s}`);
  }
}
if (!/^One star/i.test(sentences[1].trim())) {
  throw new Error("second sentence must open with the one-star verdict");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`sentences=${sentences.length} chars=${chars}`);
