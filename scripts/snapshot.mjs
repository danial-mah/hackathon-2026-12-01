// Salva una copia locale dei dati per la demo offline.
// Uso:  npm run snapshot   (serve una connessione internet)
import { writeFile, mkdir } from "node:fs/promises";
import { searchStudies } from "../lib/ctgov.mjs";

const CONDITIONS = {
  diabetes: "diabetes",
  obesity: "obesity",
  alzheimer: "alzheimer disease",
  "breast-cancer": "breast cancer",
  "lung-cancer": "lung cancer",
  psoriasis: "psoriasis",
  rheumatoid: "rheumatoid arthritis",
  migraine: "migraine",
};

const out = { savedAt: new Date().toISOString(), source: "https://clinicaltrials.gov", conditions: {} };
for (const [id, q] of Object.entries(CONDITIONS)) {
  try {
    out.conditions[id] = await searchStudies(q, 40);
    console.log(`✔ ${id}: ${out.conditions[id].length} studi`);
  } catch (e) {
    console.log(`✘ ${id}: ${e.message}`);
    out.conditions[id] = [];
  }
}
await mkdir(new URL("../data/", import.meta.url), { recursive: true });
await writeFile(new URL("../data/snapshot.json", import.meta.url), JSON.stringify(out, null, 2));
console.log("Salvato in data/snapshot.json");
