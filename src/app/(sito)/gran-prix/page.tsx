import type {Metadata} from 'next'
import {PaginaGranPrix} from '@/components/PaginaGranPrix'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Gran Prix',
  description: 'Classifica del Gran Prix sociale dell’Atletica Avis Sansepolcro: un punto per ogni chilometro.',
}

export default function GranPrix() {
  return <PaginaGranPrix />
}
