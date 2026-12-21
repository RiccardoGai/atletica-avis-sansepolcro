import { qSettings, type SiteSettings } from '@/lib/queries'
import { fetchSanity } from '@/lib/sanity'

export const metadata = { title: 'Privacy e statistiche', robots: { index: false, follow: true } }
export const revalidate = 300

export default async function PrivacyPage() {
  const settings = await fetchSanity<SiteSettings | null>(qSettings, {}, null)
  return (
    <article className="wrap rich-text max-w-200 py-10">
      <h1 className="display text-[clamp(42px,6vw,72px)]">Privacy e statistiche</h1>
      <p>
        Atletica Avis Sansepolcro ASD è titolare del trattamento per le statistiche di questo sito. Puoi consultare
        tutte le pagine pubbliche anche se rifiuti le misurazioni facoltative.
      </p>
      <h2>Cosa puoi scegliere</h2>
      <p>
        Prima del tuo consenso i due strumenti di Vercel sono disattivati. Puoi attivarli separatamente e cambiare idea
        in qualsiasi momento da «Preferenze statistiche» in fondo a ogni pagina. La revoca vale per le misurazioni
        future.
      </p>
      <ul>
        <li>
          <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> ci aiuta a capire quali
          pagine vengono visitate, da dove provengono le visite e quali dispositivi vengono usati.
        </li>
        <li>
          <a href="https://vercel.com/docs/speed-insights/privacy-policy">Vercel Speed Insights</a> misura i tempi di
          caricamento e la risposta delle pagine sui diversi dispositivi.
        </li>
      </ul>
      <p>
        Se acconsenti, Vercel riceve dati tecnici sulla richiesta, sul browser, sul dispositivo e sulla pagina. Togliamo
        i parametri e i frammenti dall’indirizzo della pagina prima dell’invio. Gli strumenti usano identificativi
        derivati dalla richiesta che cambiano ogni 24 ore. Usiamo i risultati in forma aggregata per migliorare il sito.
      </p>
      <h2>Come ricordiamo la scelta</h2>
      <p>
        Salviamo solo le tue preferenze e la scadenza nella memoria locale del browser per sei mesi. Se cancelli i dati
        del sito o cambi dispositivo, potremo chiederti di scegliere di nuovo.
      </p>
      <h2>Ricerca Google</h2>
      <p>
        Google Search Console consente di consultare dati sulle ricerche che portano al sito. Per la verifica della
        proprietà usiamo il DNS o un tag HTML, senza installare Google Analytics.
      </p>
      <h2>Contatti e diritti</h2>
      <p>
        Per informazioni sul trattamento o per esercitare i diritti di accesso, rettifica, cancellazione, limitazione,
        opposizione e portabilità, quando applicabili, scrivi a{' '}
        {settings?.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : 'Atletica Avis Sansepolcro ASD'}.
        Puoi presentare reclamo al{' '}
        <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.
      </p>
    </article>
  )
}
