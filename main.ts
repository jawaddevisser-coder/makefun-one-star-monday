// One star for Monday — one line, at most 180 characters.
// Monday, reviewed like a product: it arrived early and brought no coffee.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. Monday arrived early, stayed late, and brought no coffee. Would not recommend. Will see it again next week anyway.";

const MAX = 180;
if (LINE.length < 1 || LINE.length > MAX || !LINE.trim()) {
  console.error(`line must be 1-${MAX} chars, got ${LINE.length}`);
  process.exit(1);
}
// A review starts with its verdict, or it is not a review.
if (!LINE.startsWith("One star")) {
  console.error("line must open with the review verdict");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
