import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ClassificaGranPrix} from '@/app/(sito)/gran-prix/ClassificaGranPrix'
import {Copertina} from './Copertina'
import {Testo} from './Testo'
import {granPrix} from '@/lib/datiGranPrix'
import {PARAMETRI_BASE} from '@/lib/granprix'
import {qAlboDoro, type VoceAlbo} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

const categorieBase = [
  {codice: 'A', nome: 'Categoria A'},
  {codice: 'B', nome: 'Categoria B'},
  {codice: 'C', nome: 'Categoria C'},
  {codice: 'D', nome: 'Donne'},
]

/** Pagina del Gran Prix per una stagione; senza anno mostra la più recente. */
export async function PaginaGranPrix({anno}: {anno?: number}) {
  const [{stagione, classifica, gare, finale, anni}, albo] = await Promise.all([granPrix(anno), leggi<VoceAlbo[]>(qAlboDoro, {}, [])])
  if (anno && !stagione) notFound()

  const p = {...PARAMETRI_BASE, ...stagione?.parametri}
  const categorie = stagione?.categorie?.length ? stagione.categorie : categorieBase
  const titolo = stagione ? `Gran Prix ${stagione.anno}` : 'Gran Prix'
  const sotto = finale
    ? 'Classifica finale della stagione.'
    : `Un punto per ogni chilometro di gara.${gare ? ` ${gare} gare in classifica.` : ''}`
  const precedente = anni.find((a) => stagione && a < stagione.anno)

  return (
    <>
      <Copertina briciole={[{href: '/', label: 'Home'}, {label: titolo}]} titolo={titolo} sotto={sotto} foto="/foto/gran-prix.jpg" />
      <div className="contenitore colonne" style={{paddingTop: 56}}>
        <div className="colonne__principale">
          {anni.length > 1 ? (
            <nav aria-label="Stagioni" className="schede" style={{marginBottom: 28}}>
              {anni.map((a) => (
                <Link key={a} href={a === anni[0] ? '/gran-prix' : `/gran-prix/${a}`} className="scheda" aria-current={a === stagione?.anno ? 'page' : undefined} style={a === stagione?.anno ? {background: 'var(--azione)', color: '#fff', display: 'inline-flex', alignItems: 'center'} : {display: 'inline-flex', alignItems: 'center'}}>
                  {a}
                </Link>
              ))}
            </nav>
          ) : null}
          <ClassificaGranPrix classifica={classifica} categorie={categorie.map((c) => ({codice: c.codice, nome: c.nome}))} />
          {!classifica.length && precedente ? (
            <p style={{marginTop: 16}}>
              <Link href={`/gran-prix/${precedente}`} className="bottone bottone--bordo">
                Classifica finale {precedente}
              </Link>
            </p>
          ) : null}

          {stagione?.regolamento?.length ? (
            <section className="articolo" style={{marginTop: 64, maxWidth: 760}}>
              <span className="nastro">Regolamento</span>
              <h2 className="display" style={{fontSize: 48, marginTop: 14}}>
                Regolamento {stagione.anno}
              </h2>
              <Testo valore={stagione.regolamento} />
            </section>
          ) : null}
        </div>

        <aside className="colonne__lato">
          <div className="pannello pannello--blu">
            <span className="nastro nastro--bianco">In breve</span>
            <h2 className="display" style={{fontSize: 44, margin: '14px 0 10px'}}>
              Come si fanno i punti
            </h2>
            <ul style={{margin: 0, paddingLeft: 18, fontSize: 15, lineHeight: 1.8}}>
              <li>1 punto per chilometro (fino a ,5 per difetto)</li>
              <li>
                Triathlon: sprint {p.triathlonSprint}, olimpico {p.triathlonOlimpico}, 70.3 {p.triathlon703}, Ironman {p.ironman}
              </li>
              <li>Gare di società (gare A): +{p.bonusGaraA} punti, anche a chi organizza</li>
              <li>Gare amiche (gare B): punti {p.moltiplicatoreGaraAmica === 2 ? 'raddoppiati' : `× ${p.moltiplicatoreGaraAmica}`}</li>
              <li>
                Bonus: a {p.bonusOgniGare} gare +{p.bonusPasso}, a {p.bonusOgniGare * 2} altri +{p.bonusPasso * 2}, a {p.bonusOgniGare * 3} altri +{p.bonusPasso * 3} e così via
              </li>
            </ul>
          </div>
          <div className="pannello">
            <h2 className="display" style={{fontSize: 44, marginBottom: 10}}>
              Categorie
            </h2>
            <ul style={{margin: 0, paddingLeft: 18, lineHeight: 1.9}}>
              {categorie.map((c) => (
                <li key={c.codice}>
                  <strong>{c.codice}</strong> {c.nome}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {albo.length ? (
        <section className="sezione contenitore" aria-labelledby="albo">
          <span className="nastro">Dal {albo[albo.length - 1].anno}</span>
          <h2 id="albo" className="display sezione__titolo" style={{marginBottom: 24}}>
            Albo d’oro
          </h2>
          <div style={{overflowX: 'auto', background: '#fff', borderRadius: 4, border: '1px solid var(--bordo)'}}>
            <table className="albo">
              <thead>
                <tr>
                  <th scope="col">Anno</th>
                  <th scope="col">Vincitore</th>
                  <th scope="col">Vincitrice</th>
                </tr>
              </thead>
              <tbody>
                {albo.map((v) => (
                  <tr key={v.anno}>
                    <th scope="row" className="display">
                      {v.anno}
                    </th>
                    <td>{v.uomini}</td>
                    <td>{v.donne}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </>
  )
}
