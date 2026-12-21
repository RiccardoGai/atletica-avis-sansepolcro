import { PortableText, type PortableTextComponents } from 'next-sanity'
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

/** Rich text written in the Studio. */
export function RichText({ value }: { value?: unknown[] }) {
  if (!value?.length) return null
  return <PortableText value={value as Parameters<typeof PortableText>[0]['value']} components={components} />
}
