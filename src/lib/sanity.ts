import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from '@/sanity/env'

/** Client di sola lettura. Il dataset è pubblico: nessun token qui. */
export const client = createClient({projectId, dataset, apiVersion, useCdn: true, perspective: 'published'})

/** Ogni quanti secondi il sito rilegge i contenuti da Sanity. */
export const AGGIORNAMENTO = 300

/**
 * Legge da Sanity. Se Sanity non risponde restituisce `vuoto`,
 * così la pagina si vede lo stesso e si aggiorna al giro dopo.
 */
export async function leggi<T>(query: string, params: Record<string, unknown>, vuoto: T): Promise<T> {
  try {
    const dati = await client.fetch<T>(query, params, {next: {revalidate: AGGIORNAMENTO}})
    return dati ?? vuoto
  } catch (errore) {
    console.error('Sanity non risponde:', errore instanceof Error ? errore.message : errore)
    return vuoto
  }
}
