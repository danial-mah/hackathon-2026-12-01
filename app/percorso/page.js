"use client";

import { useEffect, useState } from "react";
import SpeakButton from "../../components/SpeakButton";

const SECTIONS = [
  {
    id: "documenti",
    title: "📄 Documenti da portare alla visita",
    items: [
      "Tessera sanitaria (e documento d'identità)",
      "Richiesta del medico (impegnativa), se serve per la visita",
      "Referti ed esami recenti, lettere di dimissione",
      "Elenco di tutti i farmaci che prendi, anche integratori",
      "Recapiti del tuo medico di famiglia o specialista",
      "Le domande che vuoi fare (puoi usare la Scheda per il medico)",
    ],
  },
  {
    id: "rinnovi",
    title: "🔁 Rinnovi da non dimenticare",
    items: [
      "Piano terapeutico: controlla la data di scadenza e chiedi il rinnovo per tempo allo specialista",
      "Esenzione per patologia: verifica la scadenza con la tua ASL",
      "Ricette ripetibili: segna quando finisce la confezione",
      "Controlli periodici: prenota la prossima visita prima di uscire dal centro",
    ],
  },
  {
    id: "viaggio",
    title: "🚆 Se ti curi lontano da casa",
    items: [
      "Puoi curarti in un'altra Regione con il Servizio Sanitario Nazionale (mobilità sanitaria): chiedi alla tua ASL come funziona",
      "In alcuni casi le Regioni o le ASL prevedono rimborsi per viaggio e alloggio: chiedi alla tua ASL quali sono le regole",
      "Se partecipi a uno studio clinico, chiedi al centro se sono previsti rimborsi per le spese di viaggio",
      "Chiedi all'ospedale se ci sono case di accoglienza per pazienti e familiari",
      "Contatta un'associazione di pazienti della tua condizione: spesso aiutano con informazioni e accompagnamento",
    ],
  },
];

function load() {
  try {
    return JSON.parse(window.localStorage.getItem("pc-checklist") || "{}");
  } catch {
    return {};
  }
}

function makeIcs(title, date) {
  const d = date.replaceAll("-", "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Percorso Chiaro//IT",
    "BEGIN:VEVENT",
    `UID:${stamp}-${Math.random().toString(36).slice(2)}@percorso-chiaro`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `SUMMARY:${title.replace(/[,;\n]/g, " ")}`,
    "DESCRIPTION:Promemoria creato con Percorso Chiaro",
    "BEGIN:VALARM",
    "TRIGGER:-P7D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Promemoria tra 7 giorni",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export default function Percorso() {
  const [checked, setChecked] = useState({});
  const [what, setWhat] = useState("Rinnovo piano terapeutico");
  const [when, setWhen] = useState("");

  useEffect(() => setChecked(load()), []);

  function toggle(key) {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    try {
      window.localStorage.setItem("pc-checklist", JSON.stringify(next));
    } catch {
      /* ignora */
    }
  }

  function downloadReminder() {
    if (!when) return;
    const blob = new Blob([makeIcs(what, when)], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "promemoria-percorso-chiaro.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const allText = SECTIONS.map((s) => `${s.title.replace(/^\S+\s/, "")}. ${s.items.join(". ")}`).join(". ");

  return (
    <>
      <h1>Aiuto pratico per il percorso di cura</h1>
      <p className="lead">
        Una lista semplice per non dimenticare niente: documenti, rinnovi e viaggi. Spunta le voci man mano.
        Le regole possono cambiare da Regione a Regione: in caso di dubbio chiedi alla tua ASL.
      </p>
      <div className="btn-row no-print" style={{ marginBottom: 10 }}>
        <SpeakButton text={allText} label="Ascolta la lista" />
        <button className="btn secondary" type="button" onClick={() => window.print()}>🖨 Stampa</button>
      </div>

      {SECTIONS.map((s) => (
        <section className="card checklist" key={s.id} aria-labelledby={`h-${s.id}`}>
          <h2 id={`h-${s.id}`} style={{ marginTop: 0 }}>{s.title}</h2>
          {s.items.map((it, i) => {
            const key = `${s.id}-${i}`;
            return (
              <label key={key}>
                <input type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)} />
                <span style={{ textDecoration: checked[key] ? "line-through" : "none" }}>{it}</span>
              </label>
            );
          })}
        </section>
      ))}

      <section className="card no-print" aria-labelledby="promemoria">
        <h2 id="promemoria" style={{ marginTop: 0 }}>⏰ Crea un promemoria nel calendario</h2>
        <p className="muted small">Scarica un file da aprire con il calendario del telefono o del computer. Ti avvisa 7 giorni prima.</p>
        <label htmlFor="cosa">Cosa devi ricordare?</label>
        <input id="cosa" type="text" value={what} onChange={(e) => setWhat(e.target.value)} />
        <br /><br />
        <label htmlFor="quando">Quando scade?</label>
        <br />
        <input id="quando" type="date" value={when} onChange={(e) => setWhen(e.target.value)}
          style={{ fontSize: "1em", padding: 12, borderRadius: 10, border: "2px solid var(--line)" }} />
        <div className="btn-row">
          <button className="btn" type="button" disabled={!when} onClick={downloadReminder}>📅 Aggiungi al calendario</button>
        </div>
      </section>
    </>
  );
}
