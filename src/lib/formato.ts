const giorno = new Intl.DateTimeFormat('it-IT', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome'})

/** "2026-11-30T10:00:00Z" → "30 novembre 2026" */
export function dataEstesa(iso?: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : giorno.format(d)
}

export const nomiCategorie: Record<string, string> = {
  societa: 'Società',
  gare: 'Gare',
  giovanile: 'Settore giovanile',
  triathlon: 'Triathlon',
}
