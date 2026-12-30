import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { DownloadList } from '@/components/DownloadList'
import { NewsCard } from '@/components/NewsCard'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import {
  qNewsByCategory,
  qSettings,
  qSettoreGiovanile,
  type ArticleSummary,
  type SiteSettings,
  type YouthPage,
} from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export const metadata = pageMetadata(
  '/settore-giovanile',
  'Settore giovanile',
  'Atletica leggera per ragazze e ragazzi a Sansepolcro: corsa, salti e lanci con gli istruttori dell’Atletica Avis.',
)

export default async function YouthPage() {
  const [page, news, settings] = await Promise.all([
    fetchSanity<YouthPage | null>(qSettoreGiovanile, {}, null),
    fetchSanity<ArticleSummary[]>(qNewsByCategory, { category: 'giovanile', count: 3 }, []),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
  ])

  const info = [
    ['Dove', page?.location],
    ['Quota', page?.fee],
  ].filter(([, value]) => value)
  const courses = page?.courses ?? []
  const flyers = page?.flyers ?? []
  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Settore giovanile' }]}
        title={page?.title || 'Settore giovanile'}
        subtitle="Corsa, salti e lanci per ragazze e ragazzi, con gli istruttori della società."
        photo="/foto/giovanile.jpg"
      />
      <div className="wrap flex flex-wrap gap-6 pt-6 md:pt-10">
        <article className="rich-text max-w-190 min-w-0 flex-[1_1_640px]">
          {courses.length ? (
            <div className="mb-6 grid gap-4">
              {courses.map((course) => (
                <section key={course._key} className="panel">
                  <h2 className="display m-0 text-[32px]">{course.name}</h2>
                  <p className="mt-1 mb-3 font-semibold text-action">{course.ages}</p>
                  <p className="m-0 whitespace-pre-line">{course.schedule}</p>
                  {course.start ? <p className="m-0 text-[15px] text-gray-600">{course.start}</p> : null}
                  {course.activity ? <p className="mt-3 mb-0 text-[15px]">{course.activity}</p> : null}
                </section>
              ))}
            </div>
          ) : null}
          {info.length ? (
            <dl className="panel m-0 mb-6">
              {info.map(([label, value]) => (
                <div key={label} className="py-2">
                  <dt className="eyebrow">{label}</dt>
                  <dd className="m-0 whitespace-pre-line">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <RichText value={page?.body} />
        </article>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          <div className="panel panel--blue">
            <span className="ribbon ribbon--white">Info</span>
            <h2 className="display mt-3.5 mb-2.5 text-[44px]">Vuoi provare?</h2>
            <p className="m-0">
              Scrivici per concordare una prova o per chiedere altre informazioni, per esempio sulla quota.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {settings?.email ? (
                <a
                  href={`mailto:${settings.email}?subject=Prova%20settore%20giovanile`}
                  className="button button--white"
                >
                  Richiedi una prova
                </a>
              ) : (
                <Link href="/#iscriviti" className="button button--white">
                  Contatti
                </Link>
              )}
            </div>
            {settings?.phone ? (
              <p className="mt-3.5 mb-0">
                Oppure chiama{' '}
                <a className="underline" href={`tel:${settings.phone}`}>
                  {settings.phone}
                </a>
              </p>
            ) : null}
          </div>
          {flyers.length ? (
            <div className="panel panel--blue">
              <span className="ribbon ribbon--white">Volantini</span>
              <h2 className="display mt-3.5 mb-2.5 text-[36px]">Da scaricare</h2>
              <DownloadList files={flyers} />
            </div>
          ) : null}
        </aside>
      </div>
      {news.length ? (
        <section className="section wrap">
          <div className="mb-8.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="ribbon">Notizie</span>
              <h2 className="display section__title">Dal settore giovanile</h2>
            </div>
            <Link href="/notizie" className="button button--outline">
              Tutte le notizie
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {news.map((a) => (
              <NewsCard key={a._id} article={a} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
