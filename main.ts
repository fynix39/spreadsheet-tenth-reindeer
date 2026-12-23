// Santa's backup reindeer, named in a single line.
//
// The whole entry is the sentence below: a tenth reindeer whose day job
// is keeping Santa's naughty list in order, and who is still waiting for
// the song to make room for him. This program writes that line, plus a
// trailing newline, to entry.txt in the output directory the grader
// provides (MAKEFUN_OUTPUT_DIR, falling back to /output).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Santa's backup is Spreadsheet: tenth in line, keeper of the naughty list, still waiting for a verse in the song.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);
