import type {Metadata} from 'next'
import {Copertina} from '@/components/Copertina'
import {qTesserati, type AtletaElenco} from '@/lib/queries'
import {leggi} from '@/lib/sanity'
import {ElencoTesserati} from './ElencoTesserati'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Tesserati',
  description: 'Gli atleti dell’Atletica Avis Sansepolcro: nome e categoria.',
}

export default async function Tesserati() {
  const atleti = await leggi<AtletaElenco[]>(qTesserati, {}, [])
  return (
    <>
      <Copertina
        briciole={[{href: '/', label: 'Home'}, {label: 'Tesserati'}]}
        titolo="Elenco tesserati"
        sotto="Nome e categoria. I minorenni e chi non ha dato il consenso compaiono solo con le iniziali."
        foto="/foto/tesserati.jpg"
      />
      <div className="contenitore" style={{paddingTop: 56}}>
        <ElencoTesserati atleti={atleti} />
      </div>
    </>
  )
}
