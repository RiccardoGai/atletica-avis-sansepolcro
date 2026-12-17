import {calcolaClassifica, type RigaClassifica, type SchedaGP} from './granprix'
import {qAnniGranPrix, qSchedeStagione, qStagione, type Stagione} from './queries'
import {leggi} from './sanity'

export type DatiGranPrix = {
  stagione: Stagione | null
  classifica: RigaClassifica[]
  /** true quando la stagione è finita (dopo la data di fine): la classifica è quella finale */
  chiusa: boolean
  anni: number[]
}

export async function anniGranPrix(): Promise<number[]> {
  return leggi<number[]>(qAnniGranPrix, {}, [])
}

function finita(stagione: Stagione): boolean {
  if (!stagione.dataFine) return false
  return new Date(`${stagione.dataFine}T23:59:59`) < new Date()
}

/** Stagione richiesta (o la più recente) con la sua classifica calcolata dalle schede degli atleti. */
export async function granPrix(anno?: number): Promise<DatiGranPrix> {
  const anni = await anniGranPrix()
  const scelto = anno ?? anni[0]
  const vuoto = {stagione: null, classifica: [], chiusa: false, anni}
  if (!scelto) return vuoto
  const stagione = await leggi<Stagione | null>(qStagione, {anno: scelto}, null)
  if (!stagione) return vuoto
  const schede = await leggi<SchedaGP[]>(qSchedeStagione, {stagione: stagione._id}, [])
  return {stagione, classifica: calcolaClassifica(schede, stagione.parametri), chiusa: finita(stagione), anni}
}

/** Per la home: la stagione più recente che ha già una classifica. */
export async function granPrixPerHome(): Promise<DatiGranPrix> {
  const anni = await anniGranPrix()
  for (const anno of anni.slice(0, 2)) {
    const dati = await granPrix(anno)
    if (dati.classifica.length) return dati
  }
  return anni.length ? granPrix(anni[0]) : {stagione: null, classifica: [], chiusa: false, anni}
}
