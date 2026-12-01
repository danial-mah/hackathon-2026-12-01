# Percorso Chiaro

**Studi clinici e percorso di cura spiegati in parole semplici.**
Beautiful Hack 2026 · Hackathon "Cure più veloci e sicure" · Challenge **Ultimo Miglio – la cura a portata di mano**

## Il problema
Tra l'approvazione di una nuova terapia e il paziente c'è un percorso lungo e frammentato (EMA → AIFA → 21 sistemi sanitari regionali → centro autorizzato). Molti pazienti non sanno che esistono studi clinici aperti per la loro condizione, le informazioni sono tecniche e in inglese, e chi vive lontano dai grandi centri fa più fatica.

## La soluzione
Una web app accessibile che, con **due domande** (condizione e regione):
1. **Trova gli studi clinici aperti in Italia** dal registro pubblico ClinicalTrials.gov e li spiega in italiano semplice (fase, chi può partecipare, stato).
2. **Mostra i centri su una mappa**, ordinati per distanza dal capoluogo della propria regione.
3. Crea una **Scheda per il medico** stampabile, con le domande da fare alla visita (la decisione resta sempre al medico).
4. Offre un **aiuto pratico**: checklist di documenti, rinnovi e viaggi per chi si cura lontano da casa, con promemoria da aggiungere al calendario (.ics).
5. Spiega le **6 tappe** di una nuova cura, dalla ricerca al paziente.

**Accessibilità:** testo ingrandibile (A / A+ / A++), alto contrasto, lettura ad alta voce (sintesi vocale del browser), linguaggio semplice, nessuna registrazione, navigazione da tastiera.

## Regole rispettate
- Non commerciale (licenza CC BY-NC 4.0), nessun marchio o promozione di prodotti.
- Solo **fonti ufficiali e dati pubblici**.
- **Non diagnostica**: affianca medico e farmacista, non li sostituisce. Non suggerisce farmaci o terapie.
- Nessun dato personale raccolto: le preferenze restano sul dispositivo dell'utente.

## Tecnologia
- **Next.js 15 + React 19** (App Router), CSS senza framework
- **API ClinicalTrials.gov v2** tramite route server (`/api/studies`, `/api/study/[id]`) con cache di 1 ora
- **Copia locale di riserva** (`data/snapshot.json`) se la rete non risponde
- **Leaflet + OpenStreetMap** per la mappa (nessuna chiave)
- **Web Speech API** per la lettura ad alta voce
- Distanze calcolate con la formula di Haversine

## Avvio
```bash
npm install
npm run snapshot   # facoltativo: salva una copia dei dati per la demo offline
npm run dev        # http://localhost:3000
```

## Fonti
- ClinicalTrials.gov – https://clinicaltrials.gov
- CTIS, registro europeo degli studi clinici (EMA) – https://euclinicaltrials.eu
- AIFA – https://www.aifa.gov.it
- Ministero della Salute – https://www.salute.gov.it
- OpenStreetMap – https://www.openstreetmap.org

## Team
Team Tor Vergata: Danial Mahmoody, Mahyar Emami, Kuhyar Saeedi, Davoud Jokar

## Licenza
Creative Commons Attribuzione – Non commerciale 4.0 Internazionale (CC BY-NC 4.0). Vedi `LICENSE`.
