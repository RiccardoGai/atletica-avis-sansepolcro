import Link from 'next/link'
import type {Impostazioni} from '@/lib/queries'

export function Piede({impostazioni}: {impostazioni: Impostazioni | null}) {
  const triathlon = impostazioni?.linkTriathlon || 'https://www.triathlonaltotevere.it/'
  const anno = new Date().getFullYear()
  return (
    <footer className="mt-24 bg-blu-700 text-[14px] text-blu-100">
      <div className="contenitore">
        <div className="flex flex-wrap justify-between gap-x-18 gap-y-10 pt-16">
          <div className="max-w-85">
            <div className="display text-[38px] text-white">
              {impostazioni?.nomeSocieta || 'Atletica Avis Sansepolcro'}
            </div>
            <p className="mt-2.5 mb-0">Società sportiva dilettantistica di atletica leggera. Sansepolcro (AR).</p>
            {impostazioni?.impianto ? <p className="mt-2.5 mb-0 whitespace-pre-line">{impostazioni.impianto}</p> : null}
            {impostazioni?.email ? (
              <p className="mt-2.5 mb-0">
                <a href={`mailto:${impostazioni.email}`}>{impostazioni.email}</a>
              </p>
            ) : null}
            {impostazioni?.telefono ? <p className="mt-1 mb-0">{impostazioni.telefono}</p> : null}
          </div>
          <div className="flex flex-col [&>a]:py-1.25 [&>a:hover]:text-white [&>a:hover]:underline">
            <span className="display mb-1.5 text-[24px] text-white">
              Sito
            </span>
            <Link href="/notizie">Notizie</Link>
            <Link href="/gran-prix">Gran Prix</Link>
            <Link href="/tesserati">Elenco tesserati</Link>
            <Link href="/settore-giovanile">Settore giovanile</Link>
          </div>
          <div className="flex flex-col [&>a]:py-1.25 [&>a:hover]:text-white [&>a:hover]:underline">
            <span className="display mb-1.5 text-[24px] text-white">
              Seguici
            </span>
            {(impostazioni?.social ?? []).map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.nome}
              </a>
            ))}
            <a href={triathlon} target="_blank" rel="noopener noreferrer">
              Triathlon Altotevere ↗
            </a>
          </div>
        </div>
        <div className="mt-11 flex flex-wrap justify-between gap-2 border-t border-blu-400 pt-5 pb-7 text-[13px]">
          <span>© {anno} Atletica Avis Sansepolcro ASD</span>
          <Link href="/studio">Area redazione</Link>
        </div>
      </div>
    </footer>
  )
}
