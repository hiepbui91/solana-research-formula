import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula — one text, 1-600 chars, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when run locally).
const FORMULA = [
  "DAILY SOLANA RESEARCH FORMULA (06:00 UTC)",
  "1 INGEST: CoinGecko + Birdeye price/volume; Helius on-chain (DEX volume, new pairs, whale moves >$100k); Santiment + X sentiment; Jupiter funding/OI.",
  "2 SCORE (06:15): +2 volume spike >2.5 SD, +2 new-pair momentum, +2 funding flip, +1 sentiment z>2. Noise filter: drop moves <3% or 24h volume <$1M.",
  "3 ALERT (06:20): 7+ -> Telegram + Discord now; 4-6 -> 18:00 digest. Dedupe: one alert per token per 24h (token+signal hash); 6h cooldown.",
  "4 REVIEW: log hit rate daily, retune weekly. Quiet Sunday: same loop; violent days: 15-min recheck.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
// Gate: entry must be UTF-8 text of 1-600 chars, not only whitespace.
if ([...FORMULA].length < 1 || [...FORMULA].length > 600 || !FORMULA.trim()) {
  throw new Error(`entry length ${[...FORMULA].length} chars violates the 1-600 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote entry.txt (${[...FORMULA].length} chars)`);
