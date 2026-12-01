import "./globals.css";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import AccessibilityBar from "../components/AccessibilityBar";

export const metadata = {
  title: "Percorso Chiaro - studi clinici e percorso di cura in parole semplici",
  description:
    "Trova gli studi clinici aperti vicino a te, capisci le tappe di una nuova terapia e preparati alla visita con il tuo medico. Dati da registri pubblici.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <a className="skip" href="#contenuto">Vai al contenuto</a>
        <header className="site">
          <div className="wrap">
            <Link href="/" className="logo">Percorso <span>Chiaro</span></Link>
            <nav className="main" aria-label="Menu principale">
              <Link href="/">Cerca studi</Link>
              <Link href="/tappe">Come arriva una cura</Link>
              <Link href="/percorso">Aiuto pratico</Link>
            </nav>
            <AccessibilityBar />
          </div>
        </header>
        <main id="contenuto">
          <div className="wrap">{children}</div>
        </main>
        <footer className="site">
          <div className="wrap small">
            <p>
              <b>Percorso Chiaro non dà consigli medici e non sostituisce il medico o il farmacista.</b>{" "}
              Le informazioni vengono da registri pubblici: parlane sempre con il tuo medico prima di qualsiasi decisione.
            </p>
            <p className="muted">
              Progetto non commerciale, realizzato al Beautiful Hack 2026 (Challenge &quot;Ultimo Miglio&quot;). Licenza CC BY-NC 4.0.
              Fonti: <Link href="/fonti">elenco delle fonti ufficiali</Link>.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
