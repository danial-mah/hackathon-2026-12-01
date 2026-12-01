import { OFFICIAL_SOURCES } from "../../lib/data";

export const metadata = { title: "Fonti - Percorso Chiaro" };

export default function Fonti() {
  return (
    <>
      <h1>Fonti ufficiali e regole del progetto</h1>
      <p className="lead">Percorso Chiaro usa solo dati pubblici e aperti. Non raccoglie dati personali.</p>
      <ul>
        {OFFICIAL_SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>
      <h2>Cosa facciamo e cosa non facciamo</h2>
      <ul>
        <li>✅ Spieghiamo in parole semplici le informazioni dei registri pubblici.</li>
        <li>✅ Aiutiamo a preparare la visita con il medico.</li>
        <li>❌ Non facciamo diagnosi e non suggeriamo farmaci o terapie.</li>
        <li>❌ Non promuoviamo aziende o prodotti: il progetto è non commerciale.</li>
        <li>❌ Non salviamo dati personali: le spunte e le preferenze restano solo sul tuo dispositivo.</li>
      </ul>
    </>
  );
}
