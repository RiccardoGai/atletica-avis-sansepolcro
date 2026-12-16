import Link from 'next/link'
import {FotoSanity} from './FotoSanity'
import {dataEstesa} from '@/lib/formato'
import type {ArticoloBreve} from '@/lib/queries'

export function CardNotizia({articolo, grande}: {articolo: ArticoloBreve; grande?: boolean}) {
  return (
    <Link href={`/notizie/${articolo.slug}`} className="notizia">
      <div className="notizia__foto">
        <FotoSanity immagine={articolo.copertina} alt="" sizes={grande ? '(max-width: 860px) 100vw, 50vw' : '(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw'} />
      </div>
      <div className="notizia__testo">
        <div className="notizia__data">{dataEstesa(articolo.data)}</div>
        <h3 className="display">{articolo.titolo}</h3>
        {articolo.sommario ? <p className="notizia__sommario">{articolo.sommario}</p> : null}
      </div>
    </Link>
  )
}
