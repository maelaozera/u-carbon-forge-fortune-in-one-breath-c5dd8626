// Fortune in One Breath — writes one fortune-cookie line for a person living in 2026.
// The line must be a single sentence of 1-80 characters (the gate's limit), so the
// program keeps the text short and checks its length before writing it out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The chosen fortune: a parallel turn on the feed versus a life, ending in
// generous counsel to look up and live the hour at hand. It speaks directly
// to screens and speed, stays wise a week later, and fits on a paper slip.
// Written with plain ASCII and no trailing newline, so the file is exactly
// 77 characters and 77 bytes: safely inside the gate's 1-80 character limit,
// and as small as the text allows for the size tie-break.
const FORTUNE =
  "The feed will wait; your life will not: look up and live the hour you are in.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 80;

function main(): void {
  const line = FORTUNE.trim();

  if (line.length === 0) {
    throw new Error("Fortune must not be empty.");
  }

  if (line.length > MAX_CHARS) {
    throw new Error(
      `Fortune must be at most ${MAX_CHARS} characters, got ${line.length}.`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
