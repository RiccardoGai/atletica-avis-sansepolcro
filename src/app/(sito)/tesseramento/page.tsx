import type {Metadata} from 'next'
import Link from 'next/link'
import {Copertina} from '@/components/Copertina'
import {Testo} from '@/components/Testo'
import {qDocumenti, qImpostazioni, qPaginaSezione, type Documento, type Impostazioni} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Tesseramento',
  description: 'Come iscriversi all’Atletica Avis Sansepolcro: primo tesseramento e rinnovo, documenti e moduli.',
}

type Pagina = {titolo?: string; corpo?: unknown[]}

export default async function Tesseramento() {
  const [pagina, moduli, impostazioni] = await Promise.all([
    leggi<Pagina | null>(qPaginaSezione, {sezione: 'tesseramento'}, null),
    leggi<Documento[]>(qDocumenti, {categoria: 'modulo'}, []),
    leggi<Impostazioni | null>(qImpostazioni, {}, null),
  ])

  return (
    <>
      <Copertina
        briciole={[{href: '/', label: 'Home'}, {label: 'Tesseramento'}]}
        titolo={pagina?.titolo || 'Tesseramento'}
        sotto="Primo tesseramento e rinnovo: cosa serve e come inviarlo."
        foto="/foto/iscrizioni.jpg"
      />
      <div className="contenitore flex flex-wrap gap-12 pt-14">
        <article className="articolo min-w-0 flex-[1_1_640px] max-w-190">
          {pagina?.corpo?.length ? (
            <Testo valore={pagina.corpo} />
          ) : (
            <p className="attacco">Le istruzioni per il tesseramento saranno pubblicate a breve. Per informazioni scrivici.</p>
          )}
        </article>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          <div className="pannello pannello--blu" id="modulo">
            <span className="nastro nastro--bianco">Moduli</span>
            <h2 className="display mt-3.5 mb-2.5 text-[44px]">
              Da scaricare
            </h2>
            {moduli.length ? (
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {moduli
                  .filter((m) => m.url)
                  .map((m) => (
                    <li key={m._id}>
                      <a href={`${m.url}?dl=`} className="bottone bottone--bianco w-full">
                        {m.titolo}
                        {m.estensione ? ` (.${m.estensione})` : ''}
                      </a>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="m-0">Il modulo sarà disponibile a breve.</p>
            )}
          </div>
          <div className="pannello">
            <h2 className="display mb-2 text-[36px]">
              Domande?
            </h2>
            {impostazioni?.email ? (
              <p className="m-0">
                Scrivi a <a href={`mailto:${impostazioni.email}`}>{impostazioni.email}</a>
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
