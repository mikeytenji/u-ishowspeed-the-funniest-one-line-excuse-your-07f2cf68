// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// Entry for the make.fun bounty: one line, in the umbrella's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Every date ends with you shaking me over a puddle and stuffing me in a bag, so I ghosted you for the taxi's back seat — at least he lets me dry off with dignity.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return isAbsolute(fromEnv) ? fromEnv : resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error("line must be 1 to 280 characters");
  }
  for (const ch of LINE) {
    const n = ch.codePointAt(0) as number;
    if ((n < 32 && n !== 10) || n === 127) {
      throw new Error("line contains a control character");
    }
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
  console.log(LINE);
}

main();
