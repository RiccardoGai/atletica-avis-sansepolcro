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
      <nav aria-label="Principale" className="menu">
        {voci.map((v) => (
          <Link key={v.href} href={v.href} className="menu__link" aria-current={attivo(v.href) ? 'page' : undefined}>
            {v.label}
          </Link>
        ))}
        <Link href="/tesseramento" className="bottone bottone--pieno" style={{minHeight: 42, padding: '0 20px'}}>
          Iscriviti
        </Link>
      </nav>
      <details className="menu-mobile">
        <summary aria-label="Apri il menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </summary>
        <nav aria-label="Menu" className="menu-mobile__pannello">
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
