import type { Metadata } from 'next'
import { NewsCard } from '@/components/NewsCard'
import { PageHero } from '@/components/PageHero'
import { qLatestNews, type ArticleSummary } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Notizie',
  description: 'Gare, risultati e vita di società dell’Atletica Avis Sansepolcro.',
}

export default async function NewsPage() {
  const news = await fetchSanity<ArticleSummary[]>(qLatestNews, { count: 60 }, [])
  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Notizie' }]}
        title="Notizie"
        subtitle="Gare, risultati e vita di società."
        photo="/foto/notizie.jpg"
      />
      <div className="wrap pt-6 md:pt-10">
        {news.length ? (
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {news.map((a) => (
              <NewsCard key={a._id} article={a} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="display text-[40px]">Nessuna notizia per ora</p>
          </div>
        )}
      </div>
    </>
  )
}
