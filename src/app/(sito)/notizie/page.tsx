import type {Metadata} from 'next'
import {CardNotizia} from '@/components/CardNotizia'
import {Copertina} from '@/components/Copertina'
import {qUltimeNotizie, type ArticoloBreve} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Notizie',
  description: 'Gare, risultati e vita di società dell’Atletica Avis Sansepolcro.',
}

export default async function Notizie() {
  const notizie = await leggi<ArticoloBreve[]>(qUltimeNotizie, {quante: 60}, [])
  return (
    <>
      <Copertina briciole={[{href: '/', label: 'Home'}, {label: 'Notizie'}]} titolo="Notizie" sotto="Gare, risultati e vita di società." foto="/foto/notizie.jpg" />
      <div className="contenitore pt-14">
        {notizie.length ? (
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {notizie.map((a) => (
              <CardNotizia key={a._id} articolo={a} />
            ))}
          </div>
        ) : (
          <div className="vuoto">
            <p className="display text-[40px]">
              Nessuna notizia per ora
            </p>
          </div>
        )}
      </div>
    </>
  )
}
