import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three parts, joined at the end: the call, the mechanism, the kill level.
const CALL = "BTC fades to $45,500 into the 19:00 UTC FOMC decision";
const MECHANISM =
  "the 19% rebound was $115 million of short liquidations, not spot demand, so a 25bp hike with a hawkish 2027 dot plot finds no bid";
const INVALIDATION = "Dead on a 1h close above $48,766.";

const entry = `${CALL}: ${MECHANISM}. ${INVALIDATION}`;

// The gate: 1-400 UTF-8 characters, and 1-2 sentences of real text.
const chars = [...entry].length;
if (chars < 1 || chars > 400) {
  console.error(`gate fail: ${chars} characters`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log(`wrote ${entry.length} characters (${Buffer.byteLength(entry)} bytes)`);
