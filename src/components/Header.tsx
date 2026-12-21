import Link from 'next/link'
import { SanityPhoto } from './SanityPhoto'
import { Menu } from './Menu'
import type { SiteSettings } from '@/lib/queries'

export function Header({ settings }: { settings: SiteSettings | null }) {
  const clubName = settings?.clubName || 'Atletica Avis Sansepolcro'
  const city = 'Sansepolcro'
  const hasCity = clubName.endsWith(` ${city}`)
  const triathlonUrl = settings?.triathlonUrl || 'https://www.triathlonaltotevere.it/'
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/97">
      <div className="wrap relative mx-auto flex min-h-17 items-center justify-between gap-6 px-4 py-2 md:px-8 md:py-3">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${clubName}, home`}>
          {settings?.logo?.asset?._ref ? (
            <div className="relative h-14 w-14 shrink-0 md:h-18 md:w-22">
              <SanityPhoto
                className="!object-contain"
                image={settings.logo}
                sizes="88px"
                alt={settings.logo.alt || ''}
                priority
              />
            </div>
          ) : null}
          <span className="text-[18px] leading-tight font-semibold tracking-tight text-blue-900 md:text-[21px]">
            {hasCity ? clubName.slice(0, -city.length).trimEnd() : clubName}
            {hasCity ? (
              <span className="mt-1 block text-[11px] tracking-[0.17em] text-action uppercase md:text-[13px]">
                {city}
              </span>
            ) : null}
          </span>
        </Link>
        <Menu triathlonUrl={triathlonUrl} />
      </div>
    </header>
  )
}
