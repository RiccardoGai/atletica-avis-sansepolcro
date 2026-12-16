import {calcolaClassifica, classificaDaTotali, type Gara, type RigaClassifica} from './granprix'
import {qAnniGranPrix, qGareStagione, qStagione, type Stagione} from './queries'
import {leggi} from './sanity'

export type DatiGranPrix = {
  stagione: Stagione | null
  classifica: RigaClassifica[]
  gare: number
  /** true se la classifica è quella finale ripresa dal vecchio sito */
  finale: boolean
  anni: number[]
}

export async function anniGranPrix(): Promise<number[]> {
  return leggi<number[]>(qAnniGranPrix, {}, [])
}

/** Stagione richiesta (o la più recente) con la sua classifica. */
export async function granPrix(anno?: number): Promise<DatiGranPrix> {
  const anni = await anniGranPrix()
  const scelto = anno ?? anni[0]
  if (!scelto) return {stagione: null, classifica: [], gare: 0, finale: false, anni}
  const stagione = await leggi<Stagione | null>(qStagione, {anno: scelto}, null)
  if (!stagione) return {stagione: null, classifica: [], gare: 0, finale: false, anni}

  if (stagione.classificaFinale?.length) {
    const righe = stagione.classificaFinale
      .filter((r) => r.atleta?._id)
      .map((r) => ({atleta: {...r.atleta!, categoriaGranPrix: r.categoria ?? r.atleta!.categoriaGranPrix}, punti: r.punti, gare: r.gare ?? 0}))
    return {stagione, classifica: classificaDaTotali(righe), gare: 0, finale: true, anni}
  }

  const gare = await leggi<Gara[]>(qGareStagione, {stagione: stagione._id}, [])
  return {stagione, classifica: calcolaClassifica(gare, stagione.parametri), gare: gare.length, finale: false, anni}
}

/** Per la home: la stagione più recente che ha già una classifica. */
export async function granPrixPerHome(): Promise<DatiGranPrix> {
  const anni = await anniGranPrix()
  for (const anno of anni.slice(0, 2)) {
    const dati = await granPrix(anno)
    if (dati.classifica.length) return dati
  }
  return anni.length ? granPrix(anni[0]) : {stagione: null, classifica: [], gare: 0, finale: false, anni}
}
