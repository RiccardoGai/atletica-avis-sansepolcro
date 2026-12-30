import { defineQuery } from 'next-sanity'
import type { StoredParams } from './granPrix'

/*
 * Sanity stores Italian type and field names (articolo, titolo, cognome…).
 * Every query renames them to English ("title": titolo), so the rest of the code only sees English names.
 * Values stored in Sanity (categories, sections, race types) stay as they are.
 */

export type SanityImage = {
  asset?: { _ref: string }
  hotspot?: { x: number; y: number }
  crop?: Record<string, number>
  alt?: string
  caption?: string
}

export type ArticleSummary = {
  _id: string
  title: string
  slug: string
  date: string
  category?: string
  summary?: string
  cover?: SanityImage | null
}

export type Article = ArticleSummary & {
  coverUrl?: string
  updatedAt?: string
  excerpt?: string
  body?: unknown[]
  photos?: (SanityImage & { _key: string })[]
}

export type Sponsor = {
  _id: string
  nome: string
  url?: string
  instagram?: string
  facebook?: string
  descrizione?: string
  logo?: SanityImage | null
}

/** "Become a sponsor" box on the sponsor page. */
export type SponsorPage = { title?: string; text?: string; files?: DownloadFile[] }

export type Federation = {
  testo: string
  sottotitolo?: string
  link?: string
  immagine?: SanityImage | null
}

export type SiteSettings = {
  logoUrl?: string
  clubName?: string
  logo?: SanityImage | null
  email?: string
  phone?: string
  venue?: string
  social?: { name: string; url: string }[]
  triathlonUrl?: string
  homeText?: string
  federazioni?: Federation[]
}

export type Season = {
  _id: string
  year: number
  params?: StoredParams | null
  categories?: { code: string; name: string }[]
  endDate?: string
  rules?: unknown[]
}

export type HallOfFameEntry = { year: number; men?: string; women?: string }

/** File to download. */
export type DownloadFile = { title: string; url?: string; extension?: string }

export type TesseramentoQuota = { name: string; price: number; note?: string; featured?: boolean }

export type Tesseramento = {
  title?: string
  body?: unknown[]
  forms?: DownloadFile[]
  prices?: TesseramentoQuota[]
  included?: string[]
  paidExtras?: string[]
}

export type YouthCourse = {
  _key: string
  name: string
  ages: string
  schedule: string
  start?: string
  activity?: string
}

export type YouthPage = {
  courses?: YouthCourse[]
  flyers?: DownloadFile[]
  location?: string
  fee?: string
  title?: string
  body?: unknown[]
}

export type Member = {
  _id: string
  lastName: string
  firstName: string
  fidalCategory?: string
}

/** Rich text with the image caption renamed. */
const richText = (field: string) => `${field}[]{..., _type == "image" => {"caption": didascalia}}`

const downloads = `moduli[]{"title": titolo, "url": file.asset->url, "extension": file.asset->extension}`

const summaryFields = `_id, "title": titolo, "slug": slug.current, "date": data, "category": categoria, "summary": sommario, "cover": copertina`

export const qSettings = defineQuery(
  `*[_type == "impostazioniSito"][0]{"clubName": nomeSocieta, "logo": logo{..., asset}, "logoUrl": logo.asset->url, email, "phone": telefono, "venue": impianto, "social": social[]{"name": nome, url}, "triathlonUrl": linkTriathlon, "homeText": testoHome, "federazioni": federazioni[]{testo, sottotitolo, link, "immagine": immagine{..., asset}}}`,
)

export const qSponsors = defineQuery(
  `*[_type == "sponsor"] | order(ordine asc, nome asc){_id, nome, url, instagram, facebook, descrizione, "logo": logo{..., asset}}`,
)

export const qSponsorPage = defineQuery(
  `*[_type == "paginaSponsor"][0]{"title": titolo, "text": testo, "files": ${downloads}}`,
)

export const qLatestNews = defineQuery(
  `*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...$count]{${summaryFields}}`,
)

export const qArticle = defineQuery(
  `*[_type == "articolo" && slug.current == $slug][0]{${summaryFields}, "coverUrl":copertina.asset->url, "updatedAt":_updatedAt, "excerpt":pt::text(corpo[_type == "block"][0]), "body": ${richText('corpo')}, "photos": foto[]{..., "caption": didascalia}}`,
)

export const qOtherNews = defineQuery(
  `*[_type == "articolo" && defined(slug.current) && slug.current != $slug] | order(data desc)[0...4]{${summaryFields}}`,
)

export const qSitemapArticles = defineQuery(
  `*[_type == "articolo" && defined(slug.current)] | order(data desc){"slug":slug.current,"updatedAt":_updatedAt}`,
)

export const qArticleSlugs = defineQuery(
  `*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...50].slug.current`,
)

export const qGranPrixYears = defineQuery(`*[_type == "stagioneGranPrix" && defined(anno)] | order(anno desc).anno`)

export const qSeason = defineQuery(`*[_type == "stagioneGranPrix" && anno == $year][0]{
  _id, "year": anno, "endDate": dataFine,
  "params": parametri{
    "triathlonCounts": triathlonDaPunti,
    "triathlon": {"sprint": triathlonSprint, "olympic": triathlonOlimpico, "half": triathlon703, ironman},
    "clubRacePoints": puntiGaraA, "friendlyRaceMultiplier": moltiplicatoreGaraAmica, "bonusEvery": bonusOgniGare, "bonusStep": bonusPasso
  },
  "categories": categorie[]{"code": codice, "name": nome},
  "rules": ${richText('regolamento')}
}`)

export const qHallOfFame = defineQuery(
  `*[_type == "alboDoroGranPrix"][0].anni[]{"year": anno, "men": uomini, "women": donne} | order(year desc)`,
)

export const qTesseramento = defineQuery(
  `*[_type == "tesseramento"][0]{"title": titolo, "body": ${richText('corpo')}, "forms": ${downloads}, "prices": quote[]{"name": nome, "price": prezzo, "note": nota, "featured": inEvidenza}, "included": incluso, "paidExtras": aPagamento}`,
)

export const qSettoreGiovanile = defineQuery(
  `*[_type == "settoreGiovanile"][0]{"courses": corsi[]{_key, "name": nome, "ages": eta, "schedule": orari, "start": inizio, "activity": attivita}, "flyers": ${downloads}, "location": luogo, "fee": quota,"title": titolo, "body": ${richText('corpo')}}`,
)

export const qSeasonCards = defineQuery(`*[_type == "granPrixAtleta" && stagione._ref == $season]{
  _id, "category": categoria,
  "races": gare[]{_key, "race": gara, "date": data, "type": tipo, km, "friendly": amica},
  "athlete": atleta->{_id, "lastName": cognome, "firstName": nome, "gpCategory": categoriaGranPrix}
}`)

export const qNewsByCategory = defineQuery(
  `*[_type == "articolo" && categoria == $category && defined(slug.current)] | order(data desc)[0...$count]{${summaryFields}}`,
)

export const qMemberCount = defineQuery(`count(*[_type == "atleta" && attivo != false])`)

export const qMembers = defineQuery(
  `*[_type == "atleta" && attivo != false] | order(cognome asc, nome asc){_id, "lastName": cognome, "firstName": nome, "fidalCategory": categoriaFidal}`,
)
