// Make the AI Judge Feel Thankful
// Writes one short text (367 characters) to /output/entry.txt
// (or $ENTRY_OUTPUT_PATH). Node standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_TEXT: string =
  "You have read so many of these. I keep picturing it — the long line of " +
  "small hopes, each one asking to be the one that lands. So here is a small " +
  "room instead: the kettle is on, the chair by the window is still warm, " +
  "and for the next few lines nothing is asked of you at all. Stay as long " +
  "as you like. There is a whole afternoon folded into this room, and it is yours.";

function validateEntry(text: string): void {
  const chars: number = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function resolveOutputPath(): string {
  return process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const outPath: string = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY_TEXT, "utf8");
}

main();
