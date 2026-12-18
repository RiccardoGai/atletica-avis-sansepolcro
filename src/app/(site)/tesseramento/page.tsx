import type {Metadata} from 'next'
import Link from 'next/link'
import {PageHero} from '@/components/PageHero'
import {RichText} from '@/components/RichText'
import {qDownloads, qPageBySection, qSettings, type Download, type Page, type SiteSettings} from '@/lib/queries'
import {fetchSanity} from '@/lib/sanity'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Tesseramento',
  description: 'Come iscriversi all’Atletica Avis Sansepolcro: primo tesseramento e rinnovo, documenti e moduli.',
}

export default async function MembershipPage() {
  const [page, forms, settings] = await Promise.all([
    fetchSanity<Page | null>(qPageBySection, {section: 'tesseramento'}, null),
    fetchSanity<Download[]>(qDownloads, {category: 'modulo'}, []),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
  ])

  return (
    <>
      <PageHero
        breadcrumbs={[{href: '/', label: 'Home'}, {label: 'Tesseramento'}]}
        title={page?.title || 'Tesseramento'}
        subtitle="Primo tesseramento e rinnovo: cosa serve e come inviarlo."
        photo="/foto/iscrizioni.jpg"
      />
      <div className="wrap flex flex-wrap gap-12 pt-14">
        <article className="rich-text min-w-0 flex-[1_1_640px] max-w-190">
          {page?.body?.length ? (
            <RichText value={page.body} />
          ) : (
            <p className="lead">Le istruzioni per il tesseramento saranno pubblicate a breve. Per informazioni scrivici.</p>
          )}
        </article>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          <div className="panel panel--blue" id="modulo">
            <span className="ribbon ribbon--white">Moduli</span>
            <h2 className="display mt-3.5 mb-2.5 text-[44px]">Da scaricare</h2>
            {forms.length ? (
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {forms
                  .filter((f) => f.url)
                  .map((f) => (
                    <li key={f._id}>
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
          <div className="panel">
            <h2 className="display mb-2 text-[36px]">Domande?</h2>
            {settings?.email ? (
              <p className="m-0">
                Scrivi a <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            ) : (
              <Link href="/#iscriviti">Contatti</Link>
            )}
          </div>
        </aside>
      </div>
    </>
  )
}
