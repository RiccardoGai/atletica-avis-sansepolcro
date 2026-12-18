import Image from 'next/image'
import Link from 'next/link'
import {Menu} from './Menu'

export function Testata() {
  return (
    <header className="sticky top-0 z-30 border-b border-bordo bg-white/97">
      <div className="contenitore relative flex min-h-17 items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Atletica Avis Sansepolcro, home">
          <Image src="/logo.png" alt="" width={88} height={48} priority className="h-12 w-auto" />
          <span className="font-display text-[26px] leading-none text-blu-900 uppercase">Atletica Avis Sansepolcro</span>
        </Link>
        <Menu />
      </div>
    </header>
  )
}
