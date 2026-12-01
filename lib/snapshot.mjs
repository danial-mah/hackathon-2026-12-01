// Copia locale dei dati (creata con `npm run snapshot`), letta a ogni richiesta:
// serve come riserva se il registro pubblico o la rete non rispondono durante la demo.
import { readFile } from "node:fs/promises";
import path from "node:path";

export async function readSnapshot() {
  try {
    const file = path.join(process.cwd(), "data", "snapshot.json");
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return { savedAt: null, conditions: {} };
  }
}
