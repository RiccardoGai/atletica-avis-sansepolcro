import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GranPrixStandings } from '@/app/(site)/gran-prix/GranPrixStandings'
import { PageHero } from './PageHero'
import { RichText } from './RichText'
import { granPrix } from '@/lib/granPrixData'
import { qHallOfFame, type HallOfFameEntry } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

/** Gran Prix page for one season; without a year it shows the latest. */
export async function GranPrixPage({ year }: { year?: number }) {
  const [{ season, params: p, standings, closed, years }, hallOfFame] = await Promise.all([
    granPrix(year),
    fetchSanity<HallOfFameEntry[]>(qHallOfFame, {}, []),
  ])
  if (year && !season) notFound()

  const categories = season?.categories ?? []
  const title = season ? `Gran Prix ${season.year}` : 'Gran Prix'
  const subtitle = closed
    ? 'Classifica finale della stagione.'
    : 'Un punto per ogni chilometro di gara. Classifica aggiornata dalle gare comunicate.'
  const previousYear = years.find((y) => season && y < season.year)

  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: title }]}
        title={title}
        subtitle={subtitle}
        photo="/foto/gran-prix.jpg"
      />
      <div className="wrap flex flex-wrap gap-12 pt-6 md:pt-10">
        <div className="min-w-0 flex-[1_1_640px]">
          {years.length > 1 ? (
            <nav aria-label="Stagioni" className="mb-4 flex flex-wrap gap-2">
              {years.map((y) => (
                <Link
                  key={y}
                  href={y === years[0] ? '/gran-prix' : `/gran-prix/${y}`}
                  className="tab"
                  aria-current={y === season?.year ? 'page' : undefined}
                >
                  {y}
                </Link>
              ))}
            </nav>
          ) : null}
          {standings.length ? (
            <GranPrixStandings
              standings={standings}
              categories={categories.map((c) => ({ code: c.code, name: c.name }))}
            />
          ) : (
            <div className="panel">
              <h2 className="display text-[32px]">
                {season && !p ? 'Classifica non disponibile' : 'In attesa delle prime gare'}
              </h2>
              <p>
                {season && !p
                  ? `Mancano i valori dei punti per la stagione ${season.year}.`
                  : `La classifica ${season?.year ?? ''} sarà disponibile dopo l’inserimento dei primi risultati.`}
              </p>
              {previousYear ? (
                <Link href={`/gran-prix/${previousYear}`} className="button button--solid">
                  Vedi classifica {previousYear} →
                </Link>
              ) : null}
            </div>
          )}

          {season?.rules?.length ? (
            <section className="rich-text mt-16 max-w-190">
              <span className="ribbon">Regolamento</span>
              <h2 className="display mt-3.5 text-[48px]">Regolamento {season.year}</h2>
              <RichText value={season.rules} />
            </section>
          ) : null}
        </div>

        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          {p ? (
            <div className="panel panel--blue">
              <span className="ribbon ribbon--white">In breve</span>
              <h2 className="display mt-3.5 mb-2.5 text-[44px]">Come si fanno i punti</h2>
              <ul className="m-0 list-disc pl-4.5 text-[15px] leading-[1.8]">
                <li>1 punto per chilometro (fino a ,5 per difetto)</li>
                {p.triathlon ? (
                  <li>
                    Triathlon: sprint {p.triathlon.sprint}, olimpico {p.triathlon.olympic}, 70.3 {p.triathlon.half},
                    Ironman {p.triathlon.ironman}
                  </li>
                ) : null}
                <li>Gare di società (gare A): {p.clubRacePoints} punti fissi, anche a chi organizza</li>
                <li>
                  Gare amiche (gare B): punti{' '}
                  {p.friendlyRaceMultiplier === 2 ? 'raddoppiati' : `× ${p.friendlyRaceMultiplier}`}
                </li>
                <li>
                  Bonus: a {p.bonusEvery} gare +{p.bonusStep}, a {p.bonusEvery * 2} altri +{p.bonusStep * 2}, a{' '}
                  {p.bonusEvery * 3} altri +{p.bonusStep * 3} e così via
                </li>
              </ul>
            </div>
          ) : null}
          {categories.length ? (
            <div className="panel">
              <h2 className="display mb-2.5 text-[44px]">Categorie</h2>
              <ul className="m-0 list-disc pl-4.5 leading-[1.9]">
                {categories.map((c) => (
                  <li key={c.code}>
                    <strong>{c.code}</strong> {c.name}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {hallOfFame.length ? (
        <section className="section wrap" aria-labelledby="albo">
          <span className="ribbon">Dal {hallOfFame[hallOfFame.length - 1].year}</span>
          <h2 id="albo" className="display section__title mb-6">
            Albo d’oro
          </h2>
          <div className="overflow-x-auto rounded-box border border-line bg-white">
            <table className="hall-of-fame">
              <thead>
                <tr>
                  <th scope="col">Anno</th>
                  <th scope="col">Vincitore</th>
                  <th scope="col">Vincitrice</th>
                </tr>
              </thead>
              <tbody>
                {hallOfFame.map((entry) => (
                  <tr key={entry.year}>
                    <th scope="row" className="display">
                      {entry.year}
                    </th>
                    <td>{entry.men}</td>
                    <td>{entry.women}</td>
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
