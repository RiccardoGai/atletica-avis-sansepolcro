import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Copertina} from '@/components/Copertina'
import {FotoSanity} from '@/components/FotoSanity'
import {Testo} from '@/components/Testo'
import {dataEstesa, nomiCategorie} from '@/lib/formato'
import {qAltreNotizie, qArticolo, qSlugArticoli, type Articolo, type ArticoloBreve} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export const revalidate = 300

export async function generateStaticParams() {
  const slug = await leggi<string[]>(qSlugArticoli, {}, [])
  return slug.map((s) => ({slug: s}))
}

export async function generateMetadata({params}: PageProps<'/notizie/[slug]'>): Promise<Metadata> {
  const {slug} = await params
  const articolo = await leggi<Articolo | null>(qArticolo, {slug}, null)
  if (!articolo) return {title: 'Notizia non trovata'}
  return {title: articolo.titolo, description: articolo.sommario || undefined}
}

export default async function PaginaArticolo({params}: PageProps<'/notizie/[slug]'>) {
  const {slug} = await params
  const [articolo, altre] = await Promise.all([
    leggi<Articolo | null>(qArticolo, {slug}, null),
    leggi<ArticoloBreve[]>(qAltreNotizie, {slug}, []),
  ])
  if (!articolo) notFound()

  const categoria = articolo.categoria ? nomiCategorie[articolo.categoria] : undefined
  const sotto = [dataEstesa(articolo.data), categoria].filter(Boolean).join(' · ')

  return (
    <>
      <Copertina
        briciole={[{href: '/', label: 'Home'}, {href: '/notizie', label: 'Notizie'}, {label: articolo.titolo}]}
        titolo={articolo.titolo}
        sotto={sotto}
        fotoSanity={articolo.copertina}
        foto="/foto/notizie.jpg"
      />
      <div className="contenitore colonne" style={{paddingTop: 64}}>
        <article className="colonne__principale articolo" style={{maxWidth: 760}}>
          {articolo.sommario ? <p className="attacco">{articolo.sommario}</p> : null}
          <Testo valore={articolo.corpo} />
          {articolo.foto?.length ? (
            <div className="galleria">
              {articolo.foto.map((f) => (
                <figure key={f._key} style={{margin: 0}}>
                  <div style={{position: 'relative', aspectRatio: '1 / 1', borderRadius: 4, overflow: 'hidden', background: 'var(--blu-100)'}}>
                    <FotoSanity immagine={f} sizes="(max-width: 640px) 50vw, 250px" />
                  </div>
                  {f.didascalia ? <figcaption className="didascalia">{f.didascalia}</figcaption> : null}
                </figure>
              ))}
            </div>
          ) : null}
          <div className="bottoni" style={{marginTop: 40}}>
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
        </article>
        {altre.length ? (
          <aside className="colonne__lato" aria-label="Altre notizie">
            <div>
              <span className="nastro nastro--notte">Altre notizie</span>
              <div className="altre" style={{marginTop: 18}}>
                {altre.map((a) => (
                  <Link key={a._id} href={`/notizie/${a.slug}`}>
                    <span className="altre__foto">
                      <FotoSanity immagine={a.copertina} alt="" sizes="96px" />
                    </span>
                    <span>
                      <span style={{display: 'block', fontSize: 12, color: 'var(--grigio-600)'}}>{dataEstesa(a.data)}</span>
                      <span className="display" style={{display: 'block', fontSize: 26, lineHeight: 1.05}}>
                        {a.titolo}
                      </span>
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
