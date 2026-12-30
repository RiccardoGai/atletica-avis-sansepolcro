/**
 * Reads the club's members and medical certificate expiry dates from tessonline.fidal.it (login required)
 * and stores them in the private Supabase table. None of this data may ever reach Sanity, which is public.
 * Tax codes, addresses and birth dates are on the page too: they are dropped here and never stored.
 * Relative imports keep the .ts extension, so scripts/sync-certificates.mjs can load these files directly.
 */

const SITE = 'https://tessonline.fidal.it/'
const LIST_PAGE = 'Report1reportStraEqui.php'
export const TABLE = 'certificati_atleti'
const COLUMNS = 16

// The site only answers to browsers it recognises.
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36'

/** Row of the Supabase table (Italian column names). */
export type CertificateRow = {
  tessera: string
  cognome: string
  nome: string
  categoria: string
  cellulare: string | null
  email: string | null
  scadenza: string | null
  gestione: number
}

function cleanText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#0*(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

/** dd/mm/yyyy to yyyy-mm-dd. Dates before 2000 (30/11/1999) are how the site shows a missing one. */
function parseExpiry(text: string): string | null {
  const match = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!match || Number(match[3]) < 2000) return null
  return `${match[3]}-${match[2]}-${match[1]}`
}

/** Seasons offered by the login page. */
export function parseSeasons(html: string): number[] {
  return [...html.matchAll(/<option[^>]*value="(\d{4})"/gi)].map((m) => Number(m[1]))
}

/** An empty list is valid (new season); a page that is not the list, or has other columns, is an error. */
export function parseMemberList(html: string, season: number): CertificateRow[] {
  if (!cleanText(html).includes(`Anno di Gestione ${season}`)) {
    throw new Error(`Lista atleti ${season} non trovata: accesso rifiutato o pagina cambiata.`)
  }
  const rows: CertificateRow[] = []
  for (const chunk of html.split(/<tr\b/i)) {
    const cells = chunk
      .split(/<td\b[^>]*>/i)
      .slice(1)
      .map((cell) => cleanText(cell.split(/<\/td>/i)[0]))
    if (!/^[A-Z]{2}\d{6}$/.test(cells[0] ?? '')) continue
    if (cells.length !== COLUMNS) throw new Error('Le colonne della lista atleti sono cambiate.')
    rows.push({
      tessera: cells[0],
      cognome: cells[1],
      nome: cells[2],
      categoria: cells[6],
      cellulare: cells[13] || null,
      email: cells[14] || null,
      scadenza: parseExpiry(cells[15]),
      gestione: season,
    })
  }
  return rows
}

/** One row per member: the most recent season wins. Members only in an older one have not renewed. */
export function mergeSeasons(lists: CertificateRow[][]): CertificateRow[] {
  const byCard = new Map<string, CertificateRow>()
  for (const row of lists.flat()) {
    const known = byCard.get(row.tessera)
    if (!known || row.gestione > known.gestione) byCard.set(row.tessera, row)
  }
  return [...byCard.values()]
}

export function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Manca la variabile ${name}.`)
  return value
}

function createSession() {
  const cookies = new Map<string, string>()
  return async (page: string, form?: Record<string, string>) => {
    const response = await fetch(SITE + page, {
      method: form ? 'POST' : 'GET',
      body: form && new URLSearchParams(form),
      headers: { 'user-agent': USER_AGENT, cookie: [...cookies].map((c) => c.join('=')).join('; ') },
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(20000),
    })
    if (response.status >= 400) throw new Error(`Tessonline ha risposto ${response.status}.`)
    for (const cookie of response.headers.getSetCookie()) {
      const match = cookie.match(/^([^=]+)=([^;]*)/)
      if (match) cookies.set(match[1], match[2])
    }
    return response.text()
  }
}

/** Logs in and opens the member list, once per season. The login is the only form it submits. */
export async function readCertificates(): Promise<CertificateRow[]> {
  const userid = requireEnv('FIDAL_TESSONLINE_USER')
  const passwd = requireEnv('FIDAL_TESSONLINE_PASSWORD')
  const seasons = parseSeasons(await createSession()('login.php'))
  if (!seasons.length) throw new Error('La pagina di accesso di tessonline è cambiata.')

  const lists: CertificateRow[][] = []
  // One at a time: a wrong password stops at the first attempt.
  for (const season of seasons) {
    const request = createSession()
    await request('login.php')
    await request('login.php', { x_annoselgest: String(season), userid, passwd, submit: 'Entra' })
    lists.push(parseMemberList(await request(LIST_PAGE), season))
  }
  const rows = mergeSeasons(lists)
  if (!rows.length) throw new Error('Nessun atleta trovato su tessonline.')
  return rows
}

/** Server key only. Errors leave the response body out: it may quote personal data. */
export async function supabaseRequest(path: string, init: { body?: unknown; prefer?: string } = {}): Promise<Response> {
  const key = requireEnv('SUPABASE_SECRET_KEY')
  const response = await fetch(new URL(`/rest/v1/${path}`, requireEnv('SUPABASE_URL')), {
    method: init.body ? 'POST' : 'GET',
    headers: {
      apikey: key,
      // Only the older JWT keys also go in the Authorization header.
      ...(key.startsWith('sb_') ? {} : { authorization: `Bearer ${key}` }),
      'content-type': 'application/json',
      ...(init.prefer ? { prefer: init.prefer } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) throw new Error(`Supabase ha risposto ${response.status}.`)
  return response
}

export async function saveCertificates(rows: CertificateRow[]): Promise<void> {
  const updatedAt = new Date().toISOString()
  await supabaseRequest(`${TABLE}?on_conflict=tessera`, {
    body: rows.map((row) => ({ ...row, aggiornato_il: updatedAt })),
    prefer: 'resolution=merge-duplicates,return=minimal',
  })
}
