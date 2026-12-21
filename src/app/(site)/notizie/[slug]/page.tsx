import type { Metadata } from 'next'
import { NewsData } from '@/components/StructuredData'
import { articlePath, articleDescription, pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { SanityPhoto } from '@/components/SanityPhoto'
import { categoryNames, longDate } from '@/lib/format'
import { qArticle, qArticleSlugs, qOtherNews, type Article, type ArticleSummary } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export async function generateStaticParams() {
  const slugs = await fetchSanity<string[]>(qArticleSlugs, {}, [])
  return slugs.map((s) => ({ slug: s }))
}

export async function generateMetadata({ params }: PageProps<'/notizie/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const article = await fetchSanity<Article | null>(qArticle, { slug }, null)
  if (!article) return { title: 'Notizia non trovata' }
  return pageMetadata(articlePath(article.slug), article.title, articleDescription(article), article)
}

export default async function ArticlePage({ params }: PageProps<'/notizie/[slug]'>) {
  const { slug } = await params
  const [article, otherNews] = await Promise.all([
    fetchSanity<Article | null>(qArticle, { slug }, null),
    fetchSanity<ArticleSummary[]>(qOtherNews, { slug }, []),
  ])
  if (!article) notFound()

  const category = article.category ? categoryNames[article.category] : undefined
  const subtitle = [longDate(article.date), category].filter(Boolean).join(' · ')

  return (
    <>
      <NewsData article={article} />
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { href: '/notizie', label: 'Notizie' }, { label: article.title }]}
        title={article.title}
        subtitle={subtitle}
        sanityPhoto={article.cover}
        photo="/foto/notizie.jpg"
      />
      <div className="wrap flex flex-wrap gap-12 pt-16">
        <article className="rich-text max-w-190 min-w-0 flex-[1_1_640px]">
          {article.summary ? <p className="lead">{article.summary}</p> : null}
          <RichText value={article.body} />
          {article.photos?.length ? (
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {article.photos.map((photo) => (
                <figure key={photo._key} className="m-0">
                  <div className="relative aspect-square overflow-hidden rounded-box bg-blue-100">
                    <SanityPhoto image={photo} sizes="(max-width: 640px) 50vw, 250px" />
                  </div>
                  {photo.caption ? <figcaption className="caption">{photo.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/notizie" className="button button--outline">
              Tutte le notizie
            </Link>
          </div>
        </article>
        {otherNews.length ? (
          <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95" aria-label="Altre notizie">
            <div>
              <span className="ribbon ribbon--night">Altre notizie</span>
              <div className="mt-4.5">
                {otherNews.map((a) => (
                  <Link
                    key={a._id}
                    href={`/notizie/${a.slug}`}
                    className="flex items-center gap-3.5 border-b border-line py-3.5"
                  >
                    <span className="relative h-18 flex-[0_0_96px] overflow-hidden rounded-[3px] bg-blue-100">
                      <SanityPhoto image={a.cover} alt="" sizes="96px" />
                    </span>
                    <span>
                      <span className="block text-[12px] text-gray-600">{longDate(a.date)}</span>
                      <span className="display block text-[26px] leading-[1.05]">{a.title}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </>
  )
}
