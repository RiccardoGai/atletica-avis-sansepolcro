import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { GranPrixPage } from '@/components/GranPrixPage'
import { granPrixYears } from '@/lib/granPrixData'

export const revalidate = 300

export async function generateStaticParams() {
  const years = await granPrixYears()
  return years.map((y) => ({ year: String(y) }))
}

export async function generateMetadata({ params }: PageProps<'/gran-prix/[year]'>): Promise<Metadata> {
  const { year } = await params
  const years = await granPrixYears()
  if (!years.some((y) => String(y) === year)) return { title: 'Stagione non trovata' }
  const path = Number(year) === years[0] ? '/gran-prix' : `/gran-prix/${year}`
  return pageMetadata(path, `Gran Prix ${year}`, `Classifica del Gran Prix ${year} dell’Atletica Avis Sansepolcro.`)
}

export default async function GranPrixYear({ params }: PageProps<'/gran-prix/[year]'>) {
  const { year } = await params
  const value = Number.parseInt(year, 10)
  if (!/^\d{4}$/.test(year) || !Number.isFinite(value)) notFound()
  return <GranPrixPage year={value} />
}
