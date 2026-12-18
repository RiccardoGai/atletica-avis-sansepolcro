# Design del sito

Design approvato a dicembre 2026. Fonte originale: canvas "Sito Atletica Avis Sansepolcro" su claude.ai
(https://claude.ai/artifact/LAzgGKhLm4aFbUHg7zsCJW).

## Cosa c'è in questa cartella

| Cartella | Contenuto |
|---|---|
| `png/` | Immagini delle tavole: guida di stile, home, articolo, home su telefono. Da guardare per capire l'aspetto voluto. |
| `anteprima/` | Le stesse tavole come pagine HTML che si aprono nel browser (doppio clic), con font e foto inclusi. |
| `mockup/` | File sorgente del canvas (`.dc.html`) incluse Gran Prix e Tesserati con i filtri. Si vedono bene solo dentro il canvas di claude.ai; qui servono come riferimento del markup. |

Il sito vero (`src/`) implementa questo design con Tailwind CSS: `src/app/globals.css` contiene i colori (`@theme`) e i componenti che si ripetono.

## Guida di stile

### Direzione

Sito da società sportiva vera, non da landing page: foto grandi delle nostre gare, titoli grandi, sezioni alternate tra blocco colorato e foto. Bianco e blu come la maglia e come il sito del Triathlon Altotevere (stessa famiglia). Il rosso Avis resta solo nel logo e negli avvisi.

Ispirazione per la struttura: sslazioatletica.org (foto di squadra a tutto schermo, titolo enorme, nastri, card con foto). Non copiarne i colori.

### Colori

| Nome | Hex | Uso |
|---|---|---|
| Blu Altotevere | `#004DBF` | Colore principale: bottoni, link, fasce, nastri. Uguale al sito del triathlon. Bianco sopra: 7,5:1. |
| Azzurro maglia | `#3C78D2` | Grafica, barre, numeri grandi, linee. Non per testo piccolo. |
| Blu scuro | `#00378C` | Piede del sito, hover dei bottoni, velo sulle foto. |
| Blu notte | `#0B1F4A` | Titoli e testi importanti. Mai come grande fondo. |
| Cielo | `#EEF4FD` | Fondo delle sezioni alternate. |
| Fondo pagina | `#F6F8FB` | Fondo generale. |
| Bianco | `#FFFFFF` | Card, testata, fondo principale. |
| Testo | `#394657` | Testo normale. |
| Testo secondario | `#4E5D71` | Date, didascalie, briciole. |
| Bordi | `#DCE3EC` | Bordi di card e righe. |
| Rosso Avis | `#E00018` | Solo logo e avvisi. Mai fondi, mai bottoni. |

Scala completa del blu: 50 `#EEF4FD`, 100 `#D8E6FA`, 200 `#B0CCF4`, 300 `#7FAAEA`, 400 `#3C78D2`, 500 `#1F63CC`, 600 `#004DBF`, 700 `#00378C`, 800 `#062B6B`, 900 `#0B1F4A`.

Podio del Gran Prix: oro `#D9A21B` (numero `#9A7200`), argento `#9AA6B2` (numero `#6A7A8F`), bronzo `#B86E3C`.
Messaggi: successo `#1E8C4B`, attenzione `#B86E00`, errore `#C70016`.

Proporzioni su una pagina: circa 60% bianco, 15% cielo, 13% blu, 10% blu notte, 2% rosso.

Da evitare: azzurro pastello (`#6EC1EC`), fondi grandi rossi o neri, sfumature, ombre, bagliori, verde come colore principale (è del triathlon), rosso sui bottoni.

### Caratteri

- **Bebas Neue** per titoli e numeri, sempre maiuscolo, interlinea 0,98.
- **Poppins** 400/500/600 per tutto il resto. Testo 16–18 px, interlinea 1,7.
- Ospitati nel sito (`src/fonts`, licenza SIL OFL): nessuna chiamata a Google Fonts.

Scala dei titoli: display 120–150 px, H1 80–96 px, H2 56 px, H3 36 px, numeri 44–64 px.
Occhiello: Poppins 600, 13 px, maiuscolo, spaziatura 0,2 em.

### Componenti

- **Nastro**: etichetta con le punte a coda di rondine (`clip-path`), blu con testo bianco; bianco sopra i blocchi blu; blu notte per le categorie.
- **Bottoni**: angoli 3–4 px, maiuscolo spaziato. Pieno blu Altotevere; bordo blu notte su bianco; bianco sopra i blocchi blu.
- **Testata pagine interne**: foto a tutta larghezza con velo `rgba(0,55,140,.74)`, titolo bianco, briciole, barretta bianca.
- **Blocco diviso**: metà blu Altotevere con testo bianco, metà foto.
- **Card con foto**: foto con fascia blu scuro trasparente in basso e titolo bianco.
- **Card notizia**: foto 16:10, data blu maiuscola, titolo Bebas blu notte.
- **Riga classifica**: card bianca con bordo sinistro oro/argento/bronzo per il podio, posizione e punti in Bebas, barra in azzurro maglia.
- **Scheda atleta**: cerchio blu con le iniziali, nome in Bebas, categoria in nastro blu notte.

Niente ombre, niente sfumature. Animazioni solo leggere (zoom delle foto al passaggio), disattivate con `prefers-reduced-motion`.

### Accessibilità

Contrasto almeno 4,5:1 per il testo normale, bersagli tocco di almeno 44 px, focus visibile (contorno `#3C78D2`), testo alternativo sulle foto, menu a tendina sotto i 1100 px.
