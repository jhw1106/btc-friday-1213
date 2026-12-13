// $49,240 by Friday: Shorts Cover Into Thin Liquidity — original entry text, at most 160 characters,
// written to /output/entry.txt for the make.fun gate and judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC $49,240 next Friday (Dec 18): a +11% week off extreme-fear lows leaves late shorts covering into thin pre-holiday liquidity.";

// Refuse to write anything the gate would reject: 1-160 non-blank chars.
if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
