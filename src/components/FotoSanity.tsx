import {Image} from 'next-sanity/image'
import {dataset, projectId} from '@/sanity/env'
import type {ImmagineSanity} from '@/lib/queries'

type Props = {
  immagine?: ImmagineSanity | null
  sizes: string
  priority?: boolean
  alt?: string
}

/** Foto da Sanity che riempie il contenitore (il contenitore deve avere position:relative). */
export function FotoSanity({immagine, sizes, priority, alt}: Props) {
  if (!immagine?.asset?._ref) return null
  return (
    <Image
      src={immagine as Parameters<typeof Image>[0]['src']}
      projectId={projectId}
      dataset={dataset}
      alt={alt ?? immagine.alt ?? ''}
      fill
      className="object-cover"
      sizes={sizes}
      priority={priority}
    />
  )
}
