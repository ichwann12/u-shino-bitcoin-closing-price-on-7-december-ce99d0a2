// Bitcoin Closing Price on 7 December — make.fun entry program.
// Writes exactly one price call plus one sentence of concrete reasoning
// to entry.txt. The price is deliberate, not round: it sits just above the
// 4 December low ($42,000) after the bounce off the 5 December low
// ($40,833) stalls under $45,000 resistance. Live check at build time
// (6 Dec 05:20 WIB): BTC ~$43,550 on Binance spot, down ~24% in five
// sessions, so the call is a stall-and-drift-back, not a fresh leg down.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes 7 December at $42,890, holding just above the 4 December low of $42,000 after the bounce off the 5 December low of $40,833 stalls under $45,000 resistance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
