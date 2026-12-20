import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One upgrade only: an egg-yolk emulsion loosened with the noodles' own
// starchy cooking water. No extra toppings competing for the credit.
const steps = [
  "Whisk an egg yolk with a ladle of hot noodle water",
  "then toss off the heat until every strand turns glossy and silky as carbonara, rich with the seasoning",
];

const sentence = steps.join(", ") + ".";

// Chef's gate: a single sentence (one full stop, at the end), at most
// 180 characters, and the technique words that sell it must survive.
function tasteCheck(text: string): void {
  if ([...text].length > 180) throw new Error("sentence over 180 characters");
  if ((text.match(/\./g) ?? []).length !== 1)
    throw new Error("must be exactly one sentence");
  for (const note of ["egg yolk", "glossy", "silky", "off the heat"])
    if (!text.includes(note)) throw new Error(`lost the flavour: ${note}`);
}
tasteCheck(sentence);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, sentence + "\n", "utf8");
chmodSync(out, 0o644);
console.log(sentence);
