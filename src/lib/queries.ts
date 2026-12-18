import {defineQuery} from 'next-sanity'
import type {ScoringParams} from './granPrix'

/*
 * Sanity stores Italian type and field names (articolo, titolo, cognome…).
 * Every query renames them to English ("title": titolo), so the rest of the code only sees English names.
 * Values stored in Sanity (categories, sections, race types) stay as they are.
 */

export type SanityImage = {
  asset?: {_ref: string}
  hotspot?: {x: number; y: number}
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
  body?: unknown[]
  photos?: (SanityImage & {_key: string})[]
}

export type SiteSettings = {
  clubName?: string
  email?: string
  phone?: string
  venue?: string
  social?: {name: string; url: string}[]
  triathlonUrl?: string
  homeText?: string
}

export type Season = {
  _id: string
  year: number
  params?: ScoringParams
  categories?: {code: string; name: string}[]
  endDate?: string
  rules?: unknown[]
}

export type HallOfFameEntry = {year: number; men?: string; women?: string}

export type Download = {_id: string; title: string; year?: number; url?: string; extension?: string}

export type Member = {
  _id: string
  lastName: string
  firstName: string
  fidalCategory?: string
}

export type Page = {title?: string; body?: unknown[]}

/** Rich text with the image caption renamed. */
const richText = (field: string) => `${field}[]{..., _type == "image" => {"caption": didascalia}}`

const summaryFields = `_id, "title": titolo, "slug": slug.current, "date": data, "category": categoria, "summary": sommario, "cover": copertina`

const pageFields = `"title": titolo, "body": ${richText('corpo')}`

export const qSettings = defineQuery(
  `*[_type == "impostazioniSito"][0]{"clubName": nomeSocieta, email, "phone": telefono, "venue": impianto, "social": social[]{"name": nome, url}, "triathlonUrl": linkTriathlon, "homeText": testoHome}`,
)

export const qLatestNews = defineQuery(`*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...$count]{${summaryFields}}`)

export const qArticle = defineQuery(
  `*[_type == "articolo" && slug.current == $slug][0]{${summaryFields}, "body": ${richText('corpo')}, "photos": foto[]{..., "caption": didascalia}}`,
)

export const qOtherNews = defineQuery(`*[_type == "articolo" && defined(slug.current) && slug.current != $slug] | order(data desc)[0...4]{${summaryFields}}`)

export const qArticleSlugs = defineQuery(`*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...50].slug.current`)

export const qGranPrixYears = defineQuery(`*[_type == "stagioneGranPrix" && defined(anno)] | order(anno desc).anno`)

export const qSeason = defineQuery(`*[_type == "stagioneGranPrix" && anno == $year][0]{
  _id, "year": anno, "endDate": dataFine,
  "params": parametri{
    "sprintTriathlon": triathlonSprint, "olympicTriathlon": triathlonOlimpico, "halfIronman": triathlon703, ironman,
    "clubRacePoints": puntiGaraA, "friendlyRaceMultiplier": moltiplicatoreGaraAmica, "bonusEvery": bonusOgniGare, "bonusStep": bonusPasso
  },
  "categories": categorie[]{"code": codice, "name": nome},
  "rules": ${richText('regolamento')}
}`)

export const qHallOfFame = defineQuery(`*[_type == "alboDoroGranPrix"][0].anni[]{"year": anno, "men": uomini, "women": donne} | order(year desc)`)

export const qPageBySection = defineQuery(`*[_type == "pagina" && sezione == $section] | order(_updatedAt desc)[0]{${pageFields}}`)

export const qDownloads = defineQuery(
  `*[_type == "documento" && categoria == $category] | order(anno desc, titolo asc){_id, "title": titolo, "year": anno, "url": file.asset->url, "extension": file.asset->extension}`,
)

export const qSeasonCards = defineQuery(`*[_type == "granPrixAtleta" && stagione._ref == $season]{
  _id, "category": categoria,
  "races": gare[]{_key, "race": gara, "date": data, "type": tipo, km, "friendly": amica},
  "athlete": atleta->{_id, "lastName": cognome, "firstName": nome, "gpCategory": categoriaGranPrix}
}`)

export const qNewsByCategory = defineQuery(
  `*[_type == "articolo" && categoria == $category && defined(slug.current)] | order(data desc)[0...$count]{${summaryFields}}`,
)

export const qMembers = defineQuery(
  `*[_type == "atleta" && attivo != false] | order(cognome asc, nome asc){_id, "lastName": cognome, "firstName": nome, "fidalCategory": categoriaFidal}`,
)
