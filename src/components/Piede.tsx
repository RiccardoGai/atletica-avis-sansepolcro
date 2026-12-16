import Link from 'next/link'
import type {Impostazioni} from '@/lib/queries'

export function Piede({impostazioni}: {impostazioni: Impostazioni | null}) {
  const triathlon = impostazioni?.linkTriathlon || 'https://www.triathlonaltotevere.it/'
  const anno = new Date().getFullYear()
  return (
    <footer className="piede">
      <div className="contenitore">
        <div className="piede__colonne">
          <div style={{maxWidth: 340}}>
            <div className="display" style={{fontSize: 38}}>
              {impostazioni?.nomeSocieta || 'Atletica Avis Sansepolcro'}
            </div>
            <p style={{margin: '10px 0 0'}}>Società sportiva dilettantistica di atletica leggera. Sansepolcro (AR).</p>
            {impostazioni?.impianto ? <p style={{margin: '10px 0 0', whiteSpace: 'pre-line'}}>{impostazioni.impianto}</p> : null}
            {impostazioni?.email ? (
              <p style={{margin: '10px 0 0'}}>
                <a href={`mailto:${impostazioni.email}`}>{impostazioni.email}</a>
              </p>
            ) : null}
            {impostazioni?.telefono ? <p style={{margin: '4px 0 0'}}>{impostazioni.telefono}</p> : null}
          </div>
          <div className="piede__gruppo">
            <span className="display" style={{fontSize: 24, marginBottom: 6}}>
              Sito
            </span>
            <Link href="/notizie">Notizie</Link>
            <Link href="/gran-prix">Gran Prix</Link>
            <Link href="/tesserati">Elenco tesserati</Link>
            <Link href="/settore-giovanile">Settore giovanile</Link>
          </div>
          <div className="piede__gruppo">
            <span className="display" style={{fontSize: 24, marginBottom: 6}}>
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
        <div className="piede__fondo">
          <span>© {anno} Atletica Avis Sansepolcro ASD</span>
          <Link href="/studio">Area redazione</Link>
        </div>
      </div>
    </footer>
  )
}
