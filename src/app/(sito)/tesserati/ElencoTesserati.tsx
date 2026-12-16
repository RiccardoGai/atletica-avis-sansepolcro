'use client'

import {useMemo, useState} from 'react'
import {gruppoDaCategoria, sigla, type Gruppo} from '@/lib/tesserati'
import type {AtletaElenco} from '@/lib/queries'

const gruppi: {id: Gruppo | 'tutti'; nome: string}[] = [
  {id: 'tutti', nome: 'Tutti'},
  {id: 'giovanili', nome: 'Giovanili'},
  {id: 'assoluti', nome: 'Assoluti'},
  {id: 'master', nome: 'Master'},
]

export function ElencoTesserati({atleti}: {atleti: AtletaElenco[]}) {
  const [gruppo, setGruppo] = useState<Gruppo | 'tutti'>('tutti')
  const [cerca, setCerca] = useState('')

  const visibili = useMemo(() => {
    const q = cerca.trim().toLowerCase()
    return atleti.filter((a) => {
      if (gruppo !== 'tutti' && gruppoDaCategoria(a.categoriaFidal) !== gruppo) return false
      if (q && !`${a.cognome} ${a.nome} ${a.categoriaFidal ?? ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [atleti, gruppo, cerca])

  return (
    <>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-end', justifyContent: 'space-between'}}>
        <div style={{flex: '1 1 320px', maxWidth: 560}}>
          <label htmlFor="cerca" className="etichetta">
            Cerca un atleta
          </label>
          <input id="cerca" type="search" className="cerca" placeholder="Cognome, nome o categoria" value={cerca} onChange={(e) => setCerca(e.target.value)} />
        </div>
        <div role="group" aria-label="Filtra per gruppo" className="schede">
          {gruppi.map((g) => (
            <button key={g.id} type="button" className="scheda" style={{minHeight: 54}} aria-pressed={gruppo === g.id} onClick={() => setGruppo(g.id)}>
              {g.nome}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="display" style={{margin: '30px 0 14px', fontSize: 34, color: 'var(--azione)'}}>
        {visibili.length === 1 ? '1 atleta' : `${visibili.length} atleti`}
      </p>

      {visibili.length ? (
        <ul className="atleti">
          {visibili.map((a) => (
            <li key={a._id} className="atleta">
              <span className="display atleta__sigla" aria-hidden="true">
                {sigla(a.cognome, a.nome)}
              </span>
              <span className="display atleta__nome">
                {a.cognome} {a.nome}
              </span>
              {a.categoriaFidal ? <span className="nastro nastro--notte">{a.categoriaFidal}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="vuoto">
          <p className="display" style={{fontSize: 40, margin: 0}}>
            {atleti.length ? 'Nessun atleta trovato' : 'Elenco in arrivo'}
          </p>
          <p style={{margin: '8px 0 0'}}>{atleti.length ? 'Prova con un altro nome o scegli “Tutti”.' : 'L’elenco dei tesserati verrà pubblicato a breve.'}</p>
        </div>
      )}
    </>
  )
}
