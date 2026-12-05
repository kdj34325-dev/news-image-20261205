// Entry program for the make.fun news-image-20261205 competition.
// It writes the pre-rendered front-page image of Saturday 5 December 2026
// world news to the output directory as entry.png.
//
// The image itself was drawn in this build session and is shipped in this
// repository as entry.png; this program simply places it at the location
// the grader expects. Node 22+, standard library only, no network.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1_048_576;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`missing source image: ${source}`);
  process.exit(1);
}

const size = statSync(source).size;
if (size > LIMIT_BYTES) {
  console.error(`source image ${size} bytes exceeds the ${LIMIT_BYTES} byte limit`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy landed intact: the grader runs this program twice and
// requires both runs to write the same bytes, so a truncated or partial
// copy must fail loudly here instead of passing silently.
const written = statSync(target).size;
if (written !== size) {
  console.error(`copy mismatch: wrote ${written} bytes, expected ${size}`);
  process.exit(1);
}
console.log(`wrote ${target} (${size} bytes)`);
