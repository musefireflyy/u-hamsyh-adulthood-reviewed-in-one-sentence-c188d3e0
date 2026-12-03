// Adulthood, Reviewed in One Sentence — entry program.
// Writes the one-sentence product review to /output/entry.txt:
// at most 160 chars, at most 25 words, one line, no links.
import { mkdirSync, writeFileSync } from "node:fs";

const product = "Adulthood";
const review =
  "the free trial ends at 18, the subscription renews forever, and customer support is just you Googling 'is this normal' at 2 a.m.";

const sentence = `${product}: ${review}`;

// The brief caps the review at 160 chars and 25 words on a single line
// with no links, so validate all of it before writing anything.
const wordCount = sentence.trim().split(/\s+/).length;
if (sentence.length > 160 || wordCount > 25) {
  throw new Error(`Review is ${sentence.length} chars / ${wordCount} words; caps are 160 / 25.`);
}
if (/[\n\r]/.test(sentence) || sentence.includes("http")) {
  throw new Error("Review must be a single line with no links.");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
console.log(`Wrote ${sentence.length} chars to ${outDir}/entry.txt`);
