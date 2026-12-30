import { pageMetadata } from '@/lib/seo'
import { DownloadList } from '@/components/DownloadList'
import { PageHero } from '@/components/PageHero'
import { SanityPhoto } from '@/components/SanityPhoto'
import { SocialIcon } from '@/components/SocialIcon'
import { qSettings, qSponsorPage, qSponsors, type SiteSettings, type Sponsor, type SponsorPage } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export const metadata = pageMetadata(
  '/sponsor',
  'Sponsor e convenzioni',
  'Gli sponsor dell’Atletica Avis Sansepolcro e le convenzioni riservate ai soci.',
)

export default async function SponsorsPage() {
  const [sponsors, page, settings] = await Promise.all([
    fetchSanity<Sponsor[]>(qSponsors, {}, []),
    fetchSanity<SponsorPage | null>(qSponsorPage, {}, null),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
  ])

  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Sponsor e convenzioni' }]}
        title="Sponsor e convenzioni"
        subtitle="Chi sostiene la nostra società e le convenzioni riservate ai tesserati."
        photo="/foto/squadra.jpg"
      />
      <div className="wrap pt-6 md:pt-10">
        {sponsors.length ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((s) => (
              <div key={s._id} className="panel flex flex-col items-center gap-3 p-7 text-center">
                {s.logo?.asset?._ref ? (
                  <div className="relative h-20 w-40">
                    <SanityPhoto image={s.logo} sizes="160px" alt={s.logo.alt || s.nome} fit="contain" />
                  </div>
                ) : (
                  <span className="display text-[32px]">{s.nome}</span>
                )}
                {s.logo?.asset?._ref ? <span className="font-semibold">{s.nome}</span> : null}
                {s.descrizione ? <p className="m-0 text-[15px]">{s.descrizione}</p> : null}
                {s.url || s.instagram || s.facebook ? (
                  <div className="mt-auto flex w-full flex-col items-center gap-2">
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="button w-full">
                        Visita il sito ↗
                      </a>
                    ) : null}
                    {s.instagram || s.facebook ? (
                      <div className="flex gap-3">
                        {s.instagram ? <SocialIcon network="instagram" url={s.instagram} owner={s.nome} /> : null}
                        {s.facebook ? <SocialIcon network="facebook" url={s.facebook} owner={s.nome} /> : null}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="lead max-w-140">
            Al momento non ci sono sponsor da mostrare. Vuoi supportare la nostra società? Scrivici a{' '}
            <a href={`mailto:${settings?.email || ''}`}>{settings?.email || 'la nostra email'}</a>.
          </p>
        )}
        {page?.text ? (
          <section className="panel panel--blue mt-10 flex flex-wrap items-center gap-8">
            <div className="min-w-0 flex-[1_1_420px]">
              <span className="ribbon ribbon--white">Diventa sponsor</span>
              <h2 className="display mt-3.5 mb-2.5 text-[44px]">{page.title}</h2>
              <p className="m-0 max-w-160 whitespace-pre-line">{page.text}</p>
            </div>
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 md:max-w-110">
              {page.files?.length ? <DownloadList files={page.files} /> : null}
              {settings?.email ? (
                <a href={`mailto:${settings.email}?subject=Sponsorizzazione`} className="button button--white">
                  Scrivici
                </a>
              ) : null}
            </div>
          </section>
        ) : null}
      </div>
    </>
  )
}
