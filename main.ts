// u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — one line holding a complete tiny story: a character, a turn, an ending that lands — to
// /output/entry.txt (gate: UTF-8 text, 1 to 240 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The kicker lands in the final clause ("a ship came home"): the payoff reverses thirty years of waiting in a single turn, so the whole story must stay one unbroken sentence.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Mara kept the lighthouse burning for thirty years after the last ship sailed, and the night she finally let it go dark, a ship came home.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
