'use client'

import { useState } from 'react'
import { categoryStandings, describeRace, fullName, type StandingsRow } from '@/lib/granPrix'

type Props = {
  standings: StandingsRow[]
  categories: { code: string; name: string }[]
}

const dayFormat = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', timeZone: 'Europe/Rome' })
const shortDate = (d?: string | null) => (d ? dayFormat.format(new Date(`${d}T12:00:00`)) : '')

export function GranPrixStandings({ standings, categories }: Props) {
  const [selected, setSelected] = useState('overall')
  const tabs = [
    { code: 'overall', label: 'Assoluti', title: 'Classifica assoluta' },
    ...categories.map((c) => ({
      code: c.code,
      label: c.code === 'D' ? 'Donne' : `Cat. ${c.code}`,
      title: c.code === 'D' ? 'Categoria D · donne' : `Categoria ${c.code} · ${c.name.toLowerCase()}`,
    })),
  ]
  const rows = selected === 'overall' ? standings : categoryStandings(standings, selected)
  const maxPoints = rows[0]?.points || 1
  const title = tabs.find((t) => t.code === selected)?.title ?? ''

  return (
    <>
      <div role="group" aria-label="Scegli la classifica" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.code}
            type="button"
            className="tab"
            aria-pressed={t.code === selected}
            title={t.title}
            onClick={() => setSelected(t.code)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <h2 className="display mt-5 mb-1.5 text-[clamp(34px,4vw,46px)]" aria-live="polite">
        {title}
      </h2>
      {rows.length ? (
        <p className="mt-0 mb-4 text-[14px] text-gray-600">Apri un atleta per vedere gare e punti.</p>
      ) : null}
      {rows.length ? (
        <ol className="standings">
          {rows.map((r) => (
            <li key={r.athlete._id}>
              <details className={`standings__row${r.position <= 3 ? ` standings__row--${r.position}` : ''}`}>
                <summary className="standings__head">
                  <span className="display standings__pos">{r.position}</span>
                  <span className="standings__name">
                    <span className="display">{fullName(r.athlete)}</span>
                    <span className="standings__races">
                      {r.races === 1 ? '1 gara' : `${r.races} gare`}
                      {r.bonus ? ` · bonus ${r.bonus}` : ''}
                    </span>
                    <span className="standings__bar" aria-hidden="true">
                      <span style={{ width: `${Math.round((r.points / maxPoints) * 100)}%` }} />
                    </span>
                  </span>
                  <span className="display standings__points">
                    {r.points}
                    <span className="sr-only"> punti</span>
                  </span>
                  <svg
                    className="standings__arrow"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <div className="standings__details">
                  <table>
                    <caption className="sr-only">Gare di {fullName(r.athlete)}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Gara</th>
                        <th scope="col">Tipo</th>
                        <th scope="col" className="text-right">
                          Punti
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {r.details.map((race, i) => (
                        <tr key={race._key ?? i}>
                          <th scope="row">
                            {race.race}
                            {race.date ? <span className="standings__date"> {shortDate(race.date)}</span> : null}
                          </th>
                          <td>{describeRace(race)}</td>
                          <td className="text-right">{race.points}</td>
                        </tr>
                      ))}
                      {r.bonus ? (
                        <tr>
                          <th scope="row">Bonus per numero di gare</th>
                          <td>{r.races} gare</td>
                          <td className="text-right">{r.bonus}</td>
                        </tr>
                      ) : null}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row" colSpan={2}>
                          Totale
                        </th>
                        <td className="text-right">{r.points}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </details>
            </li>
          ))}
        </ol>
      ) : (
        <div className="empty-state">
          <p className="display m-0 text-[40px]">Classifica non ancora disponibile</p>
          <p className="mt-2 mb-0">Compare appena vengono inserite le prime gare della stagione.</p>
        </div>
      )}
    </>
  )
}
