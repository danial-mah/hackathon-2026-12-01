"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import StudyCard from "../components/StudyCard";
import { CONDITIONS, REGIONS, distanceKm, relevance, STATUS_RANK } from "../lib/data";

const SitesMap = dynamic(() => import("../components/SitesMap"), {
  ssr: false,
  loading: () => <div className="loader">Carico la mappa…</div>,
});

export default function Home() {
  const [conditionId, setConditionId] = useState(null);
  const [regionId, setRegionId] = useState("");
  const [state, setState] = useState({ status: "idle", studies: [], source: null, error: null });

  const region = REGIONS.find((r) => r.id === regionId);
  const condition = CONDITIONS.find((c) => c.id === conditionId);

  async function search() {
    if (!condition || !region) return;
    setState({ status: "loading", studies: [], source: null, error: null });
    try {
      const res = await fetch(`/api/studies?condition=${condition.id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Errore");
      setState({ status: "done", studies: data.studies, source: data.source, savedAt: data.savedAt, error: null });
    } catch (e) {
      setState({ status: "error", studies: [], source: null, error: e.message });
    }
  }

  // Ordina gli studi per distanza del centro più vicino al capoluogo scelto.
  const ranked = useMemo(() => {
    if (!region) return [];
    return state.studies
      .map((s) => {
        const sites = s.sites
          .filter((x) => x.lat != null && x.lon != null)
          .map((x) => ({ ...x, km: distanceKm(region, { lat: x.lat, lon: x.lon }) }))
          .sort((a, b) => a.km - b.km);
        return {
          ...s,
          nearest: sites[0] || null,
          sitesWithKm: sites,
          rel: relevance(s, condition),
          statusRank: STATUS_RANK[s.status] ?? 3,
          // gli studi che provano una nuova terapia prima di quelli osservazionali
          typeRank: s.studyType === "INTERVENTIONAL" ? 0 : 1,
        };
      })
      .filter((s) => s.rel < 2)
      .sort(
        (a, b) =>
          a.rel - b.rel ||
          a.statusRank - b.statusRank ||
          a.typeRank - b.typeRank ||
          (a.nearest?.km ?? 99999) - (b.nearest?.km ?? 99999)
      );
  }, [state.studies, region, condition]);

  const mapPoints = useMemo(
    () =>
      ranked.slice(0, 15).flatMap((s) =>
        s.sitesWithKm.slice(0, 3).map((x) => ({ ...x, title: s.conditions[0] || s.nctId }))
      ),
    [ranked]
  );

  return (
    <>
      <h1>Trova gli studi clinici aperti vicino a te, spiegati in parole semplici</h1>
      <p className="lead">
        Due domande, e ti mostriamo gli studi che cercano partecipanti in Italia, i centri più vicini e
        una scheda da portare al tuo medico. Le informazioni arrivano da registri pubblici ufficiali.
      </p>

      <section className="step" aria-labelledby="s1">
        <h2 id="s1" style={{ marginTop: 0 }}><span className="step-n">1</span>Per quale condizione cerchi?</h2>
        <div className="grid-buttons">
          {CONDITIONS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="big-choice"
              aria-pressed={conditionId === c.id}
              onClick={() => setConditionId(c.id)}
            >
              <span className="emoji" aria-hidden="true">{c.emoji}</span>
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="step" aria-labelledby="s2">
        <h2 id="s2" style={{ marginTop: 0 }}><span className="step-n">2</span>In quale regione vivi?</h2>
        <label htmlFor="regione" className="muted small">Calcoliamo la distanza dal capoluogo della tua regione.</label>
        <br />
        <select id="regione" value={regionId} onChange={(e) => setRegionId(e.target.value)}>
          <option value="">Scegli la regione…</option>
          {REGIONS.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
        </select>
        <div className="btn-row">
          <button type="button" className="btn" disabled={!condition || !region || state.status === "loading"} onClick={search}>
            🔎 Mostra gli studi
          </button>
        </div>
      </section>

      {state.status === "loading" && <div className="loader" role="status">Cerco nei registri pubblici…</div>}

      {state.status === "error" && (
        <div className="notice" role="alert">
          <b>Non riesco a raggiungere il registro.</b> {state.error}
        </div>
      )}

      {state.status === "done" && (
        <section aria-labelledby="risultati">
          <h2 id="risultati">
            {ranked.length} {ranked.length === 1 ? "studio aperto" : "studi aperti"} per {condition.label.toLowerCase()} in Italia
          </h2>
          <p className="muted small">
            Fonte: ClinicalTrials.gov{state.source === "snapshot" ? ` (copia salvata il ${new Date(state.savedAt).toLocaleDateString("it-IT")})` : " (dati aggiornati)"}.
            Prima gli studi dedicati a questa condizione e che cercano partecipanti, poi i più vicini a {region.city}.
          </p>

          <div className="notice">
            <b>Prima di tutto, parlane con il tuo medico.</b> Solo il medico può dirti se uno studio è adatto a te.
            Per ogni studio puoi creare una scheda da stampare e portare alla visita.
          </div>

          {ranked.length > 0 && <SitesMap home={region} points={mapPoints} />}

          {ranked.length === 0 && (
            <p>Nessuno studio aperto trovato in questo momento. Puoi chiedere al tuo medico o al centro specialistico più vicino.</p>
          )}

          {ranked.slice(0, 15).map((s) => (
            <StudyCard key={s.nctId} study={s} region={region} />
          ))}

          <div className="notice">
            Devi spostarti in un&apos;altra città per curarti? Guarda l&apos;
            <Link href="/percorso">aiuto pratico: documenti, rinnovi e viaggi</Link>.
          </div>
        </section>
      )}

      {state.status === "idle" && (
        <section className="card">
          <h2 style={{ marginTop: 0 }}>Come funziona una nuova cura prima di arrivare a te?</h2>
          <p>Dalla ricerca al paziente ci sono 6 tappe. Te le spieghiamo in un minuto.</p>
          <Link className="btn secondary" href="/tappe">Scopri le tappe →</Link>
        </section>
      )}
    </>
  );
}
