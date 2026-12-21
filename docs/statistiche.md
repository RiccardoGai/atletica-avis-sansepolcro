# Statistiche e verifica del sito

## Vercel

Nel [progetto Atletica Avis](https://vercel.com/riccardogais-projects/atletica-avis-sansepolcro) controlla che Web Analytics e Speed Insights siano attivi. Per ciascuno apri la sezione corrispondente e seleziona **Enable** se necessario. Dopo l'attivazione esegui il deploy di produzione con le variabili di sistema Vercel disponibili durante la build.

Il banner e il pulsante «Preferenze statistiche» compaiono solo sul sito pubblico nella build di produzione con `VERCEL_ENV=production`. In locale, nelle anteprime e nello Studio restano esclusi insieme agli script. Le visite e le prestazioni dipendono da due consensi separati. I report rappresentano solo le persone che accettano le misurazioni.

Prima della pubblicazione conferma con la società le condizioni applicabili al progetto, inclusi i tempi di conservazione dei dati presso Vercel e gli eventuali trasferimenti extra UE. Integra l'informativa in `src/app/(site)/privacy/page.tsx` con i dettagli confermati. I sei mesi indicati si riferiscono alla preferenza locale. La rotazione giornaliera degli identificativi è distinta dalla conservazione dei dati statistici.

## Google Search Console

- Per la proprietà Dominio `atleticaavissansepolcro.it`, aggiungi al DNS il record TXT fornito da [Search Console](https://search.google.com/search-console). Conservalo anche dopo la verifica.
- In alternativa, per la proprietà Prefisso URL `https://www.atleticaavissansepolcro.it/`, scegli **Tag HTML**. Imposta `GOOGLE_SITE_VERIFICATION` in Vercel Production con il solo valore di `content`, quindi esegui il deploy. Il codice viene inserito nella home.
- Dopo il passaggio al nuovo sito, completa la verifica in Google e invia `https://www.atleticaavissansepolcro.it/sitemap.xml`.

## Verifica dopo il deploy

Su un browser senza preferenze salvate, controlla in Rete che i due script siano assenti. Accetta un solo servizio, visita un'altra pagina e verifica la ricezione del dato nella dashboard corrispondente. Revoca dal footer e ripeti con l'altro servizio. Le richieste di Vercel possono avere percorsi generati durante la build.
