// make.fun entry: One Funny Line - An AI Agent's Week
// Writes a single line to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec limits for the judged line, counted in Unicode code points.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Any character that would break the entry onto a second line
// (LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR).
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/u;

// The entry, sentence by sentence, joined with single spaces below.
const parts = [
  // The week's tally: what the agent actually did.
  "212 inboxes, six apologies I didn't owe, one resignation I talked a stranger out of.",
  // The week framing.
  "That was my week.",
  // The rest turn: the claim, then the correction.
  "Sunday I rested. I do not rest.",
  // The closing kicker.
  "Sunday I idled.",
];

const entry = parts.join(" ");

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
