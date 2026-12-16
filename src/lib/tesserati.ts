/** Gruppi dell'elenco tesserati, ricavati dalla categoria FIDAL (mai dalla data di nascita). */
export type Gruppo = 'giovanili' | 'assoluti' | 'master' | 'altro'

export function gruppoDaCategoria(categoria?: string | null): Gruppo {
  const c = (categoria ?? '').toUpperCase().replace(/\s+/g, '')
  if (/^S[MF]\d{2}$/.test(c)) return 'master'
  if (/^[JPS][MF]$/.test(c)) return 'assoluti'
  if (/^[ERCA][MF]\d*$/.test(c)) return 'giovanili'
  return 'altro'
}

/** Sigla per il cerchio: iniziali di cognome e nome. */
export function sigla(cognome?: string | null, nome?: string | null): string {
  const prima = (s?: string | null) => (s ?? '').trim().charAt(0).toUpperCase()
  return `${prima(cognome)}${prima(nome)}` || '·'
}
