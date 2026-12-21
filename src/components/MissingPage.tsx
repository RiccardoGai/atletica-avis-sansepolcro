import Link from 'next/link'

export function MissingPage() {
  return (
    <div className="wrap pt-6 md:pt-14">
      <div className="grid overflow-hidden rounded-box bg-white shadow-sm md:grid-cols-2">
        <div
          aria-hidden="true"
          className="relative grid min-h-54 place-items-center overflow-hidden bg-hero md:min-h-110"
        >
          <svg
            className="absolute inset-0 h-full w-full text-blue-400"
            viewBox="0 0 600 440"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d="M-500 120 H110 Q330 120 330 -100 V-500" transform={`translate(${i * 42} ${i * 42})`} />
            ))}
          </svg>
          <div className="relative w-48 -rotate-6 overflow-hidden rounded-lg bg-white text-center shadow-xl md:w-72">
            <div className="bg-action py-2 text-[10px] font-semibold tracking-widest text-white uppercase md:text-[14px]">
              Atletica Avis Sansepolcro
            </div>
            <div className="display pt-2 text-[106px] leading-none text-heading md:text-[164px]">404</div>
            <div className="mx-auto mb-4 h-3 w-2/3 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_5px,currentColor_5px_6px,transparent_6px_8px,currentColor_8px_12px,transparent_12px_14px)] text-heading md:mb-6 md:h-5" />
          </div>
        </div>
        <div className="flex flex-col items-start justify-center p-6 md:p-10 xl:p-14">
          <span className="eyebrow">Errore 404</span>
          <h1 className="display mt-3 text-[clamp(44px,5vw,70px)]">Pagina non trovata</h1>
          <p className="mt-4 mb-6 max-w-105">
            Il link potrebbe essere vecchio o l’indirizzo incompleto. Riparti dalla home oppure consulta le ultime
            notizie e le classifiche.
          </p>
          <Link className="button button--solid" href="/">
            Torna alla home
          </Link>
          <nav
            aria-label="Altre pagine utili"
            className="mt-4 flex flex-wrap gap-x-6 text-[15px] font-semibold text-action"
          >
            <Link href="/notizie" className="py-2 hover:underline">
              Notizie →
            </Link>
            <Link href="/gran-prix" className="py-2 hover:underline">
              Gran Prix →
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}
