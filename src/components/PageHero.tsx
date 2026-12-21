import Image from 'next/image'
import Link from 'next/link'
import { SanityPhoto } from './SanityPhoto'
import type { SanityImage } from '@/lib/queries'

type Breadcrumb = { href?: string; label: string }

type Props = {
  breadcrumbs: Breadcrumb[]
  title: string
  subtitle?: string
  /** Static photo in /public, or a photo from Sanity. */
  photo?: string
  sanityPhoto?: SanityImage | null
}

/** Header of the inner pages: full-width photo with a blue overlay and a white title. */
export function PageHero({ breadcrumbs, title, subtitle, photo, sanityPhoto }: Props) {
  return (
    <section className="relative overflow-hidden bg-blue-700 text-white">
      {sanityPhoto?.asset ? (
        <SanityPhoto image={sanityPhoto} alt="" sizes="100vw" priority />
      ) : photo ? (
        <Image src={photo} alt="" fill sizes="100vw" priority className="object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-blue-700/74" />
      <div className="wrap relative pt-[clamp(56px,8vw,88px)] pb-[clamp(48px,7vw,80px)]">
        <nav aria-label="Percorso" className="text-[13px] tracking-[0.06em] text-blue-100">
          {breadcrumbs.map((b, i) => (
            <span key={b.label}>
              {i > 0 ? ' / ' : ''}
              {b.href ? (
                <Link href={b.href} className="hover:underline">
                  {b.label}
                </Link>
              ) : (
                <span aria-current="page">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="display mt-3.5 max-w-225 text-[clamp(48px,7vw,96px)] text-white">{title}</h1>
        {subtitle ? <p className="mt-4.5 mb-0 max-w-140 text-[17px]">{subtitle}</p> : null}
        <div className="mt-6.5 h-1.25 w-16 bg-white" />
      </div>
    </section>
  )
}
