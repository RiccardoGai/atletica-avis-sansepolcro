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
      <section style={{position: 'relative', height: 'clamp(380px, 56vw, 760px)', background: 'var(--blu-700)'}}>
        <Image
          src="/foto/partenza.jpg"
          alt="Gli atleti dell’Atletica Avis Sansepolcro alla partenza di una gara"
          fill
          priority
          sizes="100vw"
          style={{objectFit: 'cover'}}
        />
      </section>

      <section style={{background: '#fff', textAlign: 'center', padding: 'clamp(56px, 8vw, 88px) 0 clamp(64px, 8vw, 96px)'}}>
        <div className="contenitore">
          <div className="occhiello">Noi siamo l’</div>
          <h1 className="display" style={{fontSize: 'clamp(64px, 11vw, 150px)', color: 'var(--blu-600)', marginTop: 6}}>
            Atletica Avis Sansepolcro
          </h1>
          <div style={{marginTop: 22}}>
            <span className="nastro">ASD · Sansepolcro · Arezzo</span>
          </div>
          <p className="display" style={{marginTop: 36, fontSize: 'clamp(30px, 4vw, 44px)'}}>
            Vieni a <span style={{background: 'var(--blu-100)', padding: '0 8px'}}>correre</span> con noi
          </p>
          {impostazioni?.testoHome ? (
            <p style={{maxWidth: 640, margin: '18px auto 0', fontSize: 17}}>{impostazioni.testoHome}</p>
          ) : null}
          <div className="bottoni" style={{justifyContent: 'center', marginTop: 28}}>
            <Link href="/tesseramento" className="bottone bottone--pieno">
              Iscriviti
            </Link>
            <Link href="/notizie" className="bottone bottone--bordo">
              Le ultime notizie
            </Link>
          </div>
        </div>
      </section>

      <section className="diviso">
        <div className="diviso__testo">
          <div className="diviso__interno">
            <span className="nastro nastro--bianco">La società</span>
            <h2 className="display">Una squadra di ogni età</h2>
            <p style={{margin: '20px 0 0', fontSize: 17, maxWidth: 520}}>
              <strong>Dal settore giovanile ai master</strong>: allenamenti, gare su strada e in pista, il Gran Prix sociale e il Triathlon
              Altotevere. Tutto con la maglia bianca e blu dell’Avis.
            </p>
            <div className="bottoni" style={{marginTop: 28}}>
              <Link href="/tesserati" className="bottone bottone--bianco">
                Chi corre con noi
              </Link>
            </div>
          </div>
        </div>
        <div className="diviso__foto">
          <Image src="/foto/societa.jpg" alt="Atleti Avis Sansepolcro dopo una gara in piazza" fill sizes="(max-width: 860px) 100vw, 50vw" />
        </div>
      </section>

      <section className="sezione contenitore">
        <span className="nastro">Entra in squadra</span>
        <h2 className="display sezione__titolo" style={{marginBottom: 34}}>
          Corri con la maglia Avis
        </h2>
        <div className="griglia-4">
          {riquadri.map((r) => (
            <Link key={r.titolo} href={r.href} className="riquadro">
              <Image src={r.foto} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw" />
              <div className="riquadro__fascia">
                <div className="display">{r.titolo}</div>
                <p>{r.testo}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {notizie.length ? (
        <section className="sezione contenitore">
          <div className="sezione__testa">
            <div>
              <span className="nastro">Notizie</span>
              <h2 className="display sezione__titolo">Dal campo e dalle gare</h2>
            </div>
            <Link href="/notizie" className="bottone bottone--bordo">
              Tutte le notizie
            </Link>
          </div>
          <div className="griglia-3">
            {notizie.map((a) => (
              <CardNotizia key={a._id} articolo={a} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="diviso diviso--inverso" style={{marginTop: 'clamp(64px, 8vw, 96px)'}}>
        <div className="diviso__foto">
          <Image src="/foto/gran-prix.jpg" alt="Atleti in piazza dopo una gara del Gran Prix" fill sizes="(max-width: 860px) 100vw, 50vw" />
        </div>
        <div className="diviso__testo">
          <div className="diviso__interno">
            <span className="nastro nastro--bianco">Gran Prix {gp.stagione?.anno ?? ''}{gp.finale ? ' · classifica finale' : ''}</span>
            <h2 className="display">Un punto per ogni chilometro</h2>
            {podio.length ? (
              <ol style={{listStyle: 'none', margin: '24px 0 0', padding: 0, maxWidth: 520}}>
                {podio.map((r) => (
                  <li key={r.atleta._id} style={{display: 'flex', alignItems: 'baseline', gap: 18, padding: '10px 0', borderBottom: '1px solid var(--blu-400)'}}>
                    <span className="display" style={{fontSize: 44, color: 'var(--blu-200)', width: 40}}>
                      {r.posizione}
                    </span>
                    <span className="display" style={{fontSize: 44, color: '#fff', flex: 1}}>
                      {nomeCompleto(r.atleta)}
                    </span>
                    <span className="display" style={{fontSize: 44, color: '#fff'}}>
                      {r.punti}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p style={{margin: '20px 0 0', fontSize: 17}}>La classifica compare appena vengono inserite le prime gare della stagione.</p>
            )}
            <div className="bottoni" style={{marginTop: 30}}>
              <Link href={gp.finale && gp.stagione && gp.anni[0] !== gp.stagione.anno ? `/gran-prix/${gp.stagione.anno}` : '/gran-prix'} className="bottone bottone--bianco">
                Classifica completa
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="iscriviti" style={{position: 'relative', background: 'var(--blu-700)', scrollMarginTop: 80}}>
        <div style={{position: 'relative', minHeight: 520}}>
          <Image src="/foto/squadra.jpg" alt="La squadra in piazza" fill sizes="100vw" style={{objectFit: 'cover'}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--gutter)'}}>
            <div style={{background: '#fff', textAlign: 'center', padding: 'clamp(28px, 5vw, 44px) clamp(20px, 5vw, 56px)', maxWidth: 640, borderRadius: 4}}>
              <h2 className="display" style={{fontSize: 'clamp(44px, 6vw, 64px)'}}>
                Vieni a correre con noi
              </h2>
              <p style={{margin: '10px 0 22px'}}>
                Scrivici per allenamenti, tesseramento e settore giovanile.
                {impostazioni?.telefono ? ` Oppure chiama il ${impostazioni.telefono}.` : ''}
              </p>
              <div className="bottoni" style={{justifyContent: 'center'}}>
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
