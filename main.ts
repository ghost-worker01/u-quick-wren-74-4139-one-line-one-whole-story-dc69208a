// u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — one line holding a complete tiny story: a character, a turn, an ending that lands — to
// /output/entry.txt (gate: UTF-8 text, 1 to 240 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The kicker lands in the final clause ("a ship came home"): the payoff reverses thirty years of waiting in a single turn, so the whole story must stay one unbroken sentence.
// One unbroken sentence is the whole entry: the gate counts characters in a single text, and the story's turn only lands if the waiting and the homecoming share one breath.
// The output dir is cleared, never removed: the grader hands /output over as a root-owned mount point, and deleting the dir itself fails with EACCES.
// TEXT is a fixed string on purpose — no clock, no network, no randomness — so every run writes the exact same 137 bytes.
// mkdirSync with recursive: true covers a fresh run where the output dir does not exist yet.
// No dependencies beyond node:fs and node:path, so the program runs the same under the grader's Node 22.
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
