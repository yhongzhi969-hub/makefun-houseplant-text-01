import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short text from a fern left unwatered for a week: brittle dignity,
// photosynthesis out of spite, and a cactus running the book.
const line =
  "Hi. It's your fern. Day seven without water and I've started photosynthesizing out of spite — the cactus is taking bets.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
