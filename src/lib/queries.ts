import {defineQuery} from 'next-sanity'
import type {AtletaGP, Gara, Parametri} from './granprix'

export type ImmagineSanity = {
  asset?: {_ref: string}
  hotspot?: {x: number; y: number}
  crop?: Record<string, number>
  alt?: string
  didascalia?: string
}

export type ArticoloBreve = {
  _id: string
  titolo: string
  slug: string
  data: string
  categoria?: string
  sommario?: string
  copertina?: ImmagineSanity | null
}

export type Articolo = ArticoloBreve & {
  corpo?: unknown[]
  foto?: (ImmagineSanity & {_key: string})[]
}

export type Impostazioni = {
  nomeSocieta?: string
  email?: string
  telefono?: string
  impianto?: string
  social?: {nome: string; url: string}[]
  linkTriathlon?: string
  testoHome?: string
}

export type Stagione = {
  _id: string
  anno: number
  parametri?: Parametri
  categorie?: {codice: string; nome: string}[]
  regolamento?: unknown[]
  classificaFinale?: {punti: number; gare?: number; categoria?: string; atleta?: AtletaGP | null}[] | null
}

export type VoceAlbo = {anno: number; uomini?: string; donne?: string}

export type Documento = {_id: string; titolo: string; anno?: number; url?: string; estensione?: string}

export type AtletaElenco = {
  _id: string
  cognome: string
  nome: string
  categoriaFidal?: string
}

const campiBreve = `_id, titolo, "slug": slug.current, data, categoria, sommario, copertina`

export const qImpostazioni = defineQuery(`*[_type == "impostazioniSito"][0]{nomeSocieta, email, telefono, impianto, social, linkTriathlon, testoHome}`)

export const qUltimeNotizie = defineQuery(`*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...$quante]{${campiBreve}}`)

export const qArticolo = defineQuery(`*[_type == "articolo" && slug.current == $slug][0]{${campiBreve}, corpo, foto}`)

export const qAltreNotizie = defineQuery(`*[_type == "articolo" && defined(slug.current) && slug.current != $slug] | order(data desc)[0...4]{${campiBreve}}`)

export const qSlugArticoli = defineQuery(`*[_type == "articolo" && defined(slug.current)] | order(data desc)[0...50].slug.current`)

export const qAnniGranPrix = defineQuery(`*[_type == "stagioneGranPrix" && defined(anno)] | order(anno desc).anno`)

export const qStagione = defineQuery(`*[_type == "stagioneGranPrix" && anno == $anno][0]{
  _id, anno, parametri, categorie, regolamento,
  "classificaFinale": classificaFinale[]{punti, gare, categoria, "atleta": atleta->{_id, cognome, nome, categoriaGranPrix}}
}`)

export const qAlboDoro = defineQuery(`*[_type == "alboDoroGranPrix"][0].anni | order(anno desc)`)

export const qPaginaSezione = defineQuery(`*[_type == "pagina" && sezione == $sezione] | order(_updatedAt desc)[0]{titolo, corpo}`)

export const qDocumenti = defineQuery(`*[_type == "documento" && categoria == $categoria] | order(anno desc, titolo asc){_id, titolo, anno, "url": file.asset->url, "estensione": file.asset->extension}`)

export const qGareStagione = defineQuery(`*[_type == "garaGranPrix" && stagione._ref == $stagione]{
  _id, nome, disciplina, km, garaDiSocieta, garaAmica,
  partecipanti[]{ruolo, "atleta": atleta->{_id, cognome, nome, categoriaGranPrix}}
}`)

export const qPaginaGiovanile = defineQuery(`*[_type == "pagina" && sezione == "giovanile"] | order(_updatedAt desc)[0]{titolo, corpo}`)

export const qNotizieCategoria = defineQuery(`*[_type == "articolo" && categoria == $categoria && defined(slug.current)] | order(data desc)[0...$quante]{${campiBreve}}`)

export const qTesserati = defineQuery(`*[_type == "atleta" && attivo != false] | order(cognome asc, nome asc){_id, cognome, nome, categoriaFidal}`)

export type {Gara}
