import { ClubData } from '@/components/StructuredData'
import { pageMetadata, clubName, homeDescription } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import partenza from '../../../public/foto/partenza.jpeg'
import { NewsCard } from '@/components/NewsCard'
import { SanityPhoto } from '@/components/SanityPhoto'
import { fullName } from '@/lib/granPrix'
import { granPrixForHome } from '@/lib/granPrixData'
import { qMemberCount, qLatestNews, qSettings, type ArticleSummary, type SiteSettings } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const revalidate = 300

export const metadata = {
  ...pageMetadata('/', clubName, homeDescription),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
}

const shortcuts = [
  ['/gran-prix', 'Gran Prix', 'Classifica e regolamento'],
  ['/tesserati', 'Tesserati', 'Cerca un atleta'],
  ['/settore-giovanile', 'Settore giovanile', 'Allenamenti e prove'],
  ['/tesseramento', 'Tesseramento', 'Quote e moduli'],
]

export default async function Home() {
  const [news, settings, gp, count] = await Promise.all([
    fetchSanity<ArticleSummary[]>(qLatestNews, { count: 3 }, []),
    fetchSanity<SiteSettings | null>(qSettings, {}, null),
    granPrixForHome(),
    fetchSanity<number>(qMemberCount, {}, 0),
  ])
  const podium = gp.standings.slice(0, 3)
  const races = gp.standings.flatMap((row) => row.details)
  const km = races.reduce((total, r) => (r.type === 'corsa' ? total + (r.km ?? 0) : total), 0)
  const stats = [
    { value: count, label: 'Atleti tesserati' },
    { value: races.length, label: `Partecipazioni GP ${gp.season?.year}` },
    { value: km, label: `Km di corsa GP ${gp.season?.year}` },
  ].filter((stat) => stat.value > 0)
  const social = settings?.social ?? []
  const partners = settings?.federazioni ?? []
  return (
    <>
      <ClubData settings={settings} />
      <section className="relative overflow-hidden bg-hero text-white">
        <div className="absolute inset-x-0 top-0 h-[clamp(245px,65vw,350px)] md:inset-y-0 md:left-[33%] md:h-auto">
          <Image
            src={partenza}
            alt="Gli atleti dell’Atletica Avis Sansepolcro in posa con i pettorali di gara"
            fill
            preload
            sizes="(min-width:760px) 67vw, 100vw"
            className="object-cover object-[50%_29%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-hero to-transparent to-48% md:bg-linear-to-r md:via-hero/78 md:via-10% md:to-39%" />
        </div>
        <div className="wrap relative flex flex-col items-start justify-center pt-[clamp(198px,52vw,286px)] pb-8 md:min-h-[clamp(440px,39vw,620px)] md:py-14">
          <h1 className="display text-[clamp(54px,12vw,76px)] text-white md:text-[clamp(60px,6.45vw,104px)]">
            Atletica Avis
            <br />
            Sansepolcro
          </h1>
          <p className="mt-4 mb-0 max-w-105 text-[16px] leading-normal text-blue-50 md:max-w-[35%] md:text-[18px]">
            Dal settore giovanile ai master, corri con noi a Sansepolcro.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/tesseramento" className="button button--white px-4 hover:bg-blue-100">
              Iscriviti
            </Link>
            <Link href="#societa" className="button button--ghost px-4 hover:bg-blue-800">
              La squadra ↓
            </Link>
          </div>
        </div>
      </section>
      <nav className="bg-white shadow-sm" aria-label="Accessi rapidi">
        <div className="wrap grid grid-cols-2 gap-y-4 py-6 md:py-8 lg:grid-cols-4">
          {shortcuts.map(([href, title, description]) => (
            <Link key={href} href={href} className="group border-l-2 border-blue-100 px-2 hover:border-action sm:px-5">
              <span className="display block text-[clamp(21px,2.4vw,32px)] group-hover:text-action">
                {title}{' '}
                <span className="text-action" aria-hidden="true">
                  →
                </span>
              </span>
              <span className="mt-1 block text-[13px] leading-snug text-gray-600">{description}</span>
            </Link>
          ))}
        </div>
      </nav>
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

      <section className="wrap section">
        <div className="grid overflow-hidden rounded-box bg-blue-800 text-white lg:grid-cols-2">
          <div className="relative min-h-44 lg:min-h-85">
            <Image
              src="/foto/gran-prix.jpg"
              alt="Gli atleti del Gran Prix in piazza"
              fill
              sizes="(max-width:860px) 100vw, 600px"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <div className="p-6 md:p-10">
            <div className="eyebrow text-blue-200">{gp.closed ? 'Classifica finale' : 'Classifica sociale'}</div>
            <h2 className="display mt-2 text-[clamp(40px,5vw,60px)] text-white">Gran Prix {gp.season?.year}</h2>
            {podium.length ? (
              <ol className="mt-4 mb-6 list-none p-0">
                {podium.map((r) => (
                  <li
                    key={r.athlete._id}
                    className="display flex items-baseline gap-3 border-b border-blue-400 py-3 text-[clamp(24px,3vw,34px)] text-white"
                  >
                    <span className="text-blue-200">{r.position}°</span>
                    <span className="min-w-0 flex-1 wrap-anywhere">{fullName(r.athlete)}</span>
                    <span>
                      {r.points} <span className="text-[18px] text-blue-200">pt</span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p>La classifica sarà disponibile dopo le prime gare.</p>
            )}
            <Link
              href={gp.season && gp.years[0] !== gp.season.year ? `/gran-prix/${gp.season.year}` : '/gran-prix'}
              className="button button--white"
            >
              {podium.length ? 'Classifica completa' : 'Regolamento'}
            </Link>
          </div>
        </div>
        {stats.length ? (
          <dl className="m-0 flex flex-wrap justify-evenly gap-4 bg-white px-3 py-6">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-[13px] font-medium">{label}</dt>
                <dd className="display text-[clamp(36px,4vw,54px)] text-action">
                  {value.toLocaleString('it-IT', { maximumFractionDigits: 1 })}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
      <section id="societa" className="wrap section grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div>
          <span className="ribbon">La società</span>
          <h2 className="display section__title">Una squadra di ogni età</h2>
          <p>
            {settings?.homeText ||
              'Ci alleniamo insieme, dalla pista alla strada. Con la maglia bianca e blu dell’Avis partecipiamo alle gare, al Gran Prix sociale e al Triathlon Altotevere.'}
          </p>
          <p>
            Nel settore giovanile ragazze e ragazzi scoprono la corsa, i salti e i lanci insieme ai nostri istruttori.
          </p>
          <Link className="font-semibold text-action underline" href="/settore-giovanile">
            Scopri il settore giovanile →
          </Link>
        </div>
        <div className="relative aspect-[2/1] overflow-hidden rounded-box">
          <Image
            src="/foto/giovanile.jpg"
            alt="Il gruppo dell’Atletica Avis in pista"
            fill
            sizes="(max-width:760px) 100vw, 600px"
            className="object-cover"
          />
        </div>
      </section>
      <section id="iscriviti" className="mt-12 bg-action py-9 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="display text-[clamp(36px,4vw,54px)] text-white">Vieni a correre con noi</h2>
            <p className="mt-2 mb-0">
              Contattaci per gli allenamenti e le iscrizioni.
              {settings?.phone ? (
                <>
                  {' '}
                  Chiama{' '}
                  <a href={`tel:${settings.phone}`} className="underline">
                    {settings.phone}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {settings?.email ? (
              <a href={`mailto:${settings.email}`} className="button button--white">
                Scrivici
              </a>
            ) : null}
            {social.map((s) => (
              <a key={s.url} href={s.url} className="button button--ghost" target="_blank" rel="noopener noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>
      {partners.length ? (
        <section className="wrap section">
          <h2 className="display mb-5 text-[32px]">Affiliazioni e circuiti</h2>
          <div className="grid gap-3 xs:grid-cols-2 xl:grid-cols-4">
            {partners.map((f, i) => {
              const content = (
                <>
                  {f.immagine?.asset?._ref ? (
                    <div className="relative h-14 w-20 shrink-0">
                      <SanityPhoto image={f.immagine} sizes="80px" alt={f.immagine.alt || ''} fit="contain" />
                    </div>
                  ) : null}
                  <div>
                    <strong className="block text-[15px] text-heading">
                      {f.testo} {f.link ? '↗' : ''}
                    </strong>
                    {f.sottotitolo ? <span className="block text-[13px] text-gray-600">{f.sottotitolo}</span> : null}
                  </div>
                </>
              )
              const card = 'flex items-center gap-4 rounded-box bg-white p-4 leading-snug'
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
        </section>
      ) : null}
    </>
  )
}
