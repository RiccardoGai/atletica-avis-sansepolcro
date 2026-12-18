import {Piede} from '@/components/Piede'
import {Testata} from '@/components/Testata'
import {qImpostazioni, type Impostazioni} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export default async function LayoutSito({children}: LayoutProps<'/'>) {
  const impostazioni = await leggi<Impostazioni | null>(qImpostazioni, {}, null)
  return (
    <>
      <a href="#contenuto" className="absolute top-2 -left-[9999px] z-100 rounded-raggio bg-azione px-4 py-2.5 text-white focus:left-2">
        Vai al contenuto
      </a>
      <Testata />
      <main id="contenuto">{children}</main>
      <Piede impostazioni={impostazioni} />
    </>
  )
}
