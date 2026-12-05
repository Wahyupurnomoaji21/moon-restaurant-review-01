// One-Sentence Moon Restaurant Review
//
// The entry is a single sentence filed by a diner who has just eaten
// on the Moon. It splits the stars — four for the Earthrise, none for
// the food — then turns the whole meal into the complaint: a crater
// for a table, a rock for the chef's special, a vacuum for the wine
// list, and a bill charged by the breath. An em-dash joins the
// complaint to the recommendation, so the whole piece lands in one
// breath, the way the brief asks. It closes the way a real
// review closes, with a recommendation: go for the view, but eat
// before you launch.
//
// main() validates the sentence against the sealed gate (one
// sentence, 1 to 240 characters, no trailing newline) and writes it
// to entry.txt inside the output directory make.fun hands the
// program. The review itself is 216 characters long.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

const REVIEW =
  "Four stars for the Earthrise, none for the food: they seat you in a crater, the chef's special is a rock, the wine list is a vacuum, and the bill is charged by the breath — go for the view, but eat before you launch.";

function assertOneSentence(review: string): void {
  if (review.length < MIN_CHARS || review.length > MAX_CHARS) {
    throw new Error(
      `review must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${review.length}`,
    );
  }
  if (review !== review.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
  if (review.endsWith("\n")) {
    throw new Error("review must not end with a trailing newline");
  }
  const stops = review.match(/\./g) ?? [];
  if (stops.length !== 1) {
    throw new Error(`review must be one sentence, found ${stops.length} stops`);
  }
}

function resolveOutputDir(): string {
  const handed = process.env.MAKEFUN_OUTPUT_DIR;
  if (handed !== undefined && handed !== "") {
    return resolve(handed);
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

function main(): void {
  assertOneSentence(REVIEW);
  const out = resolveOutputDir();
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "entry.txt"), REVIEW, { encoding: "utf8" });
}

main();
