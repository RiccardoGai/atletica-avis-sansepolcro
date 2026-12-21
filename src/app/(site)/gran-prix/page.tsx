import { pageMetadata } from '@/lib/seo'
import { GranPrixPage } from '@/components/GranPrixPage'

export const revalidate = 300

export const metadata = pageMetadata(
  '/gran-prix',
  'Gran Prix',
  'Classifica del Gran Prix sociale dell’Atletica Avis Sansepolcro: un punto per ogni chilometro.',
)

export default function GranPrix() {
  return <GranPrixPage />
}
