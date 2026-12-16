'use client'

import {useState} from 'react'
import {classificaCategoria, nomeCompleto, type RigaClassifica} from '@/lib/granprix'

type Props = {
  classifica: RigaClassifica[]
  categorie: {codice: string; nome: string}[]
}

export function ClassificaGranPrix({classifica, categorie}: Props) {
  const [scelta, setScelta] = useState('assoluti')
  const schede = [{codice: 'assoluti', nome: 'Assoluti'}, ...categorie]
  const righe = scelta === 'assoluti' ? classifica : classificaCategoria(classifica, scelta)
  const massimo = righe[0]?.punti || 1
  const titolo = schede.find((s) => s.codice === scelta)?.nome ?? ''

  return (
    <>
      <div role="group" aria-label="Scegli la classifica" className="schede">
        {schede.map((s) => (
          <button key={s.codice} type="button" className="scheda" aria-pressed={s.codice === scelta} onClick={() => setScelta(s.codice)}>
            {s.nome}
          </button>
        ))}
      </div>
      <h2 className="display" style={{fontSize: 56, margin: '30px 0 16px'}} aria-live="polite">
        {scelta === 'assoluti' ? 'Classifica assoluta' : titolo}
      </h2>
      {righe.length ? (
        <ol className="classifica" style={{listStyle: 'none', margin: 0, padding: 0}}>
          {righe.map((r) => (
            <li key={r.atleta._id} className={`classifica__riga${r.posizione <= 3 ? ` classifica__riga--${r.posizione}` : ''}`}>
              <span className="display classifica__pos">{r.posizione}</span>
              <div className="classifica__nome">
                <div className="display">{nomeCompleto(r.atleta)}</div>
                <div className="classifica__gare">{r.gare === 1 ? '1 gara' : `${r.gare} gare`}</div>
                <div className="classifica__barra" aria-hidden="true">
                  <span style={{width: `${Math.round((r.punti / massimo) * 100)}%`}} />
                </div>
              </div>
              <span className="display classifica__punti">
                {r.punti}
                <span className="sr-only"> punti</span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="vuoto">
          <p className="display" style={{fontSize: 40, margin: 0}}>
            Classifica non ancora disponibile
          </p>
          <p style={{margin: '8px 0 0'}}>Compare appena vengono inserite le gare della stagione.</p>
        </div>
      )}
    </>
  )
}
