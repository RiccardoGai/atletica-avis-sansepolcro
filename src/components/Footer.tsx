import { StatisticsPreferences } from './StatisticsPreferences'
import Link from 'next/link'
import type { SiteSettings } from '@/lib/queries'

const linkColumn = 'flex flex-col [&>a]:py-1.25 [&>a:hover]:text-white [&>a:hover]:underline'

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const triathlonUrl = settings?.triathlonUrl || 'https://www.triathlonaltotevere.it/'
  const year = new Date().getFullYear()
  return (
    <footer className="mt-12 bg-blue-700 text-[14px] text-blue-100 md:mt-16">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-18 gap-y-10 pt-16">
          <div className="max-w-85">
            <div className="display text-[38px] text-white">{settings?.clubName || 'Atletica Avis Sansepolcro'}</div>
            <p className="mt-2.5 mb-0">Società sportiva dilettantistica di atletica leggera. Sansepolcro (AR).</p>
            {settings?.venue ? <p className="mt-2.5 mb-0 whitespace-pre-line">{settings.venue}</p> : null}
            {settings?.email ? (
              <p className="mt-2.5 mb-0">
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            ) : null}
            {settings?.phone ? <p className="mt-1 mb-0">{settings.phone}</p> : null}
          </div>
          <div className={linkColumn}>
            <span className="display mb-1.5 text-[24px] text-white">Sito</span>
            <Link href="/notizie">Notizie</Link>
            <Link href="/gran-prix">Gran Prix</Link>
            <Link href="/tesserati">Elenco tesserati</Link>
            <Link href="/settore-giovanile">Settore giovanile</Link>
            <Link href="/sponsor">Sponsor e convenzioni</Link>
          </div>
          <div className={linkColumn}>
            <span className="display mb-1.5 text-[24px] text-white">Seguici</span>
            {(settings?.social ?? []).map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name}
              </a>
            ))}
            <a href={triathlonUrl} target="_blank" rel="noopener noreferrer">
              Triathlon Altotevere <span aria-hidden="true">↗</span>
              <span className="sr-only"> (sito esterno, si apre in una nuova scheda)</span>
            </a>
          </div>
        </div>
        <div className="mt-11 flex flex-wrap justify-between gap-2 border-t border-blue-400 pt-5 pb-7 text-[13px]">
          <span>© {year} Atletica Avis Sansepolcro ASD</span>
          <Link href="/privacy">Privacy e statistiche</Link>
          {process.env.VERCEL_ENV === 'production' && process.env.NODE_ENV === 'production' ? (
            <StatisticsPreferences />
          ) : null}
          <Link href="/studio">Area redazione</Link>
        </div>
      </div>
    </footer>
  )
}
