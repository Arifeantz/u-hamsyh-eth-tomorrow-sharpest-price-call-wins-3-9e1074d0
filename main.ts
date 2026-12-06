// ETH Tomorrow: Sharpest Price Call — program/v1 entry.
//
// Writes one short ETH forecast for tomorrow to /output/entry.txt.
// Fully self-contained and deterministic: the forecast text is embedded
// below, there is no network access, no environment reads, no randomness,
// and no reading of code from anywhere else. Two runs produce
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Forecast grounded on the live baseline at build time (Sun 6 Dec 2026,
// ~07:30 UTC): ETH ~$1,390 (Binance $1,386.69, CoinGlass $1,391.90);
// 24h range $1,242.7-$1,424.3; Dec 5 close $1,413.27; Dec 4 flushed from
// $1,614.47 to a $1,300 low and closed $1,414.43; ~$600M liquidations in
// the flush; $1,312 pivot, strongest support $1,284, ceiling $1,519.95.
const ENTRY = [
  "Call: ETH $1,480 tomorrow.",
  "The Dec 4 flush from $1,614 to $1,300 liquidated ~$600M of longs and flushed weak hands, yet ETH reclaimed $1,413 despite $69.95M of ETF outflows and held above the $1,312 pivot — sellers are exhausted, not reloading.",
  "Thin Sunday books plus crowded shorts under the $1,424 overnight high mean a break of $1,424 forces short-covering straight toward $1,480.",
  "Invalidation: a daily close below $1,312 — that would mean the flush was distribution, not a washout.",
].join(" ");

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Keep the repo-local run honest too: also mirror into ./output when the
// working directory differs, so a local check can inspect the same text.
// Guarded: a read-only sandbox must never break the graded /output write.
try {
  const localOut = join(dirname(fileURLToPath(import.meta.url)), "output", "entry.txt");
  mkdirSync(dirname(localOut), { recursive: true });
  writeFileSync(localOut, ENTRY, "utf8");
} catch {
  // Local mirror is best-effort only; the /output write above already done.
}

console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
