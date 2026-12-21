import type { MetadataRoute } from 'next'
import { qGranPrixYears, qSitemapArticles } from '@/lib/queries'
import { client } from '@/lib/sanity'
import { articlePath, siteUrl } from '@/lib/seo'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fail revalidation rather than replacing a complete sitemap with an empty archive.
  const [articles, years] = await Promise.all([
    client.fetch<{ slug: string; updatedAt: string }[]>(qSitemapArticles, {}, { next: { revalidate: 300 } }),
    client.fetch<number[]>(qGranPrixYears, {}, { next: { revalidate: 300 } }),
  ])
  const pages = ['/', '/notizie', '/tesseramento', '/settore-giovanile', '/sponsor', '/gran-prix']
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...years.slice(1).map((year) => ({ url: siteUrl + '/gran-prix/' + year })),
    ...articles.map((a) => ({ url: siteUrl + articlePath(a.slug), lastModified: a.updatedAt })),
  ]
}
