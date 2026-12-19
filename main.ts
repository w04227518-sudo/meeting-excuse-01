import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I missed the meeting—my calendar reminder and I were in a staring contest, and it sent me to yesterday.";

if (excuse.length < 1 || excuse.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
