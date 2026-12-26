// Entry program for the 1 Prompt Art short-post bounty (Node 22, stdlib only).
//
// The entry itself is the public X post named in POST.json: a native video
// about 1 Prompt Art, whose text carries "#1PromptArt https://1prompt.art"
// and one of the entrant's make.fun play codes. The house reads that post
// itself and ranks entries by its views after the deadline.
//
// This program's only job is to hand POST.json to the grader unchanged:
// copy it from the repository root to /output/POST.json. Locally, the
// MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR variables stand in for /bot and
// /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(repoDir, "POST.json"), join(outputDir, "POST.json"));
} catch (err) {
  console.error(`could not copy POST.json from ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}
