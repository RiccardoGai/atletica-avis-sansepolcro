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
  const [{stagione, classifica, chiusa, anni}, albo] = await Promise.all([granPrix(anno), leggi<VoceAlbo[]>(qAlboDoro, {}, [])])
  if (anno && !stagione) notFound()

  const p = {...PARAMETRI_BASE, ...stagione?.parametri}
  const categorie = stagione?.categorie?.length ? stagione.categorie : categorieBase
  const titolo = stagione ? `Gran Prix ${stagione.anno}` : 'Gran Prix'
  const sotto = chiusa ? 'Classifica finale della stagione.' : 'Un punto per ogni chilometro di gara. Classifica aggiornata dalle gare comunicate.'
  const precedente = anni.find((a) => stagione && a < stagione.anno)

  return (
    <>
      <Copertina briciole={[{href: '/', label: 'Home'}, {label: titolo}]} titolo={titolo} sotto={sotto} foto="/foto/gran-prix.jpg" />
      <div className="contenitore flex flex-wrap gap-12 pt-14">
        <div className="min-w-0 flex-[1_1_640px]">
          {anni.length > 1 ? (
            <nav aria-label="Stagioni" className="mb-7 flex flex-wrap gap-2">
              {anni.map((a) => (
                <Link key={a} href={a === anni[0] ? '/gran-prix' : `/gran-prix/${a}`} className="scheda" aria-current={a === stagione?.anno ? 'page' : undefined}>
                  {a}
                </Link>
              ))}
            </nav>
          ) : null}
          <ClassificaGranPrix classifica={classifica} categorie={categorie.map((c) => ({codice: c.codice, nome: c.nome}))} />
          {!classifica.length && precedente ? (
            <p className="mt-4">
              <Link href={`/gran-prix/${precedente}`} className="bottone bottone--bordo">
                Classifica finale {precedente}
              </Link>
            </p>
          ) : null}

          {stagione?.regolamento?.length ? (
            <section className="articolo mt-16 max-w-190">
              <span className="nastro">Regolamento</span>
              <h2 className="display mt-3.5 text-[48px]">
                Regolamento {stagione.anno}
              </h2>
              <Testo valore={stagione.regolamento} />
            </section>
          ) : null}
        </div>

        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          <div className="pannello pannello--blu">
            <span className="nastro nastro--bianco">In breve</span>
            <h2 className="display mt-3.5 mb-2.5 text-[44px]">
              Come si fanno i punti
            </h2>
            <ul className="m-0 list-disc pl-4.5 text-[15px] leading-[1.8]">
              <li>1 punto per chilometro (fino a ,5 per difetto)</li>
              <li>
                Triathlon: sprint {p.triathlonSprint}, olimpico {p.triathlonOlimpico}, 70.3 {p.triathlon703}, Ironman {p.ironman}
              </li>
              <li>Gare di società (gare A): {p.puntiGaraA} punti fissi, anche a chi organizza</li>
              <li>Gare amiche (gare B): punti {p.moltiplicatoreGaraAmica === 2 ? 'raddoppiati' : `× ${p.moltiplicatoreGaraAmica}`}</li>
              <li>
                Bonus: a {p.bonusOgniGare} gare +{p.bonusPasso}, a {p.bonusOgniGare * 2} altri +{p.bonusPasso * 2}, a {p.bonusOgniGare * 3} altri +{p.bonusPasso * 3} e così via
              </li>
            </ul>
          </div>
          <div className="pannello">
            <h2 className="display mb-2.5 text-[44px]">
              Categorie
            </h2>
            <ul className="m-0 list-disc pl-4.5 leading-[1.9]">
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
          <h2 id="albo" className="display sezione__titolo mb-6">
            Albo d’oro
          </h2>
          <div className="overflow-x-auto rounded-raggio border border-bordo bg-white">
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
