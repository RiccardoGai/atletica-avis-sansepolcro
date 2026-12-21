import Image from 'next/image'
import Link from 'next/link'
import tesserati from '../../public/foto/tesserati.jpg'
import iscrizioni from '../../public/foto/iscrizioni.jpg'
import notizie from '../../public/foto/notizie.jpg'
import granPrix from '../../public/foto/gran-prix.jpg'
import giovanile from '../../public/foto/giovanile.jpg'
import squadra from '../../public/foto/squadra.jpg'
import { SanityPhoto } from './SanityPhoto'
import type { SanityImage } from '@/lib/queries'

// Vertical focus measured on each original. Keep faces in frame on wide banners.
const photos = {
  '/foto/tesserati.jpg': { src: tesserati, focus: '16%' },
  '/foto/iscrizioni.jpg': { src: iscrizioni, focus: '9%' },
  '/foto/notizie.jpg': { src: notizie, focus: '21%' },
  '/foto/gran-prix.jpg': { src: granPrix, focus: '20%' },
  '/foto/giovanile.jpg': { src: giovanile, focus: '47%' },
  '/foto/squadra.jpg': { src: squadra, focus: '8%' },
}

type Breadcrumb = { href?: string; label: string }

type Props = {
  breadcrumbs: Breadcrumb[]
  title: string
  subtitle?: string
  /** Static photo in /public, or a photo from Sanity. */
  photo?: keyof typeof photos
  sanityPhoto?: SanityImage | null
}

/** Header of the inner pages: responsive photo with a blue overlay and a white title. */
export function PageHero({ breadcrumbs, title, subtitle, photo, sanityPhoto }: Props) {
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <div className="absolute inset-y-0 right-0 w-full min-[1920px]:right-[calc(50%-960px)] md:w-[70%] md:max-w-[960px]">
        {sanityPhoto?.asset ? (
          <SanityPhoto
            image={sanityPhoto}
            alt=""
            sizes="(min-width:1372px) 960px, (min-width:760px) 70vw, 100vw"
            priority
          />
        ) : photo ? (
          <Image
            src={photos[photo].src}
            alt=""
            fill
            sizes="(min-width:1372px) 960px, (min-width:760px) 70vw, 100vw"
            preload
            className="object-cover"
            style={{ objectPosition: `50% ${photos[photo].focus}` }}
          />
        ) : null}
        <div className="absolute inset-0 bg-linear-100 from-hero via-hero/74 via-65% to-hero/55 md:bg-[linear-gradient(90deg,var(--color-hero),color-mix(in_srgb,var(--color-hero)_74%,transparent)_35%,color-mix(in_srgb,var(--color-hero)_22%,transparent)_85%,var(--color-hero))]" />
      </div>
      <div className="wrap relative py-[clamp(22px,4vw,64px)]">
        <nav aria-label="Percorso" className="text-[13px] tracking-[0.06em] wrap-anywhere text-blue-100">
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
        <h1 className="display mt-2 max-w-225 text-[clamp(38px,6vw,80px)] wrap-anywhere text-white">{title}</h1>
        {subtitle ? <p className="mt-2 mb-0 max-w-140 text-[15px] leading-normal md:text-[17px]">{subtitle}</p> : null}
      </div>
    </section>
  )
}
