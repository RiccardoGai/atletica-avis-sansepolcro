import { Image } from 'next-sanity/image'
import { dataset, projectId } from '@/sanity/env'
import type { SanityImage } from '@/lib/queries'

type Props = {
  image?: SanityImage | null
  sizes: string
  priority?: boolean
  alt?: string
  className?: string
  /** "cover" fills the container cropping the image; "contain" shows the whole image (logos). */
  fit?: 'cover' | 'contain'
}

/** Photo from Sanity that fills its container (the container needs position: relative). */
export function SanityPhoto({ image, sizes, priority, alt, className, fit = 'cover' }: Props) {
  if (!image?.asset?._ref) return null
  return (
    <Image
      src={image as Parameters<typeof Image>[0]['src']}
      projectId={projectId}
      dataset={dataset}
      alt={alt ?? image.alt ?? ''}
      fill
      className={`${className ?? ''} ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      style={
        fit === 'cover' && image.hotspot
          ? { objectPosition: `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` }
          : undefined
      }
      sizes={sizes}
      priority={priority}
    />
  )
}
