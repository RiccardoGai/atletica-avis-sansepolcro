/**
 * Aggiorna i tesserati in Sanity leggendo la pagina pubblica della società sul sito FIDAL.
 *
 *   npm run tesserati               prova: mostra cosa cambierebbe, non scrive niente
 *   npm run tesserati -- --applica  scrive in Sanity
 *
 * Usa il login di Sanity di chi lo lancia (npx sanity login): nessun token salvato.
 * - nuovi tesserati: creati;
 * - già presenti: aggiornati nome, categoria FIDAL, categoria Gran Prix e anno;
 * - non più nell'elenco: segnati "non tesserati" (non cancellati, così il Gran Prix resta valido).
 * Tocca solo gli atleti creati da questo script (codice "atleta-…"): quelli inseriti a mano nello Studio restano come sono.
 * Toglie anche il vecchio campo "sezione", non più nello schema.
 * L'anno di nascita serve solo a calcolare la categoria del Gran Prix e non viene salvato.
 */
import {getCliClient} from 'sanity/cli'
import {categoriaGranPrix, idAtleta, leggiPaginaFidal, PAGINA_FIDAL} from '../src/lib/fidal'

type Esistente = {
  _id: string
  cognome?: string
  nome?: string
  categoriaFidal?: string
  categoriaGranPrix?: string
  anno?: number
  attivo?: boolean
  sezione?: string | null
}

const applica = process.argv.includes('--applica')
const stagione = new Date().getFullYear()

async function main() {
  const risposta = await fetch(PAGINA_FIDAL, {headers: {'user-agent': 'Mozilla/5.0 (aggiornamento tesserati Atletica Avis Sansepolcro)'}})
  if (!risposta.ok) throw new Error(`La pagina FIDAL ha risposto ${risposta.status}.`)
  const righe = leggiPaginaFidal(await risposta.text())
  if (righe.length < 10) {
    throw new Error(`Trovati solo ${righe.length} atleti nella pagina FIDAL: forse la pagina è cambiata. Non scrivo niente.`)
  }

  const client = getCliClient({apiVersion: '2026-12-01'})
  const esistenti = await client.fetch<Esistente[]>(
    `*[_type == "atleta" && string::startsWith(_id, "atleta-")]{_id, cognome, nome, categoriaFidal, categoriaGranPrix, anno, attivo, sezione}`,
  )
  const perId = new Map(esistenti.map((e) => [e._id, e]))
  const visti = new Set<string>()
  const tx = client.transaction()
  const nuovi: string[] = []
  const aggiornati: string[] = []
  const usciti: string[] = []

  for (const r of righe) {
    const _id = idAtleta(r.cognome, r.nome)
    if (visti.has(_id)) continue
    visti.add(_id)
    const gp = categoriaGranPrix(r.categoria, r.anno)
    const dati = {cognome: r.cognome, nome: r.nome, categoriaFidal: r.categoria, anno: stagione, attivo: true, ...(gp ? {categoriaGranPrix: gp} : {})}
    const prima = perId.get(_id)
    const nome = `${r.cognome} ${r.nome} (${r.categoria})`
    if (!prima) {
      tx.createIfNotExists({_id, _type: 'atleta', ...dati})
      nuovi.push(nome)
      continue
    }
    const cambia =
      prima.cognome !== dati.cognome ||
      prima.nome !== dati.nome ||
      prima.categoriaFidal !== dati.categoriaFidal ||
      prima.anno !== dati.anno ||
      prima.attivo === false ||
      prima.sezione != null ||
      (gp !== null && prima.categoriaGranPrix !== gp)
    if (cambia) {
      tx.patch(_id, (p) => p.set(dati).unset(['sezione']))
      aggiornati.push(`${nome}${prima.categoriaFidal && prima.categoriaFidal !== r.categoria ? `, prima ${prima.categoriaFidal}` : ''}`)
    }
  }

  for (const e of esistenti) {
    if (visti.has(e._id) || e.attivo === false) continue
    tx.patch(e._id, (p) => p.set({attivo: false}).unset(['sezione']))
    usciti.push(`${e.cognome ?? ''} ${e.nome ?? ''}`.trim())
  }

  const elenco = (titolo: string, voci: string[]) => console.log(`\n${titolo}: ${voci.length}${voci.length ? `\n  ${voci.join('\n  ')}` : ''}`)
  console.log(`Pagina FIDAL: ${righe.length} atleti. In Sanity: ${esistenti.length} atleti creati da questo script.`)
  elenco('Nuovi', nuovi)
  elenco('Aggiornati', aggiornati)
  elenco('Non più nell’elenco FIDAL (segnati come non tesserati)', usciti)

  if (!nuovi.length && !aggiornati.length && !usciti.length) {
    console.log('\nNiente da cambiare.')
    return
  }
  if (!applica) {
    console.log('\nProva: non ho scritto niente. Per scrivere in Sanity: npm run tesserati -- --applica')
    return
  }
  await tx.commit()
  console.log('\nFatto: Sanity aggiornato. Il sito mostra i cambi entro 5 minuti.')
}

main().catch((errore) => {
  console.error(errore instanceof Error ? errore.message : errore)
  process.exitCode = 1
})
