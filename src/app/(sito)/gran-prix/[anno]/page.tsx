import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {PaginaGranPrix} from '@/components/PaginaGranPrix'
import {anniGranPrix} from '@/lib/datiGranPrix'

export const revalidate = 300

export async function generateStaticParams() {
  const anni = await anniGranPrix()
  return anni.map((a) => ({anno: String(a)}))
}

export async function generateMetadata({params}: PageProps<'/gran-prix/[anno]'>): Promise<Metadata> {
  const {anno} = await params
  return {title: `Gran Prix ${anno}`, description: `Classifica del Gran Prix ${anno} dell’Atletica Avis Sansepolcro.`}
}

export default async function GranPrixAnno({params}: PageProps<'/gran-prix/[anno]'>) {
  const {anno} = await params
  const numero = Number.parseInt(anno, 10)
  if (!/^\d{4}$/.test(anno) || !Number.isFinite(numero)) notFound()
  return <PaginaGranPrix anno={numero} />
}
