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
      <div className="contenitore colonne" style={{paddingTop: 56}}>
        <article className="colonne__principale articolo" style={{maxWidth: 760}}>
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
        <aside className="colonne__lato">
          <div className="pannello pannello--blu">
            <span className="nastro nastro--bianco">Info</span>
            <h2 className="display" style={{fontSize: 44, margin: '14px 0 10px'}}>
              Vuoi provare?
            </h2>
            <p style={{margin: 0}}>Contattaci per una prova e per l’iscrizione.</p>
            <div className="bottoni" style={{marginTop: 20}}>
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
            {impostazioni?.telefono ? <p style={{margin: '14px 0 0'}}>Oppure chiama il {impostazioni.telefono}</p> : null}
          </div>
        </aside>
      </div>
      {notizie.length ? (
        <section className="sezione contenitore">
          <div className="sezione__testa">
            <div>
              <span className="nastro">Notizie</span>
              <h2 className="display sezione__titolo">Dal settore giovanile</h2>
            </div>
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
          <div className="griglia-3">
            {notizie.map((a) => (
              <CardNotizia key={a._id} articolo={a} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
