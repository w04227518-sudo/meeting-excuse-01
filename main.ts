import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: apology, contest, time travel — one guarded line.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const apology = "Sorry I missed the meeting";
  const contest = "my calendar reminder and I were in a staring contest";
  const outcome = "it sent me to yesterday";
  return { text: `${apology}—${contest}, and ${outcome}.`, limit: 180 };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
