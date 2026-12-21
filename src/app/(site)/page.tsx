import Image from 'next/image'
import Link from 'next/link'
import { NewsCard } from '@/components/NewsCard'
import { SanityPhoto } from '@/components/SanityPhoto'
import { fullName } from '@/lib/granPrix'
import { granPrixForHome } from '@/lib/granPrixData'
import { qLatestNews, qSettings, type ArticleSummary, type SiteSettings } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

const tiles = [
  {
    href: '/gran-prix',
    photo: '/foto/gran-prix.jpg',
    title: 'Gran Prix',
    text: 'Classifica e regolamento della stagione',
  },
  { href: '/tesserati', photo: '/foto/tesserati.jpg', title: 'Tesserati', text: 'Nome e categoria degli atleti' },
  {
    href: '/settore-giovanile',
    photo: '/foto/giovanile.jpg',
    title: 'Settore giovanile',
    text: 'Atletica per ragazze e ragazzi',
  },
  { href: '/tesseramento', photo: '/foto/iscrizioni.jpg', title: 'Tesseramento', text: 'Come entrare nella squadra' },
]

export default async function Home() {
  const [news, settings, gp] = await Promise.all([
    fetchSanity<ArticleSummary[]>(qLatestNews, { count: 3 }, []),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
    granPrixForHome(),
  ])
  const podium = gp.standings.slice(0, 3)
  const social = settings?.social ?? []

  return (
    <>
      <section className="relative h-[clamp(380px,56vw,760px)] bg-blue-700">
        <Image
          src="/foto/partenza.jpg"
          alt="Gli atleti dell’Atletica Avis Sansepolcro alla partenza di una gara"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </section>

      <section className="bg-white pt-[clamp(56px,8vw,88px)] pb-[clamp(64px,8vw,96px)] text-center">
        <div className="wrap">
          <div className="eyebrow">Noi siamo l’</div>
          <h1 className="display mt-1.5 text-[clamp(64px,11vw,150px)] text-blue-600">Atletica Avis Sansepolcro</h1>
          <div className="mt-5.5">
            <span className="ribbon">ASD · Sansepolcro · Arezzo</span>
          </div>
          <p className="display mt-9 text-[clamp(30px,4vw,44px)]">
            Vieni a <span className="bg-blue-100 px-2">correre</span> con noi
          </p>
          {settings?.homeText ? <p className="mx-auto mt-4.5 mb-0 max-w-160 text-[17px]">{settings.homeText}</p> : null}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/tesseramento" className="button button--solid">
              Iscriviti
            </Link>
            <Link href="/notizie" className="button button--outline">
              Le ultime notizie
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-action px-gutter py-[clamp(48px,6vw,72px)] text-white">
          <div className="ml-0 w-full max-w-140 lg:ml-auto">
            <span className="ribbon ribbon--white">La società</span>
            <h2 className="display mt-4.5 text-[clamp(48px,6vw,80px)] text-white">Una squadra di ogni età</h2>
            <p className="mt-5 mb-0 max-w-130 text-[17px]">
              <strong>Dal settore giovanile ai master</strong>: allenamenti, gare su strada e in pista, il Gran Prix
              sociale e il Triathlon Altotevere. Tutto con la maglia bianca e blu dell’Avis.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tesserati" className="button button--white">
                Chi corre con noi
              </Link>
            </div>
          </div>
        </div>
        <div className="relative min-h-80 lg:min-h-140">
          <Image
            src="/foto/societa.jpg"
            alt="Atleti Avis Sansepolcro dopo una gara in piazza"
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="section wrap">
        <span className="ribbon">Entra in squadra</span>
        <h2 className="display section__title mb-8.5">Corri con la maglia Avis</h2>
        <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 xl:grid-cols-4">
          {tiles.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="group relative block min-h-65 overflow-hidden rounded-box bg-blue-700 xs:min-h-105"
            >
              <Image
                src={t.photo}
                alt=""
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw"
                className="object-cover transition-transform duration-600 ease-[ease] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-blue-700/92 px-5.5 pt-4.5 pb-5 text-white">
                <div className="display text-[34px] text-white">{t.title}</div>
                <p className="mt-0.5 mb-0 text-[14px] leading-[1.4] text-blue-100">{t.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {news.length ? (
        <section className="section wrap">
          <div className="mb-8.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="ribbon">Notizie</span>
              <h2 className="display section__title">Dal campo e dalle gare</h2>
            </div>
            <Link href="/notizie" className="button button--outline">
              Tutte le notizie
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {news.map((a) => (
              <NewsCard key={a._id} article={a} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-[clamp(64px,8vw,96px)] grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-80 lg:min-h-140">
          <Image
            src="/foto/gran-prix.jpg"
            alt="Atleti in piazza dopo una gara del Gran Prix"
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-action px-gutter py-[clamp(48px,6vw,72px)] text-white">
          <div className="w-full max-w-140">
            <span className="ribbon ribbon--white">
              Gran Prix {gp.season?.year ?? ''}
              {gp.closed ? ' · classifica finale' : ''}
            </span>
            <h2 className="display mt-4.5 text-[clamp(48px,6vw,80px)] text-white">Un punto per ogni chilometro</h2>
            {podium.length ? (
              <ol className="mt-6 mb-0 max-w-130 list-none p-0">
                {podium.map((r) => (
                  <li key={r.athlete._id} className="flex items-baseline gap-4.5 border-b border-blue-400 py-2.5">
                    <span className="display mt-4.5 w-10 text-[44px] text-blue-200">{r.position}</span>
                    <span className="display mt-4.5 flex-1 text-[44px] text-white">{fullName(r.athlete)}</span>
                    <span className="display mt-4.5 text-[44px] text-white">{r.points}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 mb-0 text-[17px]">
                La classifica compare appena vengono inserite le prime gare della stagione.
              </p>
            )}
            <div className="mt-7.5 flex flex-wrap gap-3">
              <Link
                href={gp.season && gp.years[0] !== gp.season.year ? `/gran-prix/${gp.season.year}` : '/gran-prix'}
                className="button button--white"
              >
                Classifica completa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {settings?.federazioni?.length ? (
        <section className="section wrap pb-[clamp(64px,8vw,96px)]">
          <span className="ribbon">Affiliazioni</span>
          <h2 className="display section__title mb-8.5">Le federazioni con cui corriamo</h2>
          {(() => {
            const federazioni = settings.federazioni!.filter((f) => (f.tipo ?? 'federazione') === 'federazione')
            const circuiti = settings.federazioni!.filter((f) => f.tipo === 'circuito')
            return (
              <>
                {federazioni.length ? (
                  <div className="mb-12">
                    <h3 className="display mb-5 text-[28px] text-blue-900">Federazioni</h3>
                    <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
                      {federazioni.map((f, i) => {
                        const content = (
                          <>
                            <div className="flex h-24 w-full items-center justify-center">
                              {f.immagine?.asset?._ref ? (
                                <div className="relative h-full w-full max-w-44">
                                  <SanityPhoto
                                    image={f.immagine}
                                    sizes="176px"
                                    alt={f.immagine.alt || f.testo}
                                    fit="contain"
                                  />
                                </div>
                              ) : (
                                <span className="display text-[28px] text-blue-600">{f.testo}</span>
                              )}
                            </div>
                            <div className="mt-4">
                              <span className="block font-semibold text-blue-900">{f.testo}</span>
                              {f.sottotitolo ? (
                                <span className="text-neutral-600 mt-1 block text-[13px] leading-[1.4]">
                                  {f.sottotitolo}
                                </span>
                              ) : null}
                            </div>
                          </>
                        )
                        const card = 'panel flex flex-col items-center p-6 text-center transition-shadow'
                        return f.link ? (
                          <a
                            key={i}
                            href={f.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${card} hover:shadow-md`}
                          >
                            {content}
                          </a>
                        ) : (
                          <div key={i} className={card}>
                            {content}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
                {circuiti.length ? (
                  <div>
                    <h3 className="display mb-5 text-[28px] text-blue-900">Circuiti di gare</h3>
                    <div className="flex flex-col gap-5">
                      {circuiti.map((f, i) => {
                        const content = (
                          <>
                            <div className="flex h-20 w-40 shrink-0 items-center justify-center rounded-box bg-white p-3">
                              {f.immagine?.asset?._ref ? (
                                <div className="relative h-full w-full">
                                  <SanityPhoto
                                    image={f.immagine}
                                    sizes="160px"
                                    alt={f.immagine.alt || f.testo}
                                    fit="contain"
                                  />
                                </div>
                              ) : (
                                <span className="display text-[24px] text-blue-600">{f.testo}</span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="display block text-[30px] text-white">{f.testo}</span>
                              {f.sottotitolo ? (
                                <span className="mt-1 block text-[15px] text-blue-100">{f.sottotitolo}</span>
                              ) : null}
                            </div>
                            {f.link ? (
                              <span className="button button--white shrink-0">Scopri il circuito ↗</span>
                            ) : null}
                          </>
                        )
                        const card =
                          'panel panel--blue flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left'
                        return f.link ? (
                          <a
                            key={i}
                            href={f.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${card} transition-shadow hover:shadow-md`}
                          >
                            {content}
                          </a>
                        ) : (
                          <div key={i} className={card}>
                            {content}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
              </>
            )
          })()}
        </section>
      ) : null}

      <section id="iscriviti" className="relative scroll-mt-20 bg-blue-700">
        <div className="relative min-h-130">
          <Image src="/foto/squadra.jpg" alt="La squadra in piazza" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center p-gutter">
            <div className="max-w-160 rounded-box bg-white px-[clamp(20px,5vw,56px)] py-[clamp(28px,5vw,44px)] text-center">
              <h2 className="display text-[clamp(44px,6vw,64px)]">Vieni a correre con noi</h2>
              <p className="mt-2.5 mb-5.5">
                Scrivici per allenamenti, tesseramento e settore giovanile.
                {settings?.phone ? ` Oppure chiama il ${settings.phone}.` : ''}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {settings?.email ? (
                  <a href={`mailto:${settings.email}`} className="button button--solid">
                    Scrivici
                  </a>
                ) : null}
                {social.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    className="button button--outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
