import Image from 'next/image'
import Link from 'next/link'
import {FotoSanity} from './FotoSanity'
import type {ImmagineSanity} from '@/lib/queries'

type Briciola = {href?: string; label: string}

type Props = {
  briciole: Briciola[]
  titolo: string
  sotto?: string
  /** Foto statica in /public oppure foto da Sanity. */
  foto?: string
  fotoSanity?: ImmagineSanity | null
}

/** Testata delle pagine interne: foto a tutta larghezza con velo blu e titolo bianco. */
export function Copertina({briciole, titolo, sotto, foto, fotoSanity}: Props) {
  return (
    <section className="relative overflow-hidden bg-blu-700 text-white">
      {fotoSanity?.asset ? (
        <FotoSanity immagine={fotoSanity} alt="" sizes="100vw" priority />
      ) : foto ? (
        <Image src={foto} alt="" fill sizes="100vw" priority className="object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-blu-700/74" />
      <div className="contenitore relative pt-[clamp(56px,8vw,88px)] pb-[clamp(48px,7vw,80px)]">
        <nav aria-label="Percorso" className="text-[13px] tracking-[0.06em] text-blu-100">
          {briciole.map((b, i) => (
            <span key={b.label}>
              {i > 0 ? ' / ' : ''}
              {b.href ? <Link href={b.href} className="hover:underline">{b.label}</Link> : <span aria-current="page">{b.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="display mt-3.5 max-w-225 text-[clamp(48px,7vw,96px)] text-white">{titolo}</h1>
        {sotto ? <p className="mt-4.5 mb-0 max-w-140 text-[17px]">{sotto}</p> : null}
        <div className="mt-6.5 h-1.25 w-16 bg-white" />
      </div>
    </section>
  )
}
