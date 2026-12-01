"use client";

import Link from "next/link";
import SpeakButton from "./SpeakButton";
import { PHASES, STATUS, ageToText, sexToText } from "../lib/data";

export function phaseInfo(phases) {
  const key = phases.find((p) => PHASES[p]) || "NA";
  return PHASES[key];
}

export function ageRange(study) {
  const min = ageToText(study.minAge);
  const max = ageToText(study.maxAge);
  if (min && max) return `Da ${min} a ${max}`;
  if (min) return `Da ${min} in su`;
  if (max) return `Fino a ${max}`;
  return "Nessun limite indicato";
}

export function plainText(study, region) {
  const ph = phaseInfo(study.phases);
  const near = study.nearest;
  return [
    `Studio clinico sulla condizione: ${study.conditions.slice(0, 3).join(", ") || "non indicata"}.`,
    `Fase: ${ph.short}. ${ph.text}`,
    `Chi può partecipare: ${ageRange(study)}. ${sexToText(study.sex)}.`,
    near
      ? `Il centro più vicino è ${near.facility}, a ${near.city}, a circa ${near.km} chilometri da ${region.city}.`
      : "",
    "Ricorda: la decisione di partecipare va presa sempre insieme al tuo medico.",
  ].join(" ");
}

export default function StudyCard({ study, region }) {
  const st = STATUS[study.status] || { label: study.status, tone: "off" };
  const ph = phaseInfo(study.phases);
  const near = study.nearest;

  return (
    <article className="card" aria-labelledby={`t-${study.nctId}`}>
      <div className="badges">
        <span className={`badge ${st.tone}`}>{st.label}</span>
        <span className="badge info">{ph.short}</span>
        {near && <span className="badge info">📍 {near.km} km</span>}
      </div>

      <h3 id={`t-${study.nctId}`}>{study.conditions.slice(0, 3).join(" · ") || "Studio clinico"}</h3>

      <p style={{ margin: "6px 0" }}>{ph.text}</p>

      <div className="facts">
        <div className="fact">
          <b>Chi può partecipare</b>
          {ageRange(study)} · {sexToText(study.sex)}
        </div>
        <div className="fact">
          <b>Centro più vicino</b>
          {near ? `${near.facility}, ${near.city}` : "Vedi elenco centri"}
        </div>
        <div className="fact">
          <b>Centri in Italia</b>
          {study.sites.length} {study.sites.length === 1 ? "centro" : "centri"}
        </div>
      </div>

      <details>
        <summary>Titolo e descrizione originali (dal registro, in inglese)</summary>
        <p><i>{study.title}</i></p>
        <p className="small muted">{study.summary.slice(0, 700)}{study.summary.length > 700 ? "…" : ""}</p>
        <p className="small">Codice dello studio: <b>{study.nctId}</b></p>
      </details>

      <div className="btn-row">
        <SpeakButton text={plainText(study, region)} />
        <Link className="btn" href={`/scheda/${study.nctId}?regione=${region.id}`}>
          🩺 Scheda per il mio medico
        </Link>
        {study.url && (
          <a className="btn secondary" href={study.url} target="_blank" rel="noopener noreferrer">
            Registro ufficiale ↗
          </a>
        )}
      </div>
    </article>
  );
}
