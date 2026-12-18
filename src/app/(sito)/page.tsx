import Image from 'next/image'
import Link from 'next/link'
import {CardNotizia} from '@/components/CardNotizia'
import {granPrixPerHome} from '@/lib/datiGranPrix'
import {nomeCompleto} from '@/lib/granprix'
import {qImpostazioni, qUltimeNotizie, type ArticoloBreve, type Impostazioni} from '@/lib/queries'
import {leggi} from '@/lib/sanity'

export const revalidate = 300

const riquadri = [
  {href: '/gran-prix', foto: '/foto/gran-prix.jpg', titolo: 'Gran Prix', testo: 'Classifica e regolamento della stagione'},
  {href: '/tesserati', foto: '/foto/tesserati.jpg', titolo: 'Tesserati', testo: 'Nome e categoria degli atleti'},
  {href: '/settore-giovanile', foto: '/foto/giovanile.jpg', titolo: 'Settore giovanile', testo: 'Atletica per ragazze e ragazzi'},
  {href: '/tesseramento', foto: '/foto/iscrizioni.jpg', titolo: 'Tesseramento', testo: 'Come entrare nella squadra'},
]

export default async function Home() {
  const [notizie, impostazioni, gp] = await Promise.all([
    leggi<ArticoloBreve[]>(qUltimeNotizie, {quante: 3}, []),
    leggi<Impostazioni | null>(qImpostazioni, {}, null),
    granPrixPerHome(),
  ])
  const podio = gp.classifica.slice(0, 3)
  const social = impostazioni?.social ?? []

  return (
    <>
      <section className="relative h-[clamp(380px,56vw,760px)] bg-blu-700">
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
        <div className="contenitore">
          <div className="occhiello">Noi siamo l’</div>
          <h1 className="display mt-1.5 text-[clamp(64px,11vw,150px)] text-blu-600">
            Atletica Avis Sansepolcro
          </h1>
          <div className="mt-5.5">
            <span className="nastro">ASD · Sansepolcro · Arezzo</span>
          </div>
          <p className="display mt-9 text-[clamp(30px,4vw,44px)]">
            Vieni a <span className="bg-blu-100 px-2">correre</span> con noi
          </p>
          {impostazioni?.testoHome ? (
            <p className="mx-auto mt-4.5 mb-0 max-w-160 text-[17px]">{impostazioni.testoHome}</p>
          ) : null}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/tesseramento" className="bottone bottone--pieno">
              Iscriviti
            </Link>
            <Link href="/notizie" className="bottone bottone--bordo">
              Le ultime notizie
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-azione px-gutter py-[clamp(48px,6vw,72px)] text-white">
          <div className="ml-0 w-full max-w-140 lg:ml-auto">
            <span className="nastro nastro--bianco">La società</span>
            <h2 className="display mt-4.5 text-[clamp(48px,6vw,80px)] text-white">Una squadra di ogni età</h2>
            <p className="mt-5 mb-0 max-w-130 text-[17px]">
              <strong>Dal settore giovanile ai master</strong>: allenamenti, gare su strada e in pista, il Gran Prix sociale e il Triathlon
              Altotevere. Tutto con la maglia bianca e blu dell’Avis.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tesserati" className="bottone bottone--bianco">
                Chi corre con noi
              </Link>
            </div>
          </div>
        </div>
        <div className="relative min-h-80 lg:min-h-140">
          <Image src="/foto/societa.jpg" alt="Atleti Avis Sansepolcro dopo una gara in piazza" fill sizes="(max-width: 860px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      <section className="sezione contenitore">
        <span className="nastro">Entra in squadra</span>
        <h2 className="display sezione__titolo mb-8.5">
          Corri con la maglia Avis
        </h2>
        <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 xl:grid-cols-4">
          {riquadri.map((r) => (
            <Link key={r.titolo} href={r.href} className="group relative block min-h-65 overflow-hidden rounded-raggio bg-blu-700 xs:min-h-105">
              <Image src={r.foto} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw" className="object-cover transition-transform duration-600 ease-[ease] group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-blu-700/92 px-5.5 pt-4.5 pb-5 text-white">
                <div className="display text-[34px] text-white">{r.titolo}</div>
                <p className="mt-0.5 mb-0 text-[14px] leading-[1.4] text-blu-100">{r.testo}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {notizie.length ? (
        <section className="sezione contenitore">
          <div className="mb-8.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="nastro">Notizie</span>
              <h2 className="display sezione__titolo">Dal campo e dalle gare</h2>
            </div>
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-3">
            {notizie.map((a) => (
              <CardNotizia key={a._id} articolo={a} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-[clamp(64px,8vw,96px)] grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-80 lg:min-h-140">
          <Image src="/foto/gran-prix.jpg" alt="Atleti in piazza dopo una gara del Gran Prix" fill sizes="(max-width: 860px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center bg-azione px-gutter py-[clamp(48px,6vw,72px)] text-white">
          <div className="w-full max-w-140">
            <span className="nastro nastro--bianco">Gran Prix {gp.stagione?.anno ?? ''}{gp.chiusa ? ' · classifica finale' : ''}</span>
            <h2 className="display mt-4.5 text-[clamp(48px,6vw,80px)] text-white">Un punto per ogni chilometro</h2>
            {podio.length ? (
              <ol className="mt-6 mb-0 max-w-130 list-none p-0">
                {podio.map((r) => (
                  <li key={r.atleta._id} className="flex items-baseline gap-4.5 border-b border-blu-400 py-2.5">
                    <span className="display mt-4.5 w-10 text-[44px] text-blu-200">
                      {r.posizione}
                    </span>
                    <span className="display mt-4.5 flex-1 text-[44px] text-white">
                      {nomeCompleto(r.atleta)}
                    </span>
                    <span className="display mt-4.5 text-[44px] text-white">
                      {r.punti}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 mb-0 text-[17px]">La classifica compare appena vengono inserite le prime gare della stagione.</p>
            )}
            <div className="mt-7.5 flex flex-wrap gap-3">
              <Link href={gp.stagione && gp.anni[0] !== gp.stagione.anno ? `/gran-prix/${gp.stagione.anno}` : '/gran-prix'} className="bottone bottone--bianco">
                Classifica completa
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="iscriviti" className="relative scroll-mt-20 bg-blu-700">
        <div className="relative min-h-130">
          <Image src="/foto/squadra.jpg" alt="La squadra in piazza" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center p-gutter">
            <div className="max-w-160 rounded-raggio bg-white px-[clamp(20px,5vw,56px)] py-[clamp(28px,5vw,44px)] text-center">
              <h2 className="display text-[clamp(44px,6vw,64px)]">
                Vieni a correre con noi
              </h2>
              <p className="mt-2.5 mb-5.5">
                Scrivici per allenamenti, tesseramento e settore giovanile.
                {impostazioni?.telefono ? ` Oppure chiama il ${impostazioni.telefono}.` : ''}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {impostazioni?.email ? (
                  <a href={`mailto:${impostazioni.email}`} className="bottone bottone--pieno">
                    Scrivici
                  </a>
                ) : null}
                {social.map((s) => (
                  <a key={s.url} href={s.url} className="bottone bottone--bordo" target="_blank" rel="noopener noreferrer">
                    {s.nome}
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
