import type { Metadata } from 'next'
import type { Article } from './queries'

export const siteUrl = 'https://www.atleticaavissansepolcro.it'
export const clubName = 'Atletica Avis Sansepolcro'
export const homeDescription =
  'Atletica leggera a Sansepolcro, in Valtiberina. Scopri il settore giovanile, le gare, il Gran Prix sociale e come tesserarti con Atletica Avis.'

export function pageMetadata(path: string, title: string, description: string, article?: Article): Metadata {
  const url = siteUrl + path
  const images = article?.coverUrl
    ? [{ url: article.coverUrl, alt: article.cover?.alt || article.title }]
    : [siteUrl + '/foto/partenza.jpeg']
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: clubName,
      locale: 'it_IT',
      images,
      ...(article
        ? { type: 'article', publishedTime: article.date, modifiedTime: article.updatedAt }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function articlePath(slug: string) {
  return '/notizie/' + encodeURIComponent(slug)
}

export function articleDescription(article: Article) {
  return article.summary || article.excerpt?.trim().slice(0, 160) || article.title + ' · ' + clubName
}
