'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

export const voci = [
  {href: '/notizie', label: 'Notizie'},
  {href: '/gran-prix', label: 'Gran Prix'},
  {href: '/tesserati', label: 'Tesserati'},
  {href: '/settore-giovanile', label: 'Settore giovanile'},
]

export function Menu() {
  const percorso = usePathname()
  const attivo = (href: string) => percorso === href || percorso.startsWith(`${href}/`)

  return (
    <>
      <nav aria-label="Principale" className="hidden items-center gap-6 menu:flex">
        {voci.map((v) => (
          <Link key={v.href} href={v.href} className="inline-flex min-h-11 items-center border-b-2 border-transparent text-[13px] font-semibold tracking-[0.08em] text-blu-900 uppercase hover:border-azione aria-[current=page]:border-azione" aria-current={attivo(v.href) ? 'page' : undefined}>
            {v.label}
          </Link>
        ))}
        <Link href="/tesseramento" className="bottone bottone--pieno min-h-10.5 px-5">
          Iscriviti
        </Link>
      </nav>
      <details className="menu:hidden">
        <summary aria-label="Apri il menu" className="flex size-11 cursor-pointer list-none items-center justify-center text-blu-900 [&::-webkit-details-marker]:hidden">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </summary>
        <nav
          aria-label="Menu"
          className="absolute inset-x-0 top-full flex flex-col border-b border-bordo bg-white px-gutter pt-2 pb-5 [&>a]:flex [&>a]:min-h-12 [&>a]:items-center [&>a]:border-b [&>a]:border-grigio-100 [&>a]:font-semibold [&>a]:text-blu-900"
        >
          <Link href="/">Home</Link>
          {voci.map((v) => (
            <Link key={v.href} href={v.href} aria-current={attivo(v.href) ? 'page' : undefined}>
              {v.label}
            </Link>
          ))}
          <Link href="/tesseramento">Iscriviti</Link>
        </nav>
      </details>
    </>
  )
}
