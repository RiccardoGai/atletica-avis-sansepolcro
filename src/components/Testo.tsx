import {PortableText, type PortableTextComponents} from 'next-sanity'
import {FotoSanity} from './FotoSanity'
import type {ImmagineSanity} from '@/lib/queries'

const componenti: PortableTextComponents = {
  types: {
    image: ({value}: {value: ImmagineSanity}) => (
      <figure>
        <div style={{position: 'relative', aspectRatio: '3 / 2', borderRadius: 4, overflow: 'hidden', background: 'var(--blu-100)'}}>
          <FotoSanity immagine={value} sizes="(max-width: 860px) 100vw, 760px" />
        </div>
        {value.didascalia ? <figcaption>{value.didascalia}</figcaption> : null}
      </figure>
    ),
  },
  marks: {
    link: ({value, children}) => {
      const href: string = value?.href ?? '#'
      const esterno = /^https?:\/\//.test(href)
      return (
        <a href={href} {...(esterno ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          {children}
        </a>
      )
    },
  },
}

/** Testo ricco scritto nello Studio. */
export function Testo({valore}: {valore?: unknown[]}) {
  if (!valore?.length) return null
  return <PortableText value={valore as Parameters<typeof PortableText>[0]['value']} components={componenti} />
}
