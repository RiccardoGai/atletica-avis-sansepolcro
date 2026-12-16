import {Piede} from '@/components/Piede'
import {Testata} from '@/components/Testata'
import {qImpostazioni, type Impostazioni} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export default async function LayoutSito({children}: LayoutProps<'/'>) {
  const impostazioni = await leggi<Impostazioni | null>(qImpostazioni, {}, null)
  return (
    <>
      <a href="#contenuto" className="salta">
        Vai al contenuto
      </a>
      <Testata />
      <main id="contenuto">{children}</main>
      <Piede impostazioni={impostazioni} />
    </>
  )
}
