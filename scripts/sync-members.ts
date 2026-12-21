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
import { createClient } from 'next-sanity'
import { getCliClient } from 'sanity/cli'
import { prepareMemberSync } from '../src/lib/memberSync'
import { apiVersion } from '../src/sanity/env'

async function main() {
  const apply = process.argv.includes('--apply')
  const { projectId, dataset, token } = getCliClient({ apiVersion }).config()
  const { sourceCount, existingCount, added, updated, left, changed, commit } = await prepareMemberSync(
    createClient({ projectId, dataset, token, apiVersion, useCdn: false, perspective: 'published' }),
  )

  const printList = (title: string, items: string[]) =>
    console.log(`\n${title}: ${items.length}${items.length ? `\n  ${items.join('\n  ')}` : ''}`)
  console.log(`Pagina FIDAL: ${sourceCount} atleti. In Sanity: ${existingCount} atleti creati da questo script.`)
  printList('Nuovi', added)
  printList('Aggiornati', updated)
  printList('Non più nell’elenco FIDAL (segnati come non tesserati)', left)

  if (!changed) {
    console.log('\nNiente da cambiare.')
    return
  }
  if (!apply) {
    console.log('\nProva: non ho scritto niente. Per scrivere in Sanity: npm run members:write')
    return
  }
  await commit()
  console.log('\nFatto: Sanity aggiornato. Il sito mostra i cambi entro 5 minuti.')
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
