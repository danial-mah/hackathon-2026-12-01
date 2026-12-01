// Accesso al registro pubblico ClinicalTrials.gov (API v2) e
// trasformazione dei dati in una forma semplice per l'interfaccia.
// Documentazione API: https://clinicaltrials.gov/data-api/api

const BASE = "https://clinicaltrials.gov/api/v2/studies";
const OPEN_STATUSES = ["RECRUITING", "NOT_YET_RECRUITING", "ENROLLING_BY_INVITATION"];

async function getJson(url) {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    // la risposta del registro cambia poco: cache di 1 ora lato server
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`ClinicalTrials.gov ha risposto ${res.status}`);
  return res.json();
}

export async function searchStudies(conditionQuery, pageSize = 40) {
  const params = new URLSearchParams({
    "query.cond": conditionQuery,
    "query.locn": "Italy",
    pageSize: String(pageSize),
    format: "json",
  });
  let data;
  try {
    // filtro sugli studi ancora aperti
    data = await getJson(`${BASE}?${params}&filter.overallStatus=${OPEN_STATUSES.join("|")}`);
  } catch {
    // se il filtro non viene accettato, filtriamo noi
    data = await getJson(`${BASE}?${params}`);
  }
  return (data.studies || [])
    .map(normalizeStudy)
    .filter((s) => OPEN_STATUSES.includes(s.status) && s.sites.length > 0);
}

export async function getStudy(nctId) {
  if (!/^NCT\d{8}$/.test(nctId)) throw new Error("Codice studio non valido");
  const data = await getJson(`${BASE}/${nctId}?format=json`);
  return normalizeStudy(data);
}

export function normalizeStudy(raw) {
  const p = raw?.protocolSection || {};
  const id = p.identificationModule || {};
  const status = p.statusModule || {};
  const design = p.designModule || {};
  const elig = p.eligibilityModule || {};
  const desc = p.descriptionModule || {};
  const cond = p.conditionsModule || {};
  const locs = p.contactsLocationsModule?.locations || [];

  const phases = design.phases && design.phases.length ? design.phases : ["NA"];

  // Solo i centri in Italia, con coordinate quando disponibili.
  const sites = locs
    .filter((l) => (l.country || "").toLowerCase() === "italy")
    .map((l) => ({
      facility: l.facility || "Centro di ricerca",
      city: l.city || "",
      state: l.state || "",
      status: l.status || "",
      lat: l.geoPoint?.lat ?? null,
      lon: l.geoPoint?.lon ?? null,
    }));

  return {
    nctId: id.nctId,
    title: id.briefTitle || id.officialTitle || "Studio clinico",
    status: status.overallStatus || "UNKNOWN",
    lastUpdate: status.lastUpdatePostDateStruct?.date || null,
    studyType: design.studyType || null,
    phases,
    conditions: cond.conditions || [],
    summary: desc.briefSummary || "",
    minAge: elig.minimumAge || null,
    maxAge: elig.maximumAge || null,
    sex: elig.sex || "ALL",
    healthyVolunteers: !!elig.healthyVolunteers,
    sites,
    url: id.nctId ? `https://clinicaltrials.gov/study/${id.nctId}` : null,
  };
}
