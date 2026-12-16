/**
 * Calcolo del Gran Prix sociale.
 * Funzioni pure: nessun accesso a Sanity, così si possono provare con i test.
 *
 * Regole (dal regolamento 2026 del vecchio sito):
 * - corsa: un punto per chilometro. Fino a ,5 si arrotonda per difetto (10,5 km = 10), da ,6 per eccesso (10,6 km = 11);
 * - triathlon: sprint e duathlon 10, olimpico 20, 70.3 50, Ironman 100 (valori presi dalla stagione in Sanity);
 * - gara di società (gara A): bonus fisso (50) a chi corre e a chi organizza;
 * - gara amica (gara B): punti della gara raddoppiati;
 * - bonus per numero di gare: a 10 gare +10, a 20 altri +20, a 30 altri +30 e così via.
 *
 * DA CONFERMARE con il direttivo:
 * - chi corre una gara di società prende i punti della gara PIÙ il bonus (così è scritto qui);
 * - chi organizza prende solo il bonus e la gara non conta per i traguardi 10/20/30.
 */

export type Disciplina = 'corsa' | 'triathlonSprint' | 'triathlonOlimpico' | 'triathlon703' | 'ironman'

export type Parametri = {
  triathlonSprint?: number
  triathlonOlimpico?: number
  triathlon703?: number
  ironman?: number
  bonusGaraA?: number
  moltiplicatoreGaraAmica?: number
  bonusOgniGare?: number
  bonusPasso?: number
}

export type AtletaGP = {
  _id: string
  cognome?: string
  nome?: string
  categoriaGranPrix?: string | null
}

export type Partecipante = {
  ruolo?: 'atleta' | 'organizzatore' | string
  atleta?: AtletaGP | null
}

export type Gara = {
  _id: string
  nome?: string
  disciplina?: Disciplina | string
  km?: number | null
  garaDiSocieta?: boolean
  garaAmica?: boolean
  partecipanti?: Partecipante[] | null
}

export type RigaClassifica = {
  posizione: number
  atleta: AtletaGP
  punti: number
  gare: number
}

export const PARAMETRI_BASE: Required<Parametri> = {
  triathlonSprint: 10,
  triathlonOlimpico: 20,
  triathlon703: 50,
  ironman: 100,
  bonusGaraA: 50,
  moltiplicatoreGaraAmica: 2,
  bonusOgniGare: 10,
  bonusPasso: 10,
}

function parametriCompleti(p?: Parametri | null): Required<Parametri> {
  return {
    triathlonSprint: p?.triathlonSprint ?? PARAMETRI_BASE.triathlonSprint,
    triathlonOlimpico: p?.triathlonOlimpico ?? PARAMETRI_BASE.triathlonOlimpico,
    triathlon703: p?.triathlon703 ?? PARAMETRI_BASE.triathlon703,
    ironman: p?.ironman ?? PARAMETRI_BASE.ironman,
    bonusGaraA: p?.bonusGaraA ?? PARAMETRI_BASE.bonusGaraA,
    moltiplicatoreGaraAmica: p?.moltiplicatoreGaraAmica ?? PARAMETRI_BASE.moltiplicatoreGaraAmica,
    bonusOgniGare: p?.bonusOgniGare ?? PARAMETRI_BASE.bonusOgniGare,
    bonusPasso: p?.bonusPasso ?? PARAMETRI_BASE.bonusPasso,
  }
}

/** Punti di una corsa: fino a ,5 per difetto, da ,6 per eccesso. */
export function puntiKm(km: number): number {
  if (!Number.isFinite(km) || km <= 0) return 0
  const interi = Math.floor(km)
  const decimi = Math.round((km - interi) * 10)
  return decimi <= 5 ? interi : interi + 1
}

/** Punti di una gara per chi l'ha corsa, senza il bonus della gara di società. Gara amica: punti moltiplicati. */
export function puntiGara(gara: Gara, parametri?: Parametri | null): number {
  const p = parametriCompleti(parametri)
  return puntiBase(gara, p) * (gara.garaAmica ? p.moltiplicatoreGaraAmica : 1)
}

function puntiBase(gara: Gara, p: Required<Parametri>): number {
  switch (gara.disciplina) {
    case 'corsa':
      return puntiKm(gara.km ?? 0)
    case 'triathlonSprint':
      return p.triathlonSprint
    case 'triathlonOlimpico':
      return p.triathlonOlimpico
    case 'triathlon703':
      return p.triathlon703
    case 'ironman':
      return p.ironman
    default:
      return 0
  }
}

/** Bonus per numero di gare: a 10 gare +10, a 20 altri +20, a 30 altri +30 e così via. */
export function bonusTraguardi(gare: number, parametri?: Parametri | null): number {
  const p = parametriCompleti(parametri)
  if (p.bonusOgniGare <= 0) return 0
  const traguardi = Math.floor(gare / p.bonusOgniGare)
  return (p.bonusPasso * traguardi * (traguardi + 1)) / 2
}

/** Classifica generale, dalla posizione 1 in giù. A pari punti, stessa posizione. */
export function calcolaClassifica(gare: Gara[], parametri?: Parametri | null): RigaClassifica[] {
  const p = parametriCompleti(parametri)
  const totali = new Map<string, {atleta: AtletaGP; punti: number; gare: number}>()

  for (const gara of gare) {
    const visti = new Set<string>()
    for (const partecipante of gara.partecipanti ?? []) {
      const atleta = partecipante.atleta
      if (!atleta?._id || visti.has(atleta._id)) continue
      visti.add(atleta._id)
      const voce = totali.get(atleta._id) ?? {atleta, punti: 0, gare: 0}
      const bonus = gara.garaDiSocieta ? p.bonusGaraA : 0
      if (partecipante.ruolo === 'organizzatore') {
        voce.punti += bonus
      } else {
        voce.punti += puntiGara(gara, p) + bonus
        voce.gare += 1
      }
      totali.set(atleta._id, voce)
    }
  }

  const righe = [...totali.values()].map((v) => ({...v, punti: v.punti + bonusTraguardi(v.gare, p)}))
  righe.sort((a, b) => b.punti - a.punti || nomeCompleto(a.atleta).localeCompare(nomeCompleto(b.atleta), 'it'))

  return conPosizioni(righe)
}

/** Classifica da totali già calcolati (stagioni passate riprese dal vecchio sito). */
export function classificaDaTotali(righe: {atleta: AtletaGP; punti: number; gare: number}[]): RigaClassifica[] {
  const ordinate = righe
    .filter((r) => r.atleta?._id)
    .sort((a, b) => b.punti - a.punti || nomeCompleto(a.atleta).localeCompare(nomeCompleto(b.atleta), 'it'))
  return conPosizioni(ordinate)
}

/** Classifica di una categoria (A, B, C, D), con le posizioni ricalcolate. */
export function classificaCategoria(classifica: RigaClassifica[], categoria: string): RigaClassifica[] {
  return conPosizioni(classifica.filter((r) => r.atleta.categoriaGranPrix === categoria))
}

/** Assegna le posizioni a righe già ordinate: a pari punti, stessa posizione. */
function conPosizioni(righe: {atleta: AtletaGP; punti: number; gare: number}[]): RigaClassifica[] {
  const elenco: RigaClassifica[] = []
  righe.forEach((riga, i) => {
    const precedente = elenco[i - 1]
    const posizione = precedente && precedente.punti === riga.punti ? precedente.posizione : i + 1
    elenco.push({posizione, atleta: riga.atleta, punti: riga.punti, gare: riga.gare})
  })
  return elenco
}

export function nomeCompleto(atleta: AtletaGP): string {
  return `${atleta.cognome ?? ''} ${atleta.nome ?? ''}`.trim()
}
