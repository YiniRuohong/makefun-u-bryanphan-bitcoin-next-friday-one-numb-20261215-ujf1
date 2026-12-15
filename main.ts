// make.fun bounty entry.
// Writes the entry artifact to MAKEFUN_OUTPUT (default /output/entry.txt),
// creating parent directories, then prints the length of the validated text.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { sentence } from "./sentence.ts";

function validate(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  return text;
}

const outPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const artifact: string = validate(sentence);

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, artifact, "utf8");

console.log(artifact.length);