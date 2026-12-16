/**
 * Lettura dell'elenco tesserati dalla pagina pubblica della società sul sito FIDAL.
 * Funzioni pure, provate con i test. Se la FIDAL cambia la pagina, si sistema solo qui.
 */

export const PAGINA_FIDAL = 'https://www.fidal.it/societa/Atletica-Avis-Sansepolcro/AR419'

export type RigaFidal = {categoria: string; cognome: string; nome: string; anno: number}

const entita: Record<string, string> = {'&amp;': '&', '&#039;': "'", '&#39;': "'", '&apos;': "'", '&quot;': '"', '&nbsp;': ' '}

function pulisci(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#a-z0-9]+;/gi, (e) => entita[e.toLowerCase()] ?? e)
    .replace(/\s+/g, ' ')
    .trim()
}

/** Ogni categoria è un titolo "Nome (SIGLA)" seguito da una tabella Cognome | Nome | Anno. */
export function leggiPaginaFidal(html: string): RigaFidal[] {
  const righe: RigaFidal[] = []
  for (const pezzo of html.split(/<h3[^>]*>/i).slice(1)) {
    const fineTitolo = pezzo.search(/<\/h3>/i)
    if (fineTitolo < 0) continue
    const sigla = pulisci(pezzo.slice(0, fineTitolo)).match(/\(([A-Z]{1,3}\d*)\)\s*$/)
    if (!sigla) continue
    const tabella = pezzo.slice(fineTitolo).match(/<table[\s\S]*?<\/table>/i)
    if (!tabella) continue
    for (const tr of tabella[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const celle = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => pulisci(c[1]))
      if (celle.length < 3) continue
      const anno = Number.parseInt(celle[2], 10)
      if (!celle[0] || !celle[1] || !Number.isFinite(anno)) continue
      righe.push({categoria: sigla[1], cognome: celle[0], nome: celle[1], anno})
    }
  }
  return righe
}

/**
 * Categoria del Gran Prix, solo per juniores, promesse, seniores e master.
 * A nati dal 1977, B dal 1966 al 1976, C nati nel 1965 e prima, D donne.
 */
export function categoriaGranPrix(categoriaFidal: string, anno: number): 'A' | 'B' | 'C' | 'D' | null {
  if (!/^(S[MF]\d*|[JP][MF])$/.test(categoriaFidal)) return null
  if (categoriaFidal.charAt(1) === 'F') return 'D'
  if (anno >= 1977) return 'A'
  if (anno >= 1966) return 'B'
  return 'C'
}

/** Codice fisso del documento in Sanity: senza anno di nascita, che non deve finire nel dataset pubblico. */
export function idAtleta(cognome: string, nome: string): string {
  const s = `${cognome} ${nome}`
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `atleta-${s}`
}
