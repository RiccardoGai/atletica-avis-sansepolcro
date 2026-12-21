import { MissingPage } from '@/components/MissingPage'
import { SiteShell } from '@/components/SiteShell'

export const metadata = { title: 'Pagina non trovata' }

// Unmatched URLs render outside the public route group.
export default function NotFound() {
  return (
    <SiteShell>
      <MissingPage />
    </SiteShell>
  )
}
