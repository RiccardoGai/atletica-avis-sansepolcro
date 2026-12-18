import type {Metadata} from 'next'
import Link from 'next/link'
import {CardNotizia} from '@/components/CardNotizia'
import {Copertina} from '@/components/Copertina'
import {Testo} from '@/components/Testo'
import {qImpostazioni, qNotizieCategoria, qPaginaGiovanile, type ArticoloBreve, type Impostazioni} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Settore giovanile',
  description: 'Atletica leggera per ragazze e ragazzi a Sansepolcro: corsa, salti e lanci con gli istruttori dell’Atletica Avis.',
}

type Pagina = {titolo?: string; corpo?: unknown[]}

export default async function SettoreGiovanile() {
  const [pagina, notizie, impostazioni] = await Promise.all([
    leggi<Pagina | null>(qPaginaGiovanile, {}, null),
    leggi<ArticoloBreve[]>(qNotizieCategoria, {categoria: 'giovanile', quante: 3}, []),
    leggi<Impostazioni | null>(qImpostazioni, {}, null),
  ])

  return (
    <>
      <Copertina
        briciole={[{href: '/', label: 'Home'}, {label: 'Settore giovanile'}]}
        titolo={pagina?.titolo || 'Settore giovanile'}
        sotto="Corsa, salti e lanci per ragazze e ragazzi, con gli istruttori della società."
        foto="/foto/giovanile.jpg"
      />
      <div className="contenitore flex flex-wrap gap-12 pt-14">
        <article className="articolo min-w-0 flex-[1_1_640px] max-w-190">
          {pagina?.corpo?.length ? (
            <Testo valore={pagina.corpo} />
          ) : (
            <>
              <p className="attacco">L’atletica è il primo sport: si corre, si salta, si lancia, si gioca insieme.</p>
              <p>
                Il settore giovanile dell’Atletica Avis Sansepolcro accoglie ragazze e ragazzi che vogliono provare l’atletica leggera, con
                allenamenti di gruppo e le prime gare. Scrivici per sapere età, giorni e orari della stagione.
              </p>
            </>
          )}
        </article>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95">
          <div className="pannello pannello--blu">
            <span className="nastro nastro--bianco">Info</span>
            <h2 className="display mt-3.5 mb-2.5 text-[44px]">
              Vuoi provare?
            </h2>
            <p className="m-0">Contattaci per una prova e per l’iscrizione.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {impostazioni?.email ? (
                <a href={`mailto:${impostazioni.email}`} className="bottone bottone--bianco">
                  Scrivici
                </a>
              ) : (
                <Link href="/#iscriviti" className="bottone bottone--bianco">
                  Contatti
                </Link>
              )}
            </div>
            {impostazioni?.telefono ? <p className="mt-3.5 mb-0">Oppure chiama il {impostazioni.telefono}</p> : null}
          </div>
        </aside>
      </div>
      {notizie.length ? (
        <section className="sezione contenitore">
          <div className="mb-8.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="nastro">Notizie</span>
              <h2 className="display sezione__titolo">Dal settore giovanile</h2>
            </div>
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {notizie.map((a) => (
              <CardNotizia key={a._id} articolo={a} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
