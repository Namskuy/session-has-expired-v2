// Your Session Has Expired v2: The One-Line Version That Hurts
// A program that writes exactly one line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt: the "your session has expired, please log in
// again" notice, rewritten as funny and as painful as possible.
//
// The line: the site kept your password and your last 47 searches, then sent
// the unfinished resignation email to your boss. Draft and all.
//
// v2 beats v1 on consequence + twist: v1 erased an hour of work (passive loss,
// you rewrite it); v2 is active betrayal — the site filed your resignation for
// you, and your boss now holds the unfinished draft. The kept-list is the
// misdirection: you expect the email to be saved like everything else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session expired at 3:12 a.m. The site kept your password and your last 47 searches - but the resignation email you spent an hour writing? It sent itself to your boss. Draft and all.";

// The gate only accepts 1-199 characters. Fail loudly here rather than
// shipping an invalid entry if the line is ever edited past the limit.
// Count in code points, not UTF-16 units, so the check matches the gate.
if ([...LINE].length > 199 || [...LINE].length < 1) {
  throw new Error(`entry line must be 1-199 characters, got ${[...LINE].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Never chmod the output directory itself: in the grader sandbox /output is
// a mount the program does not own, and chmod throws EPERM after the outputs
// are already written. mkdir with recursive: true is a no-op when it exists.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
