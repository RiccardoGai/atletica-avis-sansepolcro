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
    <section className="copertina">
      {fotoSanity?.asset ? (
        <FotoSanity immagine={fotoSanity} alt="" sizes="100vw" priority />
      ) : foto ? (
        <Image src={foto} alt="" fill sizes="100vw" priority className="copertina__foto" />
      ) : null}
      <div className="copertina__velo" />
      <div className="contenitore copertina__testo">
        <nav aria-label="Percorso" className="copertina__briciole">
          {briciole.map((b, i) => (
            <span key={b.label}>
              {i > 0 ? ' / ' : ''}
              {b.href ? <Link href={b.href}>{b.label}</Link> : <span aria-current="page">{b.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="display">{titolo}</h1>
        {sotto ? <p className="copertina__sotto">{sotto}</p> : null}
        <div className="copertina__barra" />
      </div>
    </section>
  )
}
