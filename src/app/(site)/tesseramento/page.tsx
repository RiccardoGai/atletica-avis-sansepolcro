import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { qSettings, qSponsors, qTesseramento, type SiteSettings, type Sponsor, type Tesseramento } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export const metadata = pageMetadata(
  '/tesseramento',
  'Tesseramento',
  'Come iscriversi all’Atletica Avis Sansepolcro: quote, primo tesseramento e rinnovo, documenti e moduli.',
)

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

const linkClass = 'text-action underline hover:no-underline'

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`mt-1 shrink-0 ${className ?? ''}`}
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  )
}

export default async function MembershipPage() {
  const [membership, settings, sponsors] = await Promise.all([
    fetchSanity<Tesseramento | null>(qTesseramento, {}, null),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
    fetchSanity<Sponsor[]>(qSponsors, {}, []),
  ])
  const discounts = sponsors.filter((s) => s.descrizione)
  const forms = membership?.forms ?? []
  const prices = membership?.prices ?? []
  const included = membership?.included ?? []
  const paidExtras = membership?.paidExtras ?? []

  return (
    <>
      <PageHero
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Tesseramento' }]}
        title={membership?.title || 'Tesseramento'}
        subtitle="Primo tesseramento e rinnovo: quote, cosa serve e come inviarlo."
        photo="/foto/iscrizioni.jpg"
      />

      <div className="wrap pt-6 md:pt-10">
        {prices.length ? (
          <section aria-labelledby="quote">
            <h2 id="quote" className="display section__title">
              Quanto costa
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {prices.map((p) => (
                <div key={p.name} className={`panel relative flex flex-col ${p.featured ? 'ring-2 ring-action' : ''}`}>
                  {p.featured ? <span className="ribbon ribbon--night absolute -top-3 right-5">Offerta</span> : null}
                  <span className="eyebrow">{p.name}</span>
                  <span className={`display mt-2 text-[64px] leading-none ${p.featured ? 'text-action' : ''}`}>
                    {euro.format(p.price)}
                  </span>
                  {p.note ? <p className="mt-3 mb-0 text-[15px] text-gray-600">{p.note}</p> : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <article id="istruzioni" className="rich-text min-w-0 lg:col-span-2">
            <h2 className="display section__title">Documenti e invio</h2>
            {membership?.body?.length ? (
              <RichText value={membership.body} />
            ) : (
              <p className="lead">
                Le istruzioni per il tesseramento saranno pubblicate a breve. Per informazioni scrivici.
              </p>
            )}
          </article>
          <aside className="flex min-w-0 flex-col gap-6 wrap-anywhere lg:col-span-1">
            <div className="panel panel--blue" id="modulo">
              <span className="ribbon ribbon--white">Moduli</span>
              <h2 className="display mt-3.5 mb-2.5 text-[36px]">Da scaricare</h2>
              {forms.length ? (
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {forms
                    .filter((f) => f.url)
                    .map((f) => (
                      <li key={f.title}>
                        <a href={`${f.url}?dl=`} className="button button--white w-full">
                          {f.title}
                          {f.extension ? ` (.${f.extension})` : ''}
                        </a>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="m-0">Il modulo sarà disponibile a breve.</p>
              )}
            </div>
            {included.length || paidExtras.length ? (
              <div className="panel" id="comprende">
                <span className="ribbon">Cosa comprende</span>
                <h2 className="display mt-3.5 mb-2.5 text-[36px]">Oltre al tesseramento</h2>
                {included.length ? (
                  <>
                    <h3 className="display text-[28px]">Incluso nella quota</h3>
                    <ul className="mt-3 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.6]">
                      {included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckIcon className="text-action" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {paidExtras.length ? (
                  <>
                    <h3 className="display mt-6 text-[28px]">A pagamento</h3>
                    <ul className="mt-3 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.6]">
                      {paidExtras.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[12px] font-semibold text-action"
                          >
                            €
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            ) : null}
            <div className="panel">
              <h2 className="display mb-2 text-[36px]">Domande?</h2>
              {settings?.email ? (
                <p className="m-0">
                  Scrivi a{' '}
                  <a href={`mailto:${settings.email}`} className={linkClass}>
                    {settings.email}
                  </a>
                </p>
              ) : (
                <Link href="/#iscriviti" className={linkClass}>
                  Contatti
                </Link>
              )}
            </div>
            <div className="panel" id="sponsor">
              <h2 className="display mb-2 text-[36px]">Convenzioni per i soci</h2>
              {discounts.length ? (
                <>
                  <ul className="mt-3 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.6]">
                    {discounts.map((s) => (
                      <li key={s._id}>
                        <strong>{s.nome}</strong>: {s.descrizione}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 mb-0">
                    <Link href="/sponsor" className={linkClass}>
                      Vedi tutti gli sponsor
                    </Link>
                  </p>
                </>
              ) : (
                <p className="m-0">
                  Alcuni sponsor riservano vantaggi ai tesserati: scopri quali su{' '}
                  <Link href="/sponsor" className={linkClass}>
                    Sponsor e convenzioni
                  </Link>
                  .
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
