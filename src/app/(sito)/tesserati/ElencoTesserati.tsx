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
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-140 flex-[1_1_320px]">
          <label htmlFor="cerca" className="etichetta">
            Cerca un atleta
          </label>
          <input id="cerca" type="search" className="cerca" placeholder="Cognome, nome o categoria" value={cerca} onChange={(e) => setCerca(e.target.value)} />
        </div>
        <div role="group" aria-label="Filtra per gruppo" className="flex flex-wrap gap-2">
          {gruppi.map((g) => (
            <button key={g.id} type="button" className="scheda min-h-13.5" aria-pressed={gruppo === g.id} onClick={() => setGruppo(g.id)}>
              {g.nome}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="display mt-7.5 mb-3.5 text-[34px] text-azione">
        {visibili.length === 1 ? '1 atleta' : `${visibili.length} atleti`}
      </p>

      {visibili.length ? (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {visibili.map((a) => (
            <li key={a._id} className="flex items-center gap-4 rounded-raggio border-l-5 border-azione bg-white px-4.5 py-3.5">
              <span className="display flex h-12 flex-[0_0_48px] items-center justify-center rounded-full bg-azione text-[24px] text-white" aria-hidden="true">
                {sigla(a.cognome, a.nome)}
              </span>
              <span className="display min-w-0 flex-1 text-[30px]">
                {a.cognome} {a.nome}
              </span>
              {a.categoriaFidal ? <span className="nastro nastro--notte">{a.categoriaFidal}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="vuoto">
          <p className="display m-0 text-[40px]">
            {atleti.length ? 'Nessun atleta trovato' : 'Elenco in arrivo'}
          </p>
          <p className="mt-2 mb-0">{atleti.length ? 'Prova con un altro nome o scegli “Tutti”.' : 'L’elenco dei tesserati verrà pubblicato a breve.'}</p>
        </div>
      )}
    </>
  )
}
