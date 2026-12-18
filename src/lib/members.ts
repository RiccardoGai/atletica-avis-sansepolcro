/** Groups of the member list, derived from the FIDAL category (never from the date of birth). */
export type MemberGroup = 'youth' | 'senior' | 'masters' | 'other'

export function groupFromCategory(category?: string | null): MemberGroup {
  const c = (category ?? '').toUpperCase().replace(/\s+/g, '')
  if (/^S[MF]\d{2}$/.test(c)) return 'masters'
  if (/^[JPS][MF]$/.test(c)) return 'senior'
  if (/^[ERCA][MF]\d*$/.test(c)) return 'youth'
  return 'other'
}

/** Initials for the badge: first letter of surname and name. */
export function initials(lastName?: string | null, firstName?: string | null): string {
  const first = (s?: string | null) => (s ?? '').trim().charAt(0).toUpperCase()
  return `${first(lastName)}${first(firstName)}` || '·'
}
