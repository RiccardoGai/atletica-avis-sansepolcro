import type {Metadata} from 'next'
import Image from 'next/image'
import {notFound} from 'next/navigation'
import s from './styleguide.module.css'

// Guida di stile del sito (porta l'artboard "Stile" del canvas di design).
// Solo in sviluppo locale: con `next build` / in produzione la pagina risponde 404.
export const metadata: Metadata = {
  title: 'Guida di stile',
  robots: {index: false, follow: false},
}

// Contrasto WCAG tra due colori esadecimali.
function luminanza(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrasto(a: string, b: string) {
  const [x, y] = [luminanza(a), luminanza(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const uno = (n: number) => n.toFixed(1)
// Testo leggibile sopra un tassello: bianco se regge 4,5:1, altrimenti blu notte.
const sopra = (fondo: string) => (contrasto(fondo, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0B1F4A')

const PRINCIPALI = [
  {nome: 'Blu Altotevere', hex: '#004DBF', ruolo: 'azzurro 600', nota: 'Lo stesso blu del sito del Triathlon Altotevere. Bottoni, link, fasce.'},
  {nome: 'Azzurro maglia', hex: '#3C78D2', ruolo: 'azzurro 400', nota: 'Vicino alle canotte. Grafica, barre, numeri grandi. Non per testo piccolo.'},
  {nome: 'Blu notte', hex: '#0B1F4A', ruolo: 'azzurro 900', nota: 'Titoli e testi importanti. Mai come grande fondo.'},
  {nome: 'Cielo', hex: '#EEF4FD', ruolo: 'azzurro 50', nota: 'Fondo delle sezioni alternate, al posto del grigio.'},
  {nome: 'Bianco', hex: '#FFFFFF', ruolo: 'neutro 0', nota: 'Fondo principale. Come la maglia.'},
  {nome: 'Rosso Avis', hex: '#E00018', ruolo: 'solo accento', nota: 'Solo logo, “in diretta”, avvisi. Mai fondi, mai bottoni.'},
]

const BLU: [string, string][] = [
  ['50', '#EEF4FD'], ['100', '#D8E6FA'], ['200', '#B0CCF4'], ['300', '#7FAAEA'], ['400', '#3C78D2'], ['500', '#1F63CC'],
  ['600 ★', '#004DBF'], ['700', '#00378C'], ['800', '#062B6B'], ['900', '#0B1F4A'],
]
const NEUTRI: [string, string][] = [
  ['0', '#FFFFFF'], ['50', '#F6F8FB'], ['100', '#EDF1F6'], ['200', '#DCE3EC'], ['300', '#C2CCD8'],
  ['400', '#93A1B3'], ['500', '#6A7A8F'], ['600', '#4E5D71'], ['700 ★', '#394657'],
]
const SERVIZIO = [
  {nome: 'Oro', hex: '#D9A21B', uso: '1° posto'},
  {nome: 'Argento', hex: '#9AA6B2', uso: '2° posto'},
  {nome: 'Bronzo', hex: '#B86E3C', uso: '3° posto'},
  {nome: 'Verde triathlon', hex: '#1E8C4B', uso: 'solo successo e link al triathlon'},
  {nome: 'Attenzione', hex: '#B86E00', uso: 'avvisi'},
  {nome: 'Errore', hex: '#C70016', uso: 'campo sbagliato'},
]
const COPPIE = [
  {fondo: '#FFFFFF', testo: '#0B1F4A', nome: 'Titolo su bianco'},
  {fondo: '#FFFFFF', testo: '#394657', nome: 'Testo su bianco'},
  {fondo: '#EEF4FD', testo: '#4E5D71', nome: 'Testo secondario su cielo'},
  {fondo: '#004DBF', testo: '#FFFFFF', nome: 'Bottone / fascia blu'},
  {fondo: '#3C78D2', testo: '#FFFFFF', nome: 'Bianco su azzurro maglia'},
  {fondo: '#B0CCF4', testo: '#0B1F4A', nome: 'Testo su azzurro 200'},
  {fondo: '#FFFFFF', testo: '#C70016', nome: 'Rosso testo su bianco'},
  {fondo: '#0B1F4A', testo: '#FFFFFF', nome: 'Bianco su blu notte'},
]
const PODIO = [
  {pos: 1, nome: 'Baldi', punti: 661},
  {pos: 2, nome: 'Pettinari', punti: 461},
  {pos: 3, nome: 'Pacini', punti: 405},
]

function Sezione({titolo, nota, children}: {titolo: string; nota: string; children: React.ReactNode}) {
  return (
    <section className={s.sezione}>
      <h2 className="display">{titolo}</h2>
      <p className={s.nota}>{nota}</p>
      {children}
    </section>
  )
}

function Scala({colori}: {colori: [string, string][]}) {
  return (
    <div className={s.scala}>
      {colori.map(([nome, hex]) => (
        <div key={hex}>
          <div className={s.tassello} style={{background: hex, color: sopra(hex)}}>
            {nome}
          </div>
          <div className={s.codice} style={{marginTop: 6, fontSize: 13}}>
            {hex}
          </div>
          <div className={s.piccolo}>bianco {uno(contrasto(hex, '#FFFFFF'))}</div>
        </div>
      ))}
    </div>
  )
}

export default function GuidaDiStile() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <div className={s.pagina}>
      <header className={s.testata}>
        <div className={s.marchio}>Atletica Avis Sansepolcro</div>
        <h1 className="display">Guida di stile</h1>
        <p>
          Colori, caratteri e componenti del sito. Bianco e blu come la maglia e come il Triathlon Altotevere: stessa
          famiglia di colori. Rosso Avis solo come accento.
        </p>
        <span className={s.avviso}>Pagina interna · visibile solo in sviluppo locale</span>
      </header>

      <main className={s.corpo}>
        <Sezione titolo="1 · Colori principali" nota="Sei colori bastano per tutto il sito.">
          <div className={s.griglia6}>
            {PRINCIPALI.map((c) => (
              <div key={c.hex} className={s.colore}>
                <div className={`display ${s.colore__campione}`} style={{background: c.hex, color: sopra(c.hex)}}>
                  {c.nome}
                </div>
                <div className={s.colore__info}>
                  <div className={s.codice}>{c.hex}</div>
                  <div className={s.piccolo}>{c.ruolo}</div>
                  <p>
                    {c.nota} Bianco sopra: {uno(contrasto(c.hex, '#FFFFFF'))}:1.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Sezione>

        <Sezione titolo="2 · Quanto usarli" nota="Su ogni pagina: tanto bianco, azzurro per dare ritmo, blu notte per leggere, rosso quasi niente.">
          <div className={s.barra}>
            <div style={{flex: 60, background: '#FFFFFF', color: '#0B1F4A'}}>Bianco 60%</div>
            <div style={{flex: 15, background: '#EEF4FD', color: '#0B1F4A'}}>Cielo 15%</div>
            <div style={{flex: 13, background: '#004DBF', color: '#FFFFFF'}}>Azzurro 13%</div>
            <div style={{flex: 10, background: '#0B1F4A', color: '#FFFFFF'}}>Blu 10%</div>
            <div style={{flex: 2, background: '#E00018', padding: 0}} />
          </div>
          <div className={s.piccolo} style={{textAlign: 'right', fontSize: 13, marginTop: 4}}>
            Rosso 2%
          </div>
        </Sezione>

        <Sezione
          titolo="3 · Scala blu"
          nota="Dal cielo al blu notte (variabili --blu-50 … --blu-900). ★ = blu condiviso con il Triathlon Altotevere. Sotto: contrasto con il bianco (serve almeno 4,5 per il testo normale)."
        >
          <Scala colori={BLU} />
        </Sezione>

        <Sezione titolo="4 · Neutri" nota="Grigi leggermente azzurri (--grigio-0 … --grigio-700), per testi, bordi e fondi. ★ = colore del testo.">
          <Scala colori={NEUTRI} />
        </Sezione>

        <Sezione titolo="5 · Colori di servizio" nota="Solo dove servono: podio del Gran Prix e messaggi.">
          <div className={s.griglia6}>
            {SERVIZIO.map((c) => (
              <div key={c.hex} className={s.servizio}>
                <span style={{background: c.hex}} />
                <div>
                  <div style={{fontWeight: 600, color: '#151C25'}}>{c.nome}</div>
                  <div className={s.codice} style={{fontSize: 13}}>
                    {c.hex}
                  </div>
                  <div className={s.piccolo}>{c.uso}</div>
                </div>
              </div>
            ))}
          </div>
        </Sezione>

        <Sezione titolo="6 · Coppie testo e fondo" nota="Contrasto calcolato. AA = leggibile come testo normale; “solo grande” = solo titoli da 24 px in su.">
          <div className={s.griglia4}>
            {COPPIE.map((c) => {
              const r = contrasto(c.fondo, c.testo)
              return (
                <div key={c.nome} className={s.coppia} style={{background: c.fondo, color: c.testo}}>
                  <div className="display">Aa Gran Prix</div>
                  <div style={{fontSize: 14, marginTop: 4}}>{c.nome}</div>
                  <div style={{fontSize: 13, marginTop: 8, fontWeight: 600}}>
                    {uno(r)}:1 · {r >= 4.5 ? 'AA ✓' : r >= 3 ? 'solo grande' : 'no'}
                  </div>
                </div>
              )
            })}
          </div>
        </Sezione>

        <Sezione titolo="7 · Caratteri" nota="Bebas Neue (.display) per titoli e numeri, sempre maiuscolo. Poppins per tutto il resto.">
          <div className={s.due}>
            <div>
              {[
                ['Display 120', 120, 'Avis'],
                ['H1 80', 80, 'Gran Prix 2026'],
                ['H2 56', 56, 'Ultime notizie'],
                ['H3 36', 36, 'Corricastello 2026'],
              ].map(([nome, px, testo]) => (
                <div key={nome} className={s.riga}>
                  <span>{nome}</span>
                  <span className="display" style={{fontSize: px}}>
                    {testo}
                  </span>
                </div>
              ))}
              <div className={s.riga} style={{borderBottom: 0}}>
                <span>Numero 64</span>
                <span className="display" style={{fontSize: 64, color: 'var(--azione)'}}>
                  661
                </span>
              </div>
            </div>
            <div>
              <div className={s.voce}>
                <div className={s.piccolo} style={{fontSize: 13}}>
                  Occhiello · .occhiello
                </div>
                <div className="occhiello">Settore giovanile</div>
              </div>
              <div className={s.voce}>
                <div className={s.piccolo} style={{fontSize: 13}}>
                  Attacco · Poppins 500 · 22
                </div>
                <div style={{fontWeight: 500, fontSize: 22, lineHeight: 1.5, color: 'var(--titoli)'}}>
                  Il Gran Prix è la classifica sociale dei nostri atleti.
                </div>
              </div>
              <div className={s.voce}>
                <div className={s.piccolo} style={{fontSize: 13}}>
                  Testo · Poppins 400 · 17 · interlinea 1,7
                </div>
                <div style={{fontSize: 17, lineHeight: 1.7}}>
                  Una gara da 10 km vale 10 punti. Le gare di società valgono 50 punti, anche per chi le organizza.
                </div>
              </div>
              <div className={s.voce} style={{borderBottom: 0}}>
                <div className={s.piccolo} style={{fontSize: 13}}>
                  Didascalia · Poppins 400 · 13
                </div>
                <div className={s.piccolo} style={{fontSize: 13}}>
                  Foto: autore da confermare
                </div>
              </div>
            </div>
          </div>
        </Sezione>

        <Sezione titolo="8 · Componenti" nota="Classi reali del sito (globals.css). Angoli 4 px, niente ombre, niente sfumature.">
          <div className={s.tre}>
            <div className={s.pannello}>
              <div className={s.piccolo} style={{fontSize: 13}}>
                Bottoni · .bottone--pieno / --bordo / --trasparente
              </div>
              <span className="bottone bottone--pieno">Iscriviti</span>
              <span className="bottone bottone--bordo">Conosci la squadra</span>
              <span className="bottone bottone--trasparente">Tutte le notizie →</span>
              <div className={s.piccolo} style={{fontSize: 13, marginTop: 10}}>
                Nastri · .nastro / --notte / --bianco
              </div>
              <div className={s.fila}>
                <span className="nastro">Gran Prix 2026</span>
                <span className="nastro nastro--notte">Notizie</span>
                <span className="nastro nastro--bianco">Su azzurro</span>
              </div>
              <div className={s.piccolo} style={{fontSize: 13, marginTop: 10}}>
                Etichette
              </div>
              <div className={s.fila}>
                <span className={s.tag}>SM50</span>
                <span className={s.tag}>SF45</span>
                <span className={s.tag} style={{background: 'var(--rosso-avis)', color: '#fff'}}>
                  In diretta
                </span>
              </div>
            </div>

            <div className="notizia">
              <div className="notizia__foto">
                <Image src="/foto/gran-prix.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="notizia__testo">
                <div className="notizia__data">30 novembre 2026</div>
                <h3 className="display">Gran Prix Atletica Avis Sansepolcro 2026</h3>
                <p className="notizia__sommario">Card notizia · .notizia</p>
              </div>
            </div>

            <div>
              <div className={s.piccolo} style={{fontSize: 13, marginBottom: 8}}>
                Classifica · .classifica__riga
              </div>
              <ol className="classifica" style={{listStyle: 'none', margin: 0, padding: 0}}>
                {PODIO.map((r) => (
                  <li key={r.pos}>
                    <details className={`classifica__riga classifica__riga--${r.pos}`}>
                      <summary className="classifica__testa">
                        <span className="display classifica__pos">{r.pos}</span>
                        <span className="classifica__nome">
                          <span className="display" style={{display: 'block'}}>
                            {r.nome}
                          </span>
                          <span className="classifica__barra" aria-hidden="true">
                            <span style={{width: `${Math.round((r.punti / PODIO[0].punti) * 100)}%`}} />
                          </span>
                        </span>
                        <span className="display classifica__punti">{r.punti}</span>
                      </summary>
                    </details>
                  </li>
                ))}
              </ol>
              <div style={{marginTop: 22}}>
                <label htmlFor="sg-cerca" className="etichetta">
                  Cerca un atleta
                </label>
                <input id="sg-cerca" type="search" className="cerca" placeholder="Cognome, nome o categoria" />
              </div>
            </div>
          </div>
        </Sezione>

        <section className={s.sezione}>
          <div className={s.due} style={{gap: 24}}>
            <div className={s.regole} style={{background: 'var(--blu-50)'}}>
              <h3 className="display">Sì</h3>
              <ul>
                <li>Foto vere e grandi, il colore lo danno loro</li>
                <li>Bianco come fondo, cielo per alternare le sezioni</li>
                <li>Blu Altotevere per bottoni e fasce, così i due siti sembrano fratelli</li>
                <li>Blu notte per titoli e testi</li>
              </ul>
            </div>
            <div className={s.regole} style={{background: 'var(--grigio-50)'}}>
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
