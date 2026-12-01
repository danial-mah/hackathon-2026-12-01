"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { REGIONS, distanceKm, sexToText } from "../lib/data";
import { phaseInfo, ageRange } from "./StudyCard";

const QUESTIONS = [
  "Questo studio potrebbe essere adatto alla mia situazione?",
  "Quali sono i possibili benefici e i possibili rischi per me?",
  "Come cambierebbe la mia terapia attuale se partecipassi?",
  "Quante visite servono e ogni quanto? Sono previsti rimborsi per il viaggio?",
  "Ci sono altre possibilità di cura di cui dovrei parlare con lei/lui?",
];

export default function DoctorSheet({ nctId, regionId }) {
  const [study, setStudy] = useState(null);
  const [error, setError] = useState(null);
  const [name, setName] = useState("");
  const region = REGIONS.find((r) => r.id === regionId);

  useEffect(() => {
    fetch(`/api/study/${nctId}`)
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => (ok ? setStudy(d.study) : setError(d.error)))
      .catch(() => setError("Errore di rete"));
  }, [nctId]);

  if (error) return <div className="notice" role="alert">{error} <Link href="/">Torna alla ricerca</Link></div>;
  if (!study) return <div className="loader" role="status">Preparo la scheda…</div>;

  const ph = phaseInfo(study.phases);
  const sites = study.sites
    .filter((s) => s.lat != null)
    .map((s) => ({ ...s, km: region ? distanceKm(region, { lat: s.lat, lon: s.lon }) : null }))
    .sort((a, b) => (a.km ?? 0) - (b.km ?? 0))
    .slice(0, 5);
  const today = new Date().toLocaleDateString("it-IT");

  return (
    <>
      <div className="no-print">
        <p><Link href="/">← Torna ai risultati</Link></p>
        <div className="notice">
          Stampa questa scheda o mostrala dal telefono alla prossima visita. Puoi aggiungere il tuo nome (resta solo su questo dispositivo).
        </div>
        <label htmlFor="nome">Il tuo nome (facoltativo)</label>
        <br />
        <input id="nome" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Es. Maria Rossi" />
        <div className="btn-row" style={{ marginBottom: 18 }}>
          <button className="btn" type="button" onClick={() => window.print()}>🖨 Stampa / salva PDF</button>
        </div>
      </div>

      <article className="sheet">
        <p className="small" style={{ margin: 0 }}>Percorso Chiaro · Scheda informativa per la visita · {today}</p>
        <h1>Vorrei parlare con lei di questo studio clinico</h1>
        {name && <p><b>Paziente:</b> {name}</p>}

        <h2>Lo studio</h2>
        <p><b>Codice:</b> {study.nctId} (registro pubblico ClinicalTrials.gov)</p>
        <p><b>Titolo originale:</b> {study.title}</p>
        <p><b>Condizione:</b> {study.conditions.join(", ")}</p>
        <p><b>Fase:</b> {ph.short} — {ph.text}</p>
        <p><b>Chi può partecipare (indicativo):</b> {ageRange(study)} · {sexToText(study.sex)}</p>
        {study.url && <p><b>Scheda ufficiale:</b> {study.url}</p>}

        {sites.length > 0 && (
          <>
            <h2>Centri in Italia{region ? ` più vicini a ${region.city}` : ""}</h2>
            <ul>
              {sites.map((s, i) => (
                <li key={i}>{s.facility}, {s.city}{s.km != null ? ` — circa ${s.km} km` : ""}</li>
              ))}
            </ul>
          </>
        )}

        <h2>Le mie domande</h2>
        {QUESTIONS.map((q) => <div key={q} className="q">☐ {q}</div>)}

        <h2>Appunti della visita</h2>
        <div className="lines"><div /><div /><div /><div /></div>

        <p className="small" style={{ marginTop: 20 }}>
          Questa scheda contiene solo informazioni pubbliche e non è un consiglio medico. La scelta di partecipare
          a uno studio va presa insieme al medico. I criteri completi di partecipazione sono sul registro ufficiale.
        </p>
      </article>
    </>
  );
}
