type Network = 'instagram' | 'facebook'

const names: Record<Network, string> = { instagram: 'Instagram', facebook: 'Facebook' }

/** Round icon link to a social profile. `owner` is read by screen readers: "Instagram di …". */
export function SocialIcon({ network, url, owner }: { network: Network; url: string; owner: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={names[network]}
      className="inline-flex size-11 items-center justify-center rounded-full border border-current text-action transition-colors hover:bg-action hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        {network === 'instagram' ? (
          <>
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
            </g>
            <circle cx="17.2" cy="6.8" r="1.3" fill="currentColor" />
          </>
        ) : (
          <path
            fill="currentColor"
            d="M13.8 22v-9h3l.5-3.6h-3.5V7.2c0-1 .3-1.8 1.8-1.8h1.8V2.2C17 2.1 16 2 14.8 2c-2.7 0-4.6 1.7-4.6 4.7v2.7H7.1V13h3.1v9z"
          />
        )}
      </svg>
      <span className="sr-only">
        {names[network]} di {owner} (si apre in una nuova scheda)
      </span>
    </a>
  )
}
