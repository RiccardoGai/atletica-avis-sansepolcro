import type { Article, SiteSettings } from '@/lib/queries'
import { articleDescription, articlePath, clubName, siteUrl } from '@/lib/seo'

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export function ClubData({ settings }: { settings: SiteSettings | null }) {
  return (
    <JsonLd
      data={{
        '@type': 'SportsOrganization',
        '@id': siteUrl + '/#societa',
        name: settings?.clubName || clubName,
        url: siteUrl + '/',
        sport: 'Atletica leggera',
        logo: settings?.logoUrl || undefined,
        email: settings?.email || undefined,
        telephone: settings?.phone || undefined,
        address: {
          '@type': 'PostalAddress',
          streetAddress: settings?.venue || undefined,
          addressLocality: 'Sansepolcro',
          addressRegion: 'Toscana',
          addressCountry: 'IT',
        },
        sameAs: settings?.social?.map((s) => s.url),
      }}
    />
  )
}

export function NewsData({ article }: { article: Article }) {
  const publisher = { '@type': 'SportsOrganization', '@id': siteUrl + '/#societa', name: clubName, url: siteUrl + '/' }
  return (
    <JsonLd
      data={{
        '@type': 'NewsArticle',
        headline: article.title,
        description: articleDescription(article),
        mainEntityOfPage: siteUrl + articlePath(article.slug),
        datePublished: article.date,
        dateModified: article.updatedAt,
        image: article.coverUrl || undefined,
        publisher,
      }}
    />
  )
}
