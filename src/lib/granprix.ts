/**
 * Calcolo del Gran Prix sociale.
 * Funzioni pure: nessun accesso a Sanity, così si possono provare con i test.
 *
 * Ogni atleta ha una scheda per stagione con l'elenco delle sue gare. Regole (regolamento 2026):
 * - corsa: un punto per chilometro. Fino a ,5 per difetto (10,5 km = 10), da ,6 per eccesso (10,6 km = 11);
 * - triathlon: sprint e duathlon 10, olimpico 20, 70.3 50, Ironman 100 (valori presi dalla stagione in Sanity);
 * - gara di società (gara A: Notturna, Cross sotto le Mura, Triathlon Altotevere): 50 punti fissi, a chi corre e a chi organizza;
 * - gara amica (gara B): punti della gara raddoppiati;
 * - bonus per numero di gare: a 10 gare +10, a 20 altri +20, a 30 altri +30 e così via. Ogni riga della scheda conta come una gara.
 */

export type TipoGara = 'corsa' | 'garaA' | 'triathlonSprint' | 'triathlonOlimpico' | 'triathlon703' | 'ironman'

export const TIPI_GARA: {value: TipoGara; title: string}[] = [
  {value: 'corsa', title: 'Corsa (chilometri)'},
  {value: 'garaA', title: 'Gara di società (A), anche da organizzatore'},
  {value: 'triathlonSprint', title: 'Triathlon sprint o duathlon'},
  {value: 'triathlonOlimpico', title: 'Triathlon olimpico'},
  {value: 'triathlon703', title: 'Triathlon 70.3'},
  {value: 'ironman', title: 'Ironman'},
]

export type Parametri = {
  triathlonSprint?: number
  triathlonOlimpico?: number
  triathlon703?: number
  ironman?: number
  puntiGaraA?: number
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

export type RigaGara = {
  _key?: string
  gara?: string
  data?: string | null
  tipo?: TipoGara | string
  km?: number | null
  amica?: boolean
}

export type SchedaGP = {
  _id: string
  atleta?: AtletaGP | null
  /** Categoria di questa stagione; se manca vale quella dell'atleta. */
  categoria?: string | null
  gare?: RigaGara[] | null
}

export type GaraConPunti = RigaGara & {punti: number}

export type RigaClassifica = {
  posizione: number
  atleta: AtletaGP
  punti: number
  gare: number
  bonus: number
  dettaglio: GaraConPunti[]
}

export const PARAMETRI_BASE: Required<Parametri> = {
  triathlonSprint: 10,
  triathlonOlimpico: 20,
  triathlon703: 50,
  ironman: 100,
  puntiGaraA: 50,
  moltiplicatoreGaraAmica: 2,
  bonusOgniGare: 10,
  bonusPasso: 10,
}

export function parametriCompleti(p?: Parametri | null): Required<Parametri> {
  const valore = (v: number | undefined, base: number) => (typeof v === 'number' && Number.isFinite(v) ? v : base)
  return {
    triathlonSprint: valore(p?.triathlonSprint, PARAMETRI_BASE.triathlonSprint),
    triathlonOlimpico: valore(p?.triathlonOlimpico, PARAMETRI_BASE.triathlonOlimpico),
    triathlon703: valore(p?.triathlon703, PARAMETRI_BASE.triathlon703),
    ironman: valore(p?.ironman, PARAMETRI_BASE.ironman),
    puntiGaraA: valore(p?.puntiGaraA, PARAMETRI_BASE.puntiGaraA),
    moltiplicatoreGaraAmica: valore(p?.moltiplicatoreGaraAmica, PARAMETRI_BASE.moltiplicatoreGaraAmica),
    bonusOgniGare: valore(p?.bonusOgniGare, PARAMETRI_BASE.bonusOgniGare),
    bonusPasso: valore(p?.bonusPasso, PARAMETRI_BASE.bonusPasso),
  }
}

/** Punti di una corsa: fino a ,5 per difetto, da ,6 per eccesso. */
export function puntiKm(km: number): number {
  if (!Number.isFinite(km) || km <= 0) return 0
  const interi = Math.floor(km)
  const decimi = Math.round((km - interi) * 10)
  return decimi <= 5 ? interi : interi + 1
}

/** Punti di una riga della scheda. */
export function puntiRiga(riga: RigaGara, parametri?: Parametri | null): number {
  const p = parametriCompleti(parametri)
  const x = riga.amica ? p.moltiplicatoreGaraAmica : 1
  switch (riga.tipo) {
    case 'corsa':
      return puntiKm(riga.km ?? 0) * x
    case 'garaA':
      return p.puntiGaraA
    case 'triathlonSprint':
      return p.triathlonSprint * x
    case 'triathlonOlimpico':
      return p.triathlonOlimpico * x
    case 'triathlon703':
      return p.triathlon703 * x
    case 'ironman':
      return p.ironman * x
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

/** Totale di una scheda: punti delle gare, bonus e dettaglio riga per riga. */
export function calcolaScheda(gare: RigaGara[] | null | undefined, parametri?: Parametri | null) {
  const p = parametriCompleti(parametri)
  const dettaglio: GaraConPunti[] = (gare ?? []).map((r) => ({...r, punti: puntiRiga(r, p)}))
  const bonus = bonusTraguardi(dettaglio.length, p)
  const punti = dettaglio.reduce((s, r) => s + r.punti, 0) + bonus
  return {punti, gare: dettaglio.length, bonus, dettaglio}
}

/** Classifica generale dalle schede della stagione. A pari punti, stessa posizione. */
export function calcolaClassifica(schede: SchedaGP[], parametri?: Parametri | null): RigaClassifica[] {
  const righe = schede
    .filter((s) => s.atleta?._id)
    .map((s) => {
      const atleta = {...s.atleta!, categoriaGranPrix: s.categoria || s.atleta!.categoriaGranPrix || null}
      return {atleta, ...calcolaScheda(s.gare, parametri)}
    })
    .filter((r) => r.gare > 0)
  righe.sort((a, b) => b.punti - a.punti || nomeCompleto(a.atleta).localeCompare(nomeCompleto(b.atleta), 'it'))
  return conPosizioni(righe)
}

/** Classifica di una categoria (A, B, C, D), con le posizioni ricalcolate. */
export function classificaCategoria(classifica: RigaClassifica[], categoria: string): RigaClassifica[] {
  return conPosizioni(classifica.filter((r) => r.atleta.categoriaGranPrix === categoria))
}

function conPosizioni(righe: Omit<RigaClassifica, 'posizione'>[]): RigaClassifica[] {
  const elenco: RigaClassifica[] = []
  righe.forEach((riga, i) => {
    const precedente = elenco[i - 1]
    const posizione = precedente && precedente.punti === riga.punti ? precedente.posizione : i + 1
    elenco.push({...riga, posizione})
  })
  return elenco
}

export function nomeCompleto(atleta: AtletaGP): string {
  return `${atleta.cognome ?? ''} ${atleta.nome ?? ''}`.trim()
}

/** Descrizione breve di una riga: "12 km", "Gara di società", "Triathlon olimpico"… */
export function descriviRiga(riga: RigaGara): string {
  const amica = riga.amica ? ' · gara amica' : ''
  if (riga.tipo === 'corsa') return `${String(riga.km ?? 0).replace('.', ',')} km${amica}`
  if (riga.tipo === 'garaA') return 'Gara di società'
  const tipo = TIPI_GARA.find((t) => t.value === riga.tipo)
  return `${tipo?.title ?? ''}${amica}`
}
