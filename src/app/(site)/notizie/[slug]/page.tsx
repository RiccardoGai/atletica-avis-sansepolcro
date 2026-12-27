import type { Metadata } from 'next'
import { NewsData } from '@/components/StructuredData'
import { articlePath, articleDescription, pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { LargePhoto, PhotoButton, PhotoGallery } from '@/components/PhotoGallery'
import { RichText } from '@/components/RichText'
import { SanityPhoto } from '@/components/SanityPhoto'
import { categoryNames, longDate } from '@/lib/format'
import { qArticle, qArticleSlugs, qOtherNews, type Article, type ArticleSummary, type SanityImage } from '@/lib/queries'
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

  // The cover opens the article: skip its copy inside the text, left by the import from the old site.
  const cover = article.cover?.asset ? article.cover : null
  const body = ((article.body ?? []) as (SanityImage & { _type: string })[]).filter(
    (block) => block._type !== 'image' || (block.asset && block.asset._ref !== cover?.asset?._ref),
  )
  const morePhotos = (article.photos ?? []).filter((photo) => photo.asset)
  const gallery: SanityImage[] = [
    ...(cover ? [cover] : []),
    ...body.filter((block) => block._type === 'image'),
    ...morePhotos,
  ]

  return (
    <>
      <NewsData article={article} />
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { href: '/notizie', label: 'Notizie' }, { label: article.title }]}
        title={article.title}
        subtitle={subtitle}
      />
      <div className="wrap flex flex-wrap gap-12 pt-6 md:pt-10">
        <article className="rich-text max-w-190 min-w-0 flex-[1_1_640px]">
          <PhotoGallery photos={gallery}>
            {cover ? (
              <div className="mb-6">
                <LargePhoto photo={cover} index={0} priority />
              </div>
            ) : null}
            {article.summary ? <p className="lead">{article.summary}</p> : null}
            <RichText value={body} gallery={gallery} />
            {morePhotos.length ? (
              <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                {morePhotos.map((photo) => (
                  <PhotoButton
                    key={photo._key}
                    photo={photo}
                    index={gallery.indexOf(photo)}
                    sizes="(max-width: 860px) 100vw, 760px"
                    className="max-w-[calc(var(--ratio)*480px)] min-w-0 grow-(--ratio) basis-[calc(var(--ratio)*200px)] md:basis-[calc(var(--ratio)*240px)]"
                  />
                ))}
              </div>
            ) : null}
          </PhotoGallery>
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
