import type { SanityClient } from 'next-sanity'
import { athleteId, FIDAL_PAGE_URL, granPrixCategory, parseFidalPage } from './fidal'

/** Athlete document as stored in Sanity (Italian field names). */
type StoredAthlete = {
  _id: string
  cognome?: string
  nome?: string
  categoriaFidal?: string
  categoriaGranPrix?: string
  anno?: number
  attivo?: boolean
  sezione?: string | null
}

// Build the transaction without writing so the CLI can preview the same changes.
export async function prepareMemberSync(client: SanityClient) {
  const season = new Date().getFullYear()
  const response = await fetch(FIDAL_PAGE_URL, {
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
    headers: { 'user-agent': 'Mozilla/5.0 (aggiornamento tesserati Atletica Avis Sansepolcro)' },
  })
  if (!response.ok) throw new Error(`La pagina FIDAL ha risposto ${response.status}.`)
  const rows = parseFidalPage(await response.text())
  if (rows.length < 10) {
    throw new Error(
      `Trovati solo ${rows.length} atleti nella pagina FIDAL: forse la pagina è cambiata. Non scrivo niente.`,
    )
  }

  const existing = await client.fetch<StoredAthlete[]>(
    `*[_type == "atleta" && string::startsWith(_id, "atleta-")]{_id, cognome, nome, categoriaFidal, categoriaGranPrix, anno, attivo, sezione}`,
    {},
    { cache: 'no-store' },
  )
  const byId = new Map(existing.map((e) => [e._id, e]))
  const seen = new Set<string>()
  const tx = client.transaction()
  const added: string[] = []
  const updated: string[] = []
  const left: string[] = []

  for (const r of rows) {
    const _id = athleteId(r.lastName, r.firstName)
    if (seen.has(_id)) continue
    seen.add(_id)
    const gp = granPrixCategory(r.category, r.birthYear)
    const data = {
      cognome: r.lastName,
      nome: r.firstName,
      categoriaFidal: r.category,
      anno: season,
      attivo: true,
      ...(gp ? { categoriaGranPrix: gp } : {}),
    }
    const before = byId.get(_id)
    const label = `${r.lastName} ${r.firstName} (${r.category})`
    if (!before) {
      tx.createIfNotExists({ _id, _type: 'atleta', ...data })
      added.push(label)
      continue
    }
    const changed =
      before.cognome !== data.cognome ||
      before.nome !== data.nome ||
      before.categoriaFidal !== data.categoriaFidal ||
      before.anno !== data.anno ||
      before.attivo === false ||
      before.sezione != null ||
      (gp !== null && before.categoriaGranPrix !== gp)
    if (changed) {
      tx.patch(_id, (p) => p.set(data).unset(['sezione']))
      updated.push(
        `${label}${before.categoriaFidal && before.categoriaFidal !== r.category ? `, prima ${before.categoriaFidal}` : ''}`,
      )
    }
  }

  for (const e of existing) {
    if (seen.has(e._id) || e.attivo === false) continue
    tx.patch(e._id, (p) => p.set({ attivo: false }).unset(['sezione']))
    left.push(`${e.cognome ?? ''} ${e.nome ?? ''}`.trim())
  }

  const changed = added.length + updated.length + left.length > 0
  return {
    sourceCount: rows.length,
    existingCount: existing.length,
    added,
    updated,
    left,
    changed,
    async commit() {
      if (changed) await tx.commit()
    },
  }
}
