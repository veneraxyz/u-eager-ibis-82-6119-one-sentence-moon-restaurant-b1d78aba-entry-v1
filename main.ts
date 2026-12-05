import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence review of the Moon as a restaurant, written fresh for
// competition u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.
// 193 characters, one sentence, one terminal period.
const SENTENCE =
  "I judge a restaurant by its plate, not its window, and this one charges Earthrise prices for a freeze-dried cube that tastes of grey dust, so I will not return, because a view is not a kitchen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
