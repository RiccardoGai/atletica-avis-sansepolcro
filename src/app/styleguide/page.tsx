import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import s from './styleguide.module.css'

// Site style guide (ports the "Stile" artboard of the design canvas).
// Local development only: with `next build` / in production the page answers 404.
export const metadata: Metadata = {
  title: 'Guida di stile',
  robots: { index: false, follow: false },
}

// WCAG contrast between two hex colours.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const oneDecimal = (n: number) => n.toFixed(1)
// Readable text on a swatch: white if it reaches 4.5:1, otherwise night blue.
const textOn = (background: string) => (contrast(background, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0B1F4A')

const MAIN_COLORS = [
  {
    name: 'Blu Altotevere',
    hex: '#004DBF',
    role: 'azzurro 600',
    note: 'Lo stesso blu del sito del Triathlon Altotevere. Bottoni, link, fasce.',
  },
  {
    name: 'Azzurro maglia',
    hex: '#3C78D2',
    role: 'azzurro 400',
    note: 'Vicino alle canotte. Grafica, barre, numeri grandi. Non per testo piccolo.',
  },
  { name: 'Blu notte', hex: '#0B1F4A', role: 'azzurro 900', note: 'Titoli e testi importanti. Mai come grande fondo.' },
  { name: 'Cielo', hex: '#EEF4FD', role: 'azzurro 50', note: 'Fondo delle sezioni alternate, al posto del grigio.' },
  { name: 'Bianco', hex: '#FFFFFF', role: 'neutro 0', note: 'Fondo principale. Come la maglia.' },
  {
    name: 'Rosso Avis',
    hex: '#E00018',
    role: 'solo accento',
    note: 'Solo logo, “in diretta”, avvisi. Mai fondi, mai bottoni.',
  },
]

const BLUES: [string, string][] = [
  ['50', '#EEF4FD'],
  ['100', '#D8E6FA'],
  ['200', '#B0CCF4'],
  ['300', '#7FAAEA'],
  ['400', '#3C78D2'],
  ['500', '#1F63CC'],
  ['600 ★', '#004DBF'],
  ['700', '#00378C'],
  ['800', '#062B6B'],
  ['900', '#0B1F4A'],
]
const NEUTRALS: [string, string][] = [
  ['0', '#FFFFFF'],
  ['50', '#F6F8FB'],
  ['100', '#EDF1F6'],
  ['200', '#DCE3EC'],
  ['300', '#C2CCD8'],
  ['400', '#93A1B3'],
  ['500', '#6A7A8F'],
  ['600', '#4E5D71'],
  ['700 ★', '#394657'],
]
const SERVICE_COLORS = [
  { name: 'Oro', hex: '#D9A21B', use: '1° posto' },
  { name: 'Argento', hex: '#9AA6B2', use: '2° posto' },
  { name: 'Bronzo', hex: '#B86E3C', use: '3° posto' },
  { name: 'Verde triathlon', hex: '#1E8C4B', use: 'solo successo e link al triathlon' },
  { name: 'Attenzione', hex: '#B86E00', use: 'avvisi' },
  { name: 'Errore', hex: '#C70016', use: 'campo sbagliato' },
]
const PAIRS = [
  { background: '#FFFFFF', text: '#0B1F4A', name: 'Titolo su bianco' },
  { background: '#FFFFFF', text: '#394657', name: 'Testo su bianco' },
  { background: '#EEF4FD', text: '#4E5D71', name: 'Testo secondario su cielo' },
  { background: '#004DBF', text: '#FFFFFF', name: 'Bottone / fascia blu' },
  { background: '#3C78D2', text: '#FFFFFF', name: 'Bianco su azzurro maglia' },
  { background: '#B0CCF4', text: '#0B1F4A', name: 'Testo su azzurro 200' },
  { background: '#FFFFFF', text: '#C70016', name: 'Rosso testo su bianco' },
  { background: '#0B1F4A', text: '#FFFFFF', name: 'Bianco su blu notte' },
]
const PODIUM = [
  { pos: 1, name: 'Baldi', points: 661 },
  { pos: 2, name: 'Pettinari', points: 461 },
  { pos: 3, name: 'Pacini', points: 405 },
]
const TYPE_SCALE: [string, number, string][] = [
  ['Display 120', 120, 'Avis'],
  ['H1 80', 80, 'Gran Prix 2026'],
  ['H2 56', 56, 'Ultime notizie'],
  ['H3 36', 36, 'Corricastello 2026'],
]

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className={s.section}>
      <h2 className="display">{title}</h2>
      <p className={s.note}>{note}</p>
      {children}
    </section>
  )
}

function Scale({ colors }: { colors: [string, string][] }) {
  return (
    <div className={s.scale}>
      {colors.map(([name, hex]) => (
        <div key={hex}>
          <div className={s.chip} style={{ background: hex, color: textOn(hex) }}>
            {name}
          </div>
          <div className={`${s.code} mt-1.5 text-[13px]`}>{hex}</div>
          <div className={s.small}>bianco {oneDecimal(contrast(hex, '#FFFFFF'))}</div>
        </div>
      ))}
    </div>
  )
}

export default function StyleGuide() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.brand}>Atletica Avis Sansepolcro</div>
        <h1 className="display">Guida di stile</h1>
        <p>
          Colori, caratteri e componenti del sito. Bianco e blu come la maglia e come il Triathlon Altotevere: stessa
          famiglia di colori. Rosso Avis solo come accento.
        </p>
        <span className={s.notice}>Pagina interna · visibile solo in sviluppo locale</span>
      </header>

      <main className={s.body}>
        <Section title="1 · Colori principali" note="Sei colori bastano per tutto il sito.">
          <div className={s.grid6}>
            {MAIN_COLORS.map((c) => (
              <div key={c.hex} className={s.swatch}>
                <div className={`display ${s.swatch__sample}`} style={{ background: c.hex, color: textOn(c.hex) }}>
                  {c.name}
                </div>
                <div className={s.swatch__info}>
                  <div className={s.code}>{c.hex}</div>
                  <div className={s.small}>{c.role}</div>
                  <p>
                    {c.note} Bianco sopra: {oneDecimal(contrast(c.hex, '#FFFFFF'))}:1.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="2 · Quanto usarli"
          note="Su ogni pagina: tanto bianco, azzurro per dare ritmo, blu notte per leggere, rosso quasi niente."
        >
          <div className={s.bar}>
            <div className="flex-60 bg-white text-blue-900">Bianco 60%</div>
            <div className="flex-15 bg-blue-50 text-blue-900">Cielo 15%</div>
            <div className="flex-13 bg-blue-600 text-white">Azzurro 13%</div>
            <div className="flex-10 bg-blue-900 text-white">Blu 10%</div>
            <div className="flex-2 bg-avis-red p-0" />
          </div>
          <div className={`${s.small} mt-1 text-right text-[13px]`}>Rosso 2%</div>
        </Section>

        <Section
          title="3 · Scala blu"
          note="Dal cielo al blu notte (classi Tailwind blue-50 … blue-900, es. bg-blue-600). ★ = blu condiviso con il Triathlon Altotevere. Sotto: contrasto con il bianco (serve almeno 4,5 per il testo normale)."
        >
          <Scale colors={BLUES} />
        </Section>

        <Section
          title="4 · Neutri"
          note="Grigi leggermente azzurri (classi Tailwind gray-0 … gray-700), per testi, bordi e fondi. ★ = colore del testo."
        >
          <Scale colors={NEUTRALS} />
        </Section>

        <Section title="5 · Colori di servizio" note="Solo dove servono: podio del Gran Prix e messaggi.">
          <div className={s.grid6}>
            {SERVICE_COLORS.map((c) => (
              <div key={c.hex} className={s.service}>
                <span style={{ background: c.hex }} />
                <div>
                  <div className="font-semibold text-[#151C25]">{c.name}</div>
                  <div className={`${s.code} text-[13px]`}>{c.hex}</div>
                  <div className={s.small}>{c.use}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="6 · Coppie testo e fondo"
          note="Contrasto calcolato. AA = leggibile come testo normale; “solo grande” = solo titoli da 24 px in su."
        >
          <div className={s.grid4}>
            {PAIRS.map((c) => {
              const ratio = contrast(c.background, c.text)
              return (
                <div key={c.name} className={s.pair} style={{ background: c.background, color: c.text }}>
                  <div className="display">Aa Gran Prix</div>
                  <div className="mt-1 text-[14px]">{c.name}</div>
                  <div className="mt-2 text-[13px] font-semibold">
                    {oneDecimal(ratio)}:1 · {ratio >= 4.5 ? 'AA ✓' : ratio >= 3 ? 'solo grande' : 'no'}
                  </div>
                </div>
              )
            })}
          </div>
        </Section>

        <Section
          title="7 · Caratteri"
          note="Bebas Neue (.display) per titoli e numeri, sempre maiuscolo. Poppins per tutto il resto."
        >
          <div className={s.two}>
            <div>
              {TYPE_SCALE.map(([name, px, text]) => (
                <div key={name} className={s.row}>
                  <span>{name}</span>
                  <span className="display" style={{ fontSize: px }}>
                    {text}
                  </span>
                </div>
              ))}
              <div className={`${s.row} border-b-0`}>
                <span>Numero 64</span>
                <span className="display text-[64px] text-action">661</span>
              </div>
            </div>
            <div>
              <div className={s.item}>
                <div className={`${s.small} text-[13px]`}>Occhiello · .eyebrow</div>
                <div className="eyebrow">Settore giovanile</div>
              </div>
              <div className={s.item}>
                <div className={`${s.small} text-[13px]`}>Attacco · .lead · Poppins 500 · 22</div>
                <div className="text-[22px] leading-normal font-medium text-heading">
                  Il Gran Prix è la classifica sociale dei nostri atleti.
                </div>
              </div>
              <div className={s.item}>
                <div className={`${s.small} text-[13px]`}>Testo · Poppins 400 · 17 · interlinea 1,7</div>
                <div className="text-[17px] leading-[1.7]">
                  Una gara da 10 km vale 10 punti. Le gare di società valgono 50 punti, anche per chi le organizza.
                </div>
              </div>
              <div className={`${s.item} border-b-0`}>
                <div className={`${s.small} text-[13px]`}>Didascalia · .caption · Poppins 400 · 13</div>
                <div className={`${s.small} text-[13px]`}>Foto: autore da confermare</div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          title="8 · Componenti"
          note="Classi reali del sito (componenti in globals.css). Angoli 4 px, niente ombre, niente sfumature."
        >
          <div className={s.three}>
            <div className={s.panel}>
              <div className={`${s.small} text-[13px]`}>Bottoni · .button--solid / --outline / --ghost</div>
              <span className="button button--solid">Iscriviti</span>
              <span className="button button--outline">Conosci la squadra</span>
              <span className="button button--ghost">Tutte le notizie →</span>
              <div className={`${s.small} mt-2.5 text-[13px]`}>Nastri · .ribbon / --night / --white</div>
              <div className={s.inline}>
                <span className="ribbon">Gran Prix 2026</span>
                <span className="ribbon ribbon--night">Notizie</span>
                <span className="ribbon ribbon--white">Su azzurro</span>
              </div>
              <div className={`${s.small} mt-2.5 text-[13px]`}>Etichette</div>
              <div className={s.inline}>
                <span className={s.tag}>SM50</span>
                <span className={s.tag}>SF45</span>
                <span className={`${s.tag} bg-avis-red text-white`}>In diretta</span>
              </div>
            </div>

            <div className="news-card">
              <div className="news-card__photo">
                <Image src="/foto/gran-prix.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="news-card__body">
                <div className="news-card__date">30 novembre 2026</div>
                <h3 className="display">Gran Prix Atletica Avis Sansepolcro 2026</h3>
                <p className="news-card__summary">Card notizia · .news-card</p>
              </div>
            </div>

            <div>
              <div className={`${s.small} mb-2 text-[13px]`}>Classifica · .standings__row</div>
              <ol className="standings">
                {PODIUM.map((r) => (
                  <li key={r.pos}>
                    <details className={`standings__row standings__row--${r.pos}`}>
                      <summary className="standings__head">
                        <span className="display standings__pos">{r.pos}</span>
                        <span className="standings__name">
                          <span className="display">{r.name}</span>
                          <span className="standings__bar" aria-hidden="true">
                            <span style={{ width: `${Math.round((r.points / PODIUM[0].points) * 100)}%` }} />
                          </span>
                        </span>
                        <span className="display standings__points">{r.points}</span>
                      </summary>
                    </details>
                  </li>
                ))}
              </ol>
              <div className="mt-5.5">
                <label htmlFor="sg-search" className="field-label">
                  Cerca un atleta
                </label>
                <input id="sg-search" type="search" className="search-input" placeholder="Cognome, nome o categoria" />
              </div>
            </div>
          </div>
        </Section>

        <section className={s.section}>
          <div className={`${s.two} gap-6`}>
            <div className={`${s.rules} bg-blue-50`}>
              <h3 className="display">Sì</h3>
              <ul>
                <li>Foto vere e grandi, il colore lo danno loro</li>
                <li>Bianco come fondo, cielo per alternare le sezioni</li>
                <li>Blu Altotevere per bottoni e fasce, così i due siti sembrano fratelli</li>
                <li>Blu notte per titoli e testi</li>
              </ul>
            </div>
            <div className={`${s.rules} bg-gray-50`}>
              <h3 className="display">No</h3>
              <ul>
                <li>Fondi grandi rossi o neri</li>
                <li>Azzurro pastello (#6EC1EC): troppo “caramella”</li>
                <li>Verde come colore principale: è del triathlon</li>
                <li>Sfumature, ombre, bagliori</li>
                <li>Rosso sui bottoni: si confonde con gli errori</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
