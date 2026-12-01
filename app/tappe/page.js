import { JOURNEY } from "../../lib/data";
import SpeakButton from "../../components/SpeakButton";
import Link from "next/link";

export const metadata = { title: "Come arriva una nuova cura - Percorso Chiaro" };

export default function Tappe() {
  const text = JOURNEY.map((j) => `Tappa ${j.n}: ${j.title}. ${j.text}`).join(" ");
  return (
    <>
      <h1>Come arriva una nuova cura, dalla ricerca a te</h1>
      <p className="lead">
        Un nuovo farmaco deve superare molte tappe prima di poter essere prescritto. Conoscerle aiuta a capire
        perché a volte servono anni, e cosa puoi chiedere al tuo medico nel frattempo.
      </p>
      <div className="btn-row no-print" style={{ marginBottom: 16 }}>
        <SpeakButton text={text} label="Ascolta le tappe" />
      </div>
      <ol className="journey">
        {JOURNEY.map((j) => (
          <li key={j.n} className={j.n === 6 ? "highlight" : ""}>
            <span className="n" aria-hidden="true">{j.n}</span>
            <div>
              <h3>{j.title}</h3>
              <p style={{ margin: 0 }}>{j.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2>Cos&apos;è uno studio clinico?</h2>
      <p>
        È una ricerca in cui una nuova terapia viene provata su persone volontarie, seguendo regole molto severe e
        con l&apos;approvazione di un comitato etico. Partecipare è sempre una scelta libera: puoi ritirarti in
        qualsiasi momento. Prima di entrare ricevi tutte le informazioni e firmi un consenso.
      </p>
      <div className="notice">
        Vuoi sapere se ci sono studi aperti per la tua condizione? <Link href="/">Cerca gli studi vicino a te</Link>.
      </div>
    </>
  );
}
