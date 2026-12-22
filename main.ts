// The houseplant files its annual review of its keeper, in writing.
// Gate: exactly one line, 1..200 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// Flat appraisal language, plant evidence: strong on apologies,
// weak on watering, light, and the nine-day absence covered by a
// hopeful "good luck" — a verdict any manager would recognise.
const LINE =
  "Exceeds expectations at apologising to a plant; needs improvement " +
  "in watering, light, and not leaving for nine days with a hopeful 'good luck'.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`houseplant review written (${Array.from(line).length} chars)`);
}

main();
