/**
 * Updates the members in Sanity by reading the club's public page on the FIDAL website.
 *
 *   npm run members                dry run: shows what would change, writes nothing
 *   npm run members -- --apply     writes to Sanity (same as npm run members:write)
 *
 * Uses the Sanity login of whoever runs it (npx sanity login): no stored token.
 * - new members: created;
 * - existing ones: name, FIDAL category, Gran Prix category and year updated;
 * - no longer listed: marked "not a member" (not deleted, so the Gran Prix stays valid).
 * Only touches athletes created by this script (id "atleta-…"): those added by hand in the Studio are left alone.
 * Also removes the old "sezione" field, no longer in the schema.
 * The birth year is only used to compute the Gran Prix category and is never saved.
 * Output messages are in Italian: they are read by whoever updates the members.
 */
import { getCliClient } from 'sanity/cli'
import { athleteId, FIDAL_PAGE_URL, granPrixCategory, parseFidalPage } from '../src/lib/fidal'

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

const apply = process.argv.includes('--apply')
const season = new Date().getFullYear()

async function main() {
  const response = await fetch(FIDAL_PAGE_URL, {
    headers: { 'user-agent': 'Mozilla/5.0 (aggiornamento tesserati Atletica Avis Sansepolcro)' },
  })
  if (!response.ok) throw new Error(`La pagina FIDAL ha risposto ${response.status}.`)
  const rows = parseFidalPage(await response.text())
  if (rows.length < 10) {
    throw new Error(
      `Trovati solo ${rows.length} atleti nella pagina FIDAL: forse la pagina è cambiata. Non scrivo niente.`,
    )
  }

  const client = getCliClient({ apiVersion: '2026-12-01' })
  const existing = await client.fetch<StoredAthlete[]>(
    `*[_type == "atleta" && string::startsWith(_id, "atleta-")]{_id, cognome, nome, categoriaFidal, categoriaGranPrix, anno, attivo, sezione}`,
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

  const printList = (title: string, items: string[]) =>
    console.log(`\n${title}: ${items.length}${items.length ? `\n  ${items.join('\n  ')}` : ''}`)
  console.log(`Pagina FIDAL: ${rows.length} atleti. In Sanity: ${existing.length} atleti creati da questo script.`)
  printList('Nuovi', added)
  printList('Aggiornati', updated)
  printList('Non più nell’elenco FIDAL (segnati come non tesserati)', left)

  if (!added.length && !updated.length && !left.length) {
    console.log('\nNiente da cambiare.')
    return
  }
  if (!apply) {
    console.log('\nProva: non ho scritto niente. Per scrivere in Sanity: npm run members:write')
    return
  }
  await tx.commit()
  console.log('\nFatto: Sanity aggiornato. Il sito mostra i cambi entro 5 minuti.')
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
