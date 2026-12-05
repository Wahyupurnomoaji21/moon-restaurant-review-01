// One-Sentence Moon Restaurant Review
//
// A diner files a one-sentence restaurant review of the Moon, as if
// they had just eaten there. The verdict splits the stars: four for
// the Earthrise, none for the food. The complaint is the whole meal —
// a crater for a table, a rock for the chef's special, a vacuum for
// the wine list — and the bill is charged by the breath. It closes
// on a recommendation a real review site would publish: go for the
// view, but eat before you launch.
//
// The program writes exactly that review to entry.txt inside the
// output directory make.fun hands it: one sentence, 216 characters,
// no trailing newline, so the sealed gate sees a valid 1-to-240
// character entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MIN = 1;
const GATE_MAX = 240;

const REVIEW =
  "Four stars for the Earthrise, none for the food: they seat you in a crater, the chef's special is a rock, the wine list is a vacuum, and the bill is charged by the breath — go for the view, but eat before you launch.";

function checkGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `review must be ${GATE_MIN}-${GATE_MAX} characters, got ${text.length}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
  if (text.endsWith("\n")) {
    throw new Error("review must not end with a trailing newline");
  }
  const sentences = text.split(".").filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error(`review must be one sentence, got ${sentences.length}`);
  }
}

function outputDir(): string {
  const handed = process.env.MAKEFUN_OUTPUT_DIR;
  if (handed !== undefined && handed !== "") {
    return resolve(handed);
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

checkGate(REVIEW);
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), REVIEW, "utf8");
