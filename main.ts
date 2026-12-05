import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// SOL tomorrow (Dec 6, 2026): after a -16% flush to $52, an oversold bounce.
// Thesis: the flush wiped out leveraged longs and reset funding, buyers are
// defending $55, so the sharp trade is a bounce toward $62. Invalidation: a
// daily close below $54 breaks the bounce and opens $48.
const ENTRY =
  "SOL closes tomorrow at $61\u2013$64: today's 16% flush to $52 liquidated the leveraged longs, funding reset to flat, and buyers are already defending $55 with spot bids stacking, so the oversold bounce toward $63 is the sharp trade. Wrong if SOL closes below $54 \u2014 that breaks the bounce and opens $48.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
