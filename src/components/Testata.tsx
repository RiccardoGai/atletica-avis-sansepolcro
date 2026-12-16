import Image from 'next/image'
import Link from 'next/link'
import {Menu} from './Menu'

export function Testata() {
  return (
    <header className="testata">
      <div className="contenitore testata__riga" style={{position: 'relative'}}>
        <Link href="/" className="logo" aria-label="Atletica Avis Sansepolcro, home">
          <Image src="/logo.png" alt="" width={88} height={48} priority style={{height: 48, width: 'auto'}} />
          <span className="logo__nome">Atletica Avis Sansepolcro</span>
        </Link>
        <Menu />
      </div>
    </header>
  )
}
