'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const menuItems = [
  { href: '/notizie', label: 'Notizie' },
  { href: '/gran-prix', label: 'Gran Prix' },
  { href: '/tesserati', label: 'Tesserati' },
  { href: '/settore-giovanile', label: 'Settore giovanile' },
  { href: '/sponsor', label: 'Sponsor' },
]

const navLink =
  'inline-flex min-h-11 items-center border-b-2 border-transparent text-[13px] font-semibold tracking-[0.08em] whitespace-nowrap text-blue-900 uppercase hover:border-action aria-[current=page]:border-action'

/** Tells everyone that the link leaves the site: an arrow to see, a sentence for screen readers. */
function ExternalMark() {
  return (
    <>
      <span aria-hidden="true" className="ml-1">
        ↗
      </span>
      <span className="sr-only"> (sito esterno, si apre in una nuova scheda)</span>
    </>
  )
}

export function Menu({ triathlonUrl }: { triathlonUrl?: string }) {
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <nav aria-label="Principale" className="hidden items-center gap-6 menu:flex">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={navLink}
            aria-current={isActive(item.href) ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
        {triathlonUrl ? (
          <a href={triathlonUrl} target="_blank" rel="noopener noreferrer" className={navLink}>
            Triathlon
            <ExternalMark />
          </a>
        ) : null}
        <Link href="/tesseramento" className="button button--solid min-h-10.5 px-5">
          Iscriviti
        </Link>
      </nav>
      <details key={pathname} className="menu:hidden">
        <summary
          aria-label="Apri il menu"
          className="flex size-11 cursor-pointer list-none items-center justify-center text-blue-900 [&::-webkit-details-marker]:hidden"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </summary>
        <nav
          aria-label="Menu"
          className="absolute inset-x-0 top-full flex flex-col border-b border-line bg-white px-gutter pt-2 pb-5 [&>a]:flex [&>a]:min-h-12 [&>a]:items-center [&>a]:border-b [&>a]:border-gray-100 [&>a]:font-semibold [&>a]:text-blue-900"
        >
          <Link href="/">Home</Link>
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
          {triathlonUrl ? (
            <a href={triathlonUrl} target="_blank" rel="noopener noreferrer">
              Triathlon Altotevere
              <ExternalMark />
            </a>
          ) : null}
          <Link href="/tesseramento">Iscriviti</Link>
        </nav>
      </details>
    </>
  )
}
