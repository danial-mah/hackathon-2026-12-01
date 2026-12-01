// Dati statici: condizioni, regioni, spiegazioni in linguaggio semplice.
// Nessun consiglio medico: solo informazioni da fonti pubbliche.

export const CONDITIONS = [
  { id: "diabetes", label: "Diabete", query: "diabetes", match: /diabet/i, emoji: "🩸" },
  { id: "obesity", label: "Obesità", query: "obesity", match: /obes|overweight/i, emoji: "⚖️" },
  { id: "alzheimer", label: "Alzheimer", query: "alzheimer disease", match: /alzheimer/i, emoji: "🧠" },
  { id: "breast-cancer", label: "Tumore al seno", query: "breast cancer", match: /breast/i, emoji: "🎗️" },
  { id: "lung-cancer", label: "Tumore al polmone", query: "lung cancer", match: /lung|nsclc|sclc/i, emoji: "🫁" },
  { id: "psoriasis", label: "Psoriasi", query: "psoriasis", match: /psoria/i, emoji: "🧴" },
  { id: "rheumatoid", label: "Artrite reumatoide", query: "rheumatoid arthritis", match: /rheumatoid/i, emoji: "🦴" },
  { id: "migraine", label: "Emicrania", query: "migraine", match: /migraine|headache/i, emoji: "💫" },
];

// Capoluoghi di regione: usati come "punto di partenza" per calcolare la distanza.
export const REGIONS = [
  { id: "abruzzo", label: "Abruzzo", city: "L'Aquila", lat: 42.3498, lon: 13.3995 },
  { id: "basilicata", label: "Basilicata", city: "Potenza", lat: 40.6401, lon: 15.8051 },
  { id: "calabria", label: "Calabria", city: "Catanzaro", lat: 38.9098, lon: 16.5877 },
  { id: "campania", label: "Campania", city: "Napoli", lat: 40.8518, lon: 14.2681 },
  { id: "emilia-romagna", label: "Emilia-Romagna", city: "Bologna", lat: 44.4949, lon: 11.3426 },
  { id: "friuli", label: "Friuli-Venezia Giulia", city: "Trieste", lat: 45.6495, lon: 13.7768 },
  { id: "lazio", label: "Lazio", city: "Roma", lat: 41.9028, lon: 12.4964 },
  { id: "liguria", label: "Liguria", city: "Genova", lat: 44.4056, lon: 8.9463 },
  { id: "lombardia", label: "Lombardia", city: "Milano", lat: 45.4642, lon: 9.19 },
  { id: "marche", label: "Marche", city: "Ancona", lat: 43.6158, lon: 13.5189 },
  { id: "molise", label: "Molise", city: "Campobasso", lat: 41.5603, lon: 14.6627 },
  { id: "piemonte", label: "Piemonte", city: "Torino", lat: 45.0703, lon: 7.6869 },
  { id: "puglia", label: "Puglia", city: "Bari", lat: 41.1171, lon: 16.8719 },
  { id: "sardegna", label: "Sardegna", city: "Cagliari", lat: 39.2238, lon: 9.1217 },
  { id: "sicilia", label: "Sicilia", city: "Palermo", lat: 38.1157, lon: 13.3615 },
  { id: "toscana", label: "Toscana", city: "Firenze", lat: 43.7696, lon: 11.2558 },
  { id: "trentino", label: "Trentino-Alto Adige", city: "Trento", lat: 46.0748, lon: 11.1217 },
  { id: "umbria", label: "Umbria", city: "Perugia", lat: 43.1107, lon: 12.3908 },
  { id: "valle-aosta", label: "Valle d'Aosta", city: "Aosta", lat: 45.7375, lon: 7.3154 },
  { id: "veneto", label: "Veneto", city: "Venezia", lat: 45.4408, lon: 12.3155 },
];

export const PHASES = {
  EARLY_PHASE1: {
    short: "Fase 1 iniziale",
    text: "È uno studio molto iniziale, con pochissime persone. Serve a capire come il corpo reagisce a una nuova terapia.",
  },
  PHASE1: {
    short: "Fase 1",
    text: "Si verifica soprattutto la sicurezza della terapia e la dose giusta, su un piccolo gruppo di persone.",
  },
  PHASE2: {
    short: "Fase 2",
    text: "Si controlla se la terapia funziona e si continua a verificarne la sicurezza, su qualche centinaio di persone.",
  },
  PHASE3: {
    short: "Fase 3",
    text: "Si confronta la nuova terapia con quelle già disponibili, su molte persone. È l'ultimo passo prima della richiesta di approvazione.",
  },
  PHASE4: {
    short: "Fase 4",
    text: "La terapia è già approvata. Lo studio raccoglie altre informazioni su come funziona nella vita di tutti i giorni.",
  },
  NA: {
    short: "Studio osservazionale / altro",
    text: "Non si prova un nuovo farmaco: si osservano persone o si studiano esami, abitudini o percorsi di cura.",
  },
};

export const STATUS = {
  RECRUITING: { label: "Cerca partecipanti", tone: "ok" },
  NOT_YET_RECRUITING: { label: "Partirà presto", tone: "soon" },
  ENROLLING_BY_INVITATION: { label: "Solo su invito", tone: "soon" },
  ACTIVE_NOT_RECRUITING: { label: "In corso, non cerca partecipanti", tone: "off" },
};

// Le 6 tappe di una nuova terapia, dalla ricerca al paziente.
export const JOURNEY = [
  { n: 1, title: "Ricerca in laboratorio", text: "Gli scienziati studiano una nuova molecola. Solo una su migliaia diventerà un farmaco." },
  { n: 2, title: "Studi clinici (fasi 1-3)", text: "La terapia viene provata su persone volontarie, con controlli molto rigorosi." },
  { n: 3, title: "Approvazione europea (EMA)", text: "L'Agenzia europea dei medicinali valuta efficacia e sicurezza." },
  { n: 4, title: "Approvazione italiana (AIFA)", text: "L'Agenzia italiana del farmaco decide prezzo e rimborsabilità per l'Italia." },
  { n: 5, title: "Le 21 Regioni", text: "Ogni Regione e Provincia autonoma inserisce il farmaco nei propri prontuari e decide dove si può prescrivere." },
  { n: 6, title: "Il paziente", text: "Il medico può prescrivere la terapia nei centri autorizzati. Qui spesso nascono i ritardi: Percorso Chiaro aiuta in quest'ultimo miglio." },
];

export const OFFICIAL_SOURCES = [
  { name: "ClinicalTrials.gov (registro pubblico degli studi clinici, NIH USA)", url: "https://clinicaltrials.gov" },
  { name: "CTIS - Registro europeo degli studi clinici (EMA)", url: "https://euclinicaltrials.eu" },
  { name: "AIFA - Agenzia Italiana del Farmaco", url: "https://www.aifa.gov.it" },
  { name: "Ministero della Salute", url: "https://www.salute.gov.it" },
  { name: "OpenStreetMap (mappe)", url: "https://www.openstreetmap.org" },
];

export function distanceKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export function ageToText(age) {
  if (!age) return null;
  return age
    .replace(/Years?/i, "anni")
    .replace(/Months?/i, "mesi")
    .replace(/Weeks?/i, "settimane")
    .replace(/Days?/i, "giorni");
}

export function sexToText(sex) {
  if (sex === "FEMALE") return "Solo donne";
  if (sex === "MALE") return "Solo uomini";
  return "Donne e uomini";
}

// Quanto uno studio riguarda davvero la condizione scelta:
// 0 = è il tema principale, 1 = è una delle condizioni, 2 = non compare.
export function relevance(study, condition) {
  const re = condition.match;
  if (!re) return 0;
  const conds = study.conditions || [];
  if (re.test(study.title || "") || (conds[0] && re.test(conds[0]))) return 0;
  if (conds.some((c) => re.test(c))) return 1;
  return 2;
}

// Prima gli studi che cercano partecipanti.
export const STATUS_RANK = { RECRUITING: 0, NOT_YET_RECRUITING: 1, ENROLLING_BY_INVITATION: 2 };
