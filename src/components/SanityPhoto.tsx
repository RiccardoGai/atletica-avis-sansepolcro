import {Image} from 'next-sanity/image'
import {dataset, projectId} from '@/sanity/env'
import type {SanityImage} from '@/lib/queries'

type Props = {
  image?: SanityImage | null
  sizes: string
  priority?: boolean
  alt?: string
}

/** Photo from Sanity that fills its container (the container needs position: relative). */
export function SanityPhoto({image, sizes, priority, alt}: Props) {
  if (!image?.asset?._ref) return null
  return (
    <Image
      src={image as Parameters<typeof Image>[0]['src']}
      projectId={projectId}
      dataset={dataset}
      alt={alt ?? image.alt ?? ''}
      fill
      className="object-cover"
      sizes={sizes}
      priority={priority}
    />
  )
}
