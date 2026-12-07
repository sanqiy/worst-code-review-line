import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: the single worst sentence you can hear in a code review.
// A reviewer pointing at your own stale TODO, with git blame as the
// witness — specific, instantly recognisable, said in one breath.
const LINE =
  "This comment says 'TODO: fix later' and the git blame says you wrote it in 2019.";

function check(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} characters, must be 1-280`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const stops = (text.match(/[.!?]/g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

check(LINE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n");
