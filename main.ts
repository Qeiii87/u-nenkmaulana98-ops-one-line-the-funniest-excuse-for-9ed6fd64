// One Line: The Funniest Excuse for Being Late
// Writes a single deadpan, absurd excuse for being late to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output).
// Deterministic: the same line on every run, no network, no clock.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Revised excuse: a goose hostage negotiation — more concrete,
// more absurd, shorter, and the punchline lands in two seconds.
const excuse =
  "Sorry I'm late — a goose in the parking lot took my keys hostage and negotiated for breadcrumbs.";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), excuse, "utf8");
