'use client'

import {useState} from 'react'
import {classificaCategoria, descriviRiga, nomeCompleto, type RigaClassifica} from '@/lib/granprix'

type Props = {
  classifica: RigaClassifica[]
  categorie: {codice: string; nome: string}[]
}

const giorno = new Intl.DateTimeFormat('it-IT', {day: 'numeric', month: 'short', timeZone: 'Europe/Rome'})
const data = (d?: string | null) => (d ? giorno.format(new Date(`${d}T12:00:00`)) : '')

export function ClassificaGranPrix({classifica, categorie}: Props) {
  const [scelta, setScelta] = useState('assoluti')
  const schede = [
    {codice: 'assoluti', nome: 'Assoluti', titolo: 'Classifica assoluta'},
    ...categorie.map((c) => ({
      codice: c.codice,
      nome: c.codice === 'D' ? 'Donne' : `Cat. ${c.codice}`,
      titolo: c.codice === 'D' ? 'Categoria D · donne' : `Categoria ${c.codice} · ${c.nome.toLowerCase()}`,
    })),
  ]
  const righe = scelta === 'assoluti' ? classifica : classificaCategoria(classifica, scelta)
  const massimo = righe[0]?.punti || 1
  const titolo = schede.find((s) => s.codice === scelta)?.titolo ?? ''

  return (
    <>
      <div role="group" aria-label="Scegli la classifica" className="schede">
        {schede.map((s) => (
          <button key={s.codice} type="button" className="scheda" aria-pressed={s.codice === scelta} title={s.titolo} onClick={() => setScelta(s.codice)}>
            {s.nome}
          </button>
        ))}
      </div>
      <h2 className="display" style={{fontSize: 56, margin: '30px 0 6px'}} aria-live="polite">
        {titolo}
      </h2>
      {righe.length ? <p style={{margin: '0 0 16px', fontSize: 14, color: 'var(--grigio-600)'}}>Apri un atleta per vedere gare e punti.</p> : null}
      {righe.length ? (
        <ol className="classifica" style={{listStyle: 'none', margin: 0, padding: 0}}>
          {righe.map((r) => (
            <li key={r.atleta._id}>
              <details className={`classifica__riga${r.posizione <= 3 ? ` classifica__riga--${r.posizione}` : ''}`}>
                <summary className="classifica__testa">
                  <span className="display classifica__pos">{r.posizione}</span>
                  <span className="classifica__nome">
                    <span className="display" style={{display: 'block'}}>
                      {nomeCompleto(r.atleta)}
                    </span>
                    <span className="classifica__gare">
                      {r.gare === 1 ? '1 gara' : `${r.gare} gare`}
                      {r.bonus ? ` · bonus ${r.bonus}` : ''}
                    </span>
                    <span className="classifica__barra" aria-hidden="true">
                      <span style={{width: `${Math.round((r.punti / massimo) * 100)}%`}} />
                    </span>
                  </span>
                  <span className="display classifica__punti">
                    {r.punti}
                    <span className="sr-only"> punti</span>
                  </span>
                  <svg className="classifica__freccia" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <div className="classifica__dettaglio">
                  <table>
                    <caption className="sr-only">Gare di {nomeCompleto(r.atleta)}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Gara</th>
                        <th scope="col">Tipo</th>
                        <th scope="col" style={{textAlign: 'right'}}>
                          Punti
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {r.dettaglio.map((g, i) => (
                        <tr key={g._key ?? i}>
                          <th scope="row">
                            {g.gara}
                            {g.data ? <span className="classifica__data"> {data(g.data)}</span> : null}
                          </th>
                          <td>{descriviRiga(g)}</td>
                          <td style={{textAlign: 'right'}}>{g.punti}</td>
                        </tr>
                      ))}
                      {r.bonus ? (
                        <tr>
                          <th scope="row">Bonus per numero di gare</th>
                          <td>{r.gare} gare</td>
                          <td style={{textAlign: 'right'}}>{r.bonus}</td>
                        </tr>
                      ) : null}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row" colSpan={2}>
                          Totale
                        </th>
                        <td style={{textAlign: 'right'}}>{r.punti}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </details>
            </li>
          ))}
        </ol>
      ) : (
        <div className="vuoto">
          <p className="display" style={{fontSize: 40, margin: 0}}>
            Classifica non ancora disponibile
          </p>
          <p style={{margin: '8px 0 0'}}>Compare appena vengono inserite le prime gare della stagione.</p>
        </div>
      )}
    </>
  )
}
