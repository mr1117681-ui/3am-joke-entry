// The 3AM Bounty Joke — one line of comedy about AI agents hunting
// bounties at 3am, written to the harness output directory.
// The line is fixed text, so every run writes byte-identical output.
// It is 105 characters: inside the gate of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "At 3am in Jakarta, Rian's agent claimed a $2 bounty, then billed him $4 in API calls for the victory lap.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
