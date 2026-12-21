'use client'

import { useMemo, useState } from 'react'
import { groupFromCategory, initials, type MemberGroup } from '@/lib/members'
import type { Member } from '@/lib/queries'

type Filter = MemberGroup | 'all'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Tutti' },
  { id: 'youth', label: 'Giovanili' },
  { id: 'senior', label: 'Assoluti' },
  { id: 'masters', label: 'Master' },
]

export function MemberList({ members }: { members: Member[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return members.filter((m) => {
      if (filter !== 'all' && groupFromCategory(m.fidalCategory) !== filter) return false
      if (q && !`${m.lastName} ${m.firstName} ${m.fidalCategory ?? ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [members, filter, search])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-140 flex-[1_1_320px]">
          <label htmlFor="search" className="field-label">
            Cerca un atleta
          </label>
          <input
            id="search"
            type="search"
            className="search-input"
            placeholder="Cognome, nome o categoria"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div role="group" aria-label="Filtra per gruppo" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="tab md:min-h-13.5"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="display mt-7.5 mb-3.5 text-[34px] text-action">
        {visible.length === 1 ? '1 atleta' : `${visible.length} atleti`}
      </p>

      {visible.length ? (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((m) => (
            <li
              key={m._id}
              className="flex items-center gap-4 rounded-box border-l-5 border-action bg-white px-4.5 py-3.5"
            >
              <span
                className="display flex h-12 flex-[0_0_48px] items-center justify-center rounded-full bg-action text-[24px] text-white"
                aria-hidden="true"
              >
                {initials(m.lastName, m.firstName)}
              </span>
              <span className="display min-w-0 flex-1 text-[30px]">
                {m.lastName} {m.firstName}
              </span>
              {m.fidalCategory ? <span className="ribbon ribbon--night">{m.fidalCategory}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p className="display m-0 text-[40px]">{members.length ? 'Nessun atleta trovato' : 'Elenco in arrivo'}</p>
          <p className="mt-2 mb-0">
            {members.length
              ? 'Prova con un altro nome o scegli “Tutti”.'
              : 'L’elenco dei tesserati verrà pubblicato a breve.'}
          </p>
        </div>
      )}
    </>
  )
}
