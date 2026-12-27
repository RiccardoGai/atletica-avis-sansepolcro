import { PortableText, type PortableTextComponents } from 'next-sanity'
import { LargePhoto } from './PhotoGallery'
import { SanityPhoto } from './SanityPhoto'
import type { SanityImage } from '@/lib/queries'

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImage }) => (
      <figure>
        <div className="relative aspect-3/2 overflow-hidden rounded-box bg-blue-100">
          <SanityPhoto image={value} sizes="(max-width: 860px) 100vw, 760px" />
        </div>
        {value.caption ? <figcaption>{value.caption}</figcaption> : null}
      </figure>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? '#'
      const external = /^https?:\/\//.test(href)
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )
    },
  },
}

type Props = {
  value?: unknown[]
  /** Photos of the <PhotoGallery> around the text: the ones used in the text open the gallery. */
  gallery?: SanityImage[]
}

/** Rich text written in the Studio. */
export function RichText({ value, gallery }: Props) {
  if (!value?.length) return null
  const withGallery: PortableTextComponents = {
    ...components,
    types: {
      image: ({ value: photo }: { value: SanityImage }) => (
        <figure>
          <LargePhoto
            photo={photo}
            index={Math.max(0, gallery?.findIndex((p) => p.asset?._ref === photo.asset?._ref) ?? 0)}
          />
          {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
        </figure>
      ),
    },
  }
  return (
    <PortableText
      value={value as Parameters<typeof PortableText>[0]['value']}
      components={gallery ? withGallery : components}
    />
  )
}
