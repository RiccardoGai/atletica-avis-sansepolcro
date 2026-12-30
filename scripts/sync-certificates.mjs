/**
 * Reads the medical certificate expiry dates from tessonline.fidal.it.
 *
 *   npm run certificates          dry run: prints only the totals, writes nothing
 *   npm run certificates:write    writes to Supabase, sends nothing
 *   npm run certificates:notify   writes to Supabase and emails the office, like the nightly job
 *
 * Needs the variables listed in .env.example. Never prints personal data.
 */
import { findPendingNotices, notifyOffice } from '../src/lib/certificateNotices.ts'
import { readCertificates, saveCertificates } from '../src/lib/tessonline.ts'

try {
  const rows = await readCertificates()
  for (const season of [...new Set(rows.map((r) => r.gestione))].sort()) {
    console.log(`Gestione ${season}: ${rows.filter((r) => r.gestione === season).length} atleti`)
  }
  console.log(`Senza data di scadenza: ${rows.filter((r) => !r.scadenza).length}`)
  console.log(
    `Con email: ${rows.filter((r) => r.email).length}, con cellulare: ${rows.filter((r) => r.cellulare).length}`,
  )
  const notices = await findPendingNotices(rows)
  const count = (type) => notices.filter((n) => n.tipo === type).length
  console.log(`Da segnalare: ${count('in_scadenza')} in scadenza, ${count('scaduto')} scaduti`)

  const notify = process.argv.includes('--notify')
  if (notify || process.argv.includes('--apply')) {
    await saveCertificates(rows)
    console.log(`\nSalvati ${rows.length} atleti su Supabase.`)
    if (notify) console.log(`Segnalati alla segreteria: ${await notifyOffice(rows)}`)
  } else {
    console.log('\nProva: non ho scritto né inviato niente.')
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
