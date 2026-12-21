import Link from 'next/link'
import { SanityPhoto } from './SanityPhoto'
import { Menu } from './Menu'
import type { SiteSettings } from '@/lib/queries'

export function Header({ settings }: { settings: SiteSettings | null }) {
  const triathlonUrl = settings?.triathlonUrl || 'https://www.triathlonaltotevere.it/'
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/97">
      <div className="wrap relative mx-auto flex min-h-17 items-center justify-between gap-6 px-4 py-3 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Atletica Avis Sansepolcro, home">
          {settings?.logo?.asset?._ref ? (
            <div className="relative h-18 w-30">
              <SanityPhoto
                className="!object-contain"
                image={settings.logo}
                sizes="88px"
                alt={settings.logo.alt || ''}
                priority
              />
            </div>
          ) : null}
          <span className="font-display text-[26px] leading-none text-blue-900 uppercase">
            {settings?.clubName || 'Atletica Avis Sansepolcro'}
          </span>
        </Link>
        <Menu triathlonUrl={triathlonUrl} />
      </div>
    </header>
  )
}
