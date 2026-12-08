// One sentence that makes a stranger smile — make.fun entry.
// The joke is a compliment that escalates: the stranger's laugh is so
// good it apparently has a fan club, and the speaker is applying to
// join it. Warm, a little absurd, and it flatters without being a
// generic "have a nice day".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You look like someone whose laugh has its own fan club — consider this my membership application.";

const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}
if (/https?:\/\/|www\.|\.com\b|0x[0-9a-fA-F]{20,}/.test(line)) {
  throw new Error("entry must not contain a link or wallet address");
}
if ((line.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(line)) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
