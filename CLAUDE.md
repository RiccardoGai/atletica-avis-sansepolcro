@AGENTS.md

# Sito Atletica Avis Sansepolcro

Nuovo sito di Atletica Avis Sansepolcro ASD (atletica leggera, Sansepolcro AR), al posto del vecchio Drupal su www.atleticaavissansepolcro.it/run.
Scrivi in italiano, con parole semplici: chi legge i testi del sito e dello Studio non è tecnico.

## Stack

- Next.js 16 (App Router, `src/`), React 19, TypeScript. Leggi la nota in `AGENTS.md`: questa versione di Next cambia rispetto al solito.
- Sanity (piano gratuito) come CMS, Studio integrato su `/studio`. Progetto `xmn0962y`, dataset `production`.
- Hosting previsto: Vercel (piano Hobby). Dominio su Aruba: non toccare i record MX della posta.
- Budget zero: niente servizi a pagamento.

## Design

Design approvato in `design/` (vedi `design/README.md` per colori, caratteri, componenti e cosa evitare).
Guida di stile navigabile su `/styleguide` (src/app/styleguide): solo con `npm run dev`; in produzione risponde 404 (`notFound()` se `NODE_ENV === 'production'`).
Stile con Tailwind CSS v4 (loader `@tailwindcss/turbopack` in `next.config.ts`, niente `tailwind.config`). In `src/app/globals.css`: colori e misure in `@theme` (es. `bg-azione`, `text-blu-900`, `rounded-raggio`, `px-gutter`), poche regole di base e i componenti che si ripetono (`.display`, `.nastro`, `.bottone`, `.scheda`, `.pannello`, `.notizia`, `.classifica`, `.albo`, `.articolo` per il testo che arriva da Sanity). Il resto si scrive con le classi di Tailwind nel JSX, non con `style={{}}`.
- Niente preflight di Tailwind: lo Studio usa lo stesso layout.
- Niente `text-sm`, `text-xl`… (tolti dal tema, cambiano l'interlinea): misura esatta, es. `text-[44px]`.
- Punti di rottura min-width: `xs` 560, `sm` 640, `md` 760, `lg` 860, `xl` 1080, `menu` 1100.
Font in `src/fonts` (niente Google Fonts dal browser), da next/font come `--font-bebas` e `--font-poppins`.

## Struttura

- `src/app/(sito)/` pagine: home, `notizie`, `notizie/[slug]`, `gran-prix`, `gran-prix/[anno]`, `tesserati`, `settore-giovanile`, `tesseramento`.
- `src/components/` testata, menu, piede, copertina delle pagine, card, testo ricco, pagina Gran Prix.
- `src/lib/` dati e logica: `sanity.ts` (client di sola lettura, `leggi()` non rompe la pagina se Sanity non risponde), `queries.ts`, `granprix.ts` (calcolo puro), `datiGranPrix.ts`, `tesserati.ts`, `fidal.ts`.
- `src/sanity/schemaTypes/` schemi dello Studio. Singleton: `impostazioniSito`, `alboDoroGranPrix`.
- Gran Prix in Sanity: `stagioneGranPrix` (date, regolamento, valori dei punti) e `granPrixAtleta` (una scheda per atleta e stagione con le sue gare: nome, data, tipo, km, gara amica). Nello Studio: Gran Prix → Schede atleti per stagione. Punti, bonus e classifica li calcola il sito (`src/lib/granprix.ts`).
- `scripts/tesserati.ts` aggiorna i tesserati dalla pagina FIDAL della società.

## Comandi

- `npm run dev`, `npm run build`, `npm run lint`
- `npm test` test di `src/lib` (node --test con strip-types; i test sono `.test.mjs` che importano i `.ts`)
- `npm run tesserati` prova l'aggiornamento dei tesserati da FIDAL; `npm run tesserati -- --applica` scrive in Sanity
- Import dati: `npx sanity dataset import file.ndjson production --replace` (usa il login di `npx sanity login`)

## Regole importanti

- **Privacy**: il dataset gratuito di Sanity è pubblico. Mai date di nascita, numeri di tessera, certificati medici o altri dati personali in Sanity. Gli atleti hanno solo cognome, nome, categoria FIDAL, categoria Gran Prix, anno, attivo. Il codice del documento atleta è `atleta-<cognome>-<nome>` senza anno.
- **Tesserati**: si mostrano nome e cognome di tutti, come fa la FIDAL. Solo atletica, niente triathlon. Chi non è più tesserato ha `attivo: false` e resta nel Gran Prix.
- **Gran Prix**: 1 punto per km (fino a ,5 per difetto), triathlon sprint/duathlon 10, olimpico 20, 70.3 50, Ironman 100; gare A (Notturna, Cross sotto le Mura, Triathlon Altotevere) 50 punti fissi a chi corre e a chi organizza; gare amiche (B) punti raddoppiati; bonus a 10 gare +10, a 20 altri +20, a 30 altri +30 e così via (ogni riga della scheda conta come gara). Categorie: A nati dal 1977, B 1966–1976, C 1965 e prima, D donne. Nessun minimo di gare applicato.
- La classifica 2026 ufficiale è stata riportata nelle schede atleta (km = punti delle gare, gare A da 50): il calcolo del sito dà gli stessi totali ufficiali. Una sola struttura per tutte le stagioni. La categoria della scheda vale per quella stagione (es. Del Siena in B nel 2026).
- Niente calendario/eventi: è stato tolto.
- Mai token o chiavi nel codice o in variabili `NEXT_PUBLIC_`. `SANITY_API_WRITE_TOKEN` in `.env` serve solo a script lanciati a mano; non va su Vercel come variabile pubblica.

## Da fare

- Settore giovanile: testo (età, giorni, orari, luogo, istruttori, costi) in una Pagina con sezione "Settore giovanile".
- Consiglio direttivo, Chi siamo: da decidere.
- Logo definitivo (ora `public/logo.png` è il vecchio).
- Foto in `public/foto`: verificare consenso e autore.
- Pubblicazione su Vercel, DNS su Aruba, redirect dai vecchi indirizzi `/run/...`.
- Vecchio sito: la pagina con i dati personali dei tesserati (nodo 22) va tenuta offline; togliere `flushcache.php` dal server e cambiare la password del database.
