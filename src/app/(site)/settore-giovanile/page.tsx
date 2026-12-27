import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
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

/** Shown until the "Settore giovanile" document is published in the Studio. Source: the club's flyer for 2026/27. */
const defaultDetails: YouthPage = {
  ages: 'Ragazze e ragazzi nati nel 2013, 2014 e 2015',
  location: 'Stadio Campo Tevere, Sansepolcro (all’aria aperta)',
  schedule: 'Lunedì, martedì e giovedì, dalle 15:00 alle 16:45',
}

export default async function YouthPage() {
  const [page, news, settings] = await Promise.all([
    fetchSanity<YouthPage | null>(qSettoreGiovanile, {}, null),
    fetchSanity<ArticleSummary[]>(qNewsByCategory, { category: 'giovanile', count: 3 }, []),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
  ])

  const details = page ?? defaultDetails
  const info = [
    ['Età', details.ages],
    ['Dove', details.location],
    ['Giorni e orari', details.schedule],
    ['Quota', details.fee],
  ].filter(([, value]) => value)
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
          {page?.body?.length ? (
            <RichText value={page.body} />
          ) : (
            <>
              <p className="lead">L’atletica è il primo sport: si corre, si salta, si lancia, si gioca insieme.</p>
              <p>
                Il settore giovanile dell’Atletica Avis Sansepolcro accoglie ragazze e ragazzi che vogliono provare
                l’atletica leggera, con allenamenti di gruppo e le prime gare. Non serve avere già fatto sport: si parte
                dalle basi e ognuno va avanti con i propri tempi.
              </p>
              <h2>Cosa si fa</h2>
              <p>
                L’atletica comprende tante discipline diverse, e da piccoli è bello provarle tutte prima di scegliere la
                propria:
              </p>
              <ul>
                <li>
                  <strong>Corsa</strong>: velocità, resistenza, ostacoli e staffette.
                </li>
                <li>
                  <strong>Salti</strong>: in lungo e in alto, per imparare a usare rincorsa e slancio.
                </li>
                <li>
                  <strong>Lanci</strong>: coordinazione e tecnica, prima ancora della forza.
                </li>
              </ul>
              <h2>Chi segue i ragazzi</h2>
              <p>
                Il corso è un centro di avviamento allo sport, organizzato con il Comune di Sansepolcro e la SSD Vivi
                Altotevere. Lo tengono insegnanti di educazione fisica e istruttori qualificati FIDAL, la Federazione
                Italiana di Atletica Leggera.
              </p>
              <h2>Come iniziare</h2>
              <p>
                Il modo migliore per capire se l’atletica piace è venire al campo: la prova è gratuita. Bastano scarpe
                da ginnastica, abiti comodi e una borraccia d’acqua. Scrivici e ci mettiamo d’accordo sul giorno.
              </p>
            </>
          )}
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
