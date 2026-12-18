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
      <div className="contenitore flex flex-wrap gap-12 pt-16">
        <article className="articolo min-w-0 flex-[1_1_640px] max-w-190">
          {articolo.sommario ? <p className="attacco">{articolo.sommario}</p> : null}
          <Testo valore={articolo.corpo} />
          {articolo.foto?.length ? (
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {articolo.foto.map((f) => (
                <figure key={f._key} className="m-0">
                  <div className="relative aspect-square overflow-hidden rounded-raggio bg-blu-100">
                    <FotoSanity immagine={f} sizes="(max-width: 640px) 50vw, 250px" />
                  </div>
                  {f.didascalia ? <figcaption className="didascalia">{f.didascalia}</figcaption> : null}
                </figure>
              ))}
            </div>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
        </article>
        {altre.length ? (
          <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6 md:max-w-95" aria-label="Altre notizie">
            <div>
              <span className="nastro nastro--notte">Altre notizie</span>
              <div className="mt-4.5">
                {altre.map((a) => (
                  <Link key={a._id} href={`/notizie/${a.slug}`} className="flex items-center gap-3.5 border-b border-bordo py-3.5">
                    <span className="relative h-18 flex-[0_0_96px] overflow-hidden rounded-[3px] bg-blu-100">
                      <FotoSanity immagine={a.copertina} alt="" sizes="96px" />
                    </span>
                    <span>
                      <span className="block text-[12px] text-grigio-600">{dataEstesa(a.data)}</span>
                      <span className="display block text-[26px] leading-[1.05]">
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
