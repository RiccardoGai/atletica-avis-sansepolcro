/**
 * Reads the member list from the club's public page on the FIDAL website.
 * Pure functions, covered by tests. If FIDAL changes the page, only this file needs fixing.
 */

export const FIDAL_PAGE_URL = 'https://www.fidal.it/societa/Atletica-Avis-Sansepolcro/AR419'

export type FidalRow = { category: string; lastName: string; firstName: string; birthYear: number }

const entities: Record<string, string> = {
  '&amp;': '&',
  '&#039;': "'",
  '&#39;': "'",
  '&apos;': "'",
  '&quot;': '"',
  '&nbsp;': ' ',
}

function cleanText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#a-z0-9]+;/gi, (e) => entities[e.toLowerCase()] ?? e)
    .replace(/\s+/g, ' ')
    .trim()
}

/** Each category is a heading "Name (CODE)" followed by a table Surname | Name | Year. */
export function parseFidalPage(html: string): FidalRow[] {
  const rows: FidalRow[] = []
  for (const chunk of html.split(/<h3[^>]*>/i).slice(1)) {
    const headingEnd = chunk.search(/<\/h3>/i)
    if (headingEnd < 0) continue
    const code = cleanText(chunk.slice(0, headingEnd)).match(/\(([A-Z]{1,3}\d*)\)\s*$/)
    if (!code) continue
    const table = chunk.slice(headingEnd).match(/<table[\s\S]*?<\/table>/i)
    if (!table) continue
    for (const tr of table[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => cleanText(c[1]))
      if (cells.length < 3) continue
      const birthYear = Number.parseInt(cells[2], 10)
      if (!cells[0] || !cells[1] || !Number.isFinite(birthYear)) continue
      rows.push({ category: code[1], lastName: cells[0], firstName: cells[1], birthYear })
    }
  }
  return rows
}

/**
 * Gran Prix category, only for juniors, promesse, seniors and masters.
 * A born 1977 or later, B 1966 to 1976, C 1965 or earlier, D women.
 */
export function granPrixCategory(fidalCategory: string, birthYear: number): 'A' | 'B' | 'C' | 'D' | null {
  if (!/^(S[MF]\d*|[JP][MF])$/.test(fidalCategory)) return null
  if (fidalCategory.charAt(1) === 'F') return 'D'
  if (birthYear >= 1977) return 'A'
  if (birthYear >= 1966) return 'B'
  return 'C'
}

/** Fixed Sanity document id: no birth year, which must never reach the public dataset. */
export function athleteId(lastName: string, firstName: string): string {
  const s = `${lastName} ${firstName}`
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `atleta-${s}`
}
