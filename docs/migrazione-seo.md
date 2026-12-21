# Migrazione dal sito Drupal

Il dominio definitivo è `https://www.atleticaavissansepolcro.it`. I redirect permanenti in `next.config.ts` coprono il menu principale e gli articoli importati in `src/lib/legacy-articles.json`. Se cambia lo slug di una notizia importata, aggiorna anche la relativa voce nel file.

## Prima della dismissione

- Conserva un backup del database Drupal e dei file pubblici, compresi PDF e fotografie.
- Confronta gli URL della Search Console e del vecchio archivio con le destinazioni disponibili. Il controllo qui sotto copre il menu e le prime sei pagine dell’archivio, su 76 pagine complessive.
- Per le pagine da conservare, importa i contenuti e aggiungi un redirect verso una destinazione equivalente. Evita di inoltrare indiscriminatamente gli URL mancanti alla home.
- Verifica che il dominio con www sia quello principale su Vercel e che il dominio senza www rimandi allo stesso percorso.

## Collegamenti negli articoli importati

- L’articolo sul tesseramento 2025 contiene due link allo stesso [modulo Excel di Drupal](https://www.atleticaavissansepolcro.it/run/sites/default/files/imagepicker/Modulo%20affiliazione%202025_1.xlsx). Il file era raggiungibile al momento del controllo. Conservarne una copia prima della dismissione e aggiornare i link in Sanity per mantenere l’allegato storico.
- L’articolo Corribadiali del 12 giugno 2026 contiene un link a `/run/node/1322` che, dopo il redirect, riporta all’articolo stesso. Verificare in redazione quale destinazione si desidera.

## Dopo il passaggio

Verifica la proprietà in Google Search Console, invia `https://www.atleticaavissansepolcro.it/sitemap.xml` e controlla la home, un articolo e i vecchi link principali. Monitora gli errori 404 per individuare altri indirizzi da recuperare.

## URL senza una destinazione confermata

- [Cross sotto le Mura 2022 - Classifiche](https://www.atleticaavissansepolcro.it/run/3-cross-sotto-le-mura-sansepolcro-12-marzo-2022-classifiche)
- [Cross sotto le Mura 2023 - Classifiche](https://www.atleticaavissansepolcro.it/run/4-cross-sotto-le-mura-sansepolcro-19-marzo-2023-classifiche)
- [Cross sotto le Mura 2025 - Classifiche](https://www.atleticaavissansepolcro.it/run/5-cross-sotto-le-mura-sansepolcro-15-marzo-2025-classifiche)
- [Esordiadi 2023 Sansepolcro - Classifiche](https://www.atleticaavissansepolcro.it/run/Esordiadi2023)
- [33^ Notturna Sansepolcro - Comunicazione](https://www.atleticaavissansepolcro.it/run/node/1242)
- [Atleti autorizzati uso spogliatoi Stadio Tevere](https://www.atleticaavissansepolcro.it/run/node/1244)
- [3° Cross sotto le mura- Sansepolcro 12 marzo 2022](https://www.atleticaavissansepolcro.it/run/node/1250)
- [34^ Notturna città di Sansepolcro](https://www.atleticaavissansepolcro.it/run/node/1252)
- [Classifiche 34^ Notturna Città di Sansepolcro](https://www.atleticaavissansepolcro.it/run/node/1253)
- [Esordiadi 2022 Sansepolcro - Classifiche](https://www.atleticaavissansepolcro.it/run/node/1254)
- [Tesseramenti 2023](https://www.atleticaavissansepolcro.it/run/node/1255)
- [Apertura affiliazioni 2023](https://www.atleticaavissansepolcro.it/run/node/1256)
- [Pranzo sociale](https://www.atleticaavissansepolcro.it/run/node/1258)
- [Classifica finale Grand Prix 2022](https://www.atleticaavissansepolcro.it/run/node/1259)
- [Articolo senza titolo descrittivo, nodo 1261](https://www.atleticaavissansepolcro.it/run/node/1261)
- [4° Cross sotto le mura 2023- Sansepolcro](https://www.atleticaavissansepolcro.it/run/node/1270)
- [PREMIAZIONI A PALAZZO VECCHIO settore promozionale](https://www.atleticaavissansepolcro.it/run/node/1282)
- [Siti calendari gare](https://www.atleticaavissansepolcro.it/run/node/1291)
- [Bibbiena 17 maggio 2015](https://www.atleticaavissansepolcro.it/run/running/bibbiena-17-maggio-2015)
- [Campionati regionali cross - Empoli 17 gennaio 2016](https://www.atleticaavissansepolcro.it/run/running/campionati-regionali-cross-empoli-17-gennaio-2016)
- [Classifiche Palio della Vittoria 2011](https://www.atleticaavissansepolcro.it/run/running/classifica-palio-della-vittoria-2011)
- [Classifiche Palio della Vittoria 2015 - Foto](https://www.atleticaavissansepolcro.it/run/running/classifiche-palio-della-vittoria-2015-foto)
- [Consiglio Direttivo](https://www.atleticaavissansepolcro.it/run/running/consiglio-direttivo)
- [Correre per...](https://www.atleticaavissansepolcro.it/run/running/correre-per%E2%80%A6)
- [Cross sotto le Mura 2019 - Classifiche](https://www.atleticaavissansepolcro.it/run/running/cross-sotto-le-mura-2019-classifiche)
- [Cross sotto le Mura 2020 - Classifiche](https://www.atleticaavissansepolcro.it/run/running/cross-sotto-le-mura-2020-classifiche)
- [Duathlon Sansepolcro 2015 - classifiche](https://www.atleticaavissansepolcro.it/run/running/duathlon-sansepolcro-2015-classifiche)
- [Duathlon Sansepolcro 2015 - Foto](https://www.atleticaavissansepolcro.it/run/running/duathlon-sansepolcro-2015-foto)
- [Duathlon Sansepolcro 2016 - classifiche](https://www.atleticaavissansepolcro.it/run/running/duathlon-sansepolcro-2016-classifiche)
- [Duathlon Sansepolcro 2016 - foto](https://www.atleticaavissansepolcro.it/run/running/duathlon-sansepolcro-2016-foto)
- [Esordiadi 2015 , Castiglion Fiorentino](https://www.atleticaavissansepolcro.it/run/running/esordiadi-2015-castiglion-fiorentino-0)
- [Foligno 2017](https://www.atleticaavissansepolcro.it/run/running/foligno-2017)
- [Foto Bucine 2017](https://www.atleticaavissansepolcro.it/run/running/foto-bucine-campionati-toscani-cross-29-gennaio-2017)
- [Foto campo tevere 7 maggio 2015](https://www.atleticaavissansepolcro.it/run/running/foto-campo-tevere-7-maggio-2015)
- [Foto Esordiadi 2016 prima prova](https://www.atleticaavissansepolcro.it/run/running/foto-esordiadi-2016-prima-prova)
- [Foto Esordiadi 9 maggio 2015](https://www.atleticaavissansepolcro.it/run/running/foto-esordiadi-9-maggio-2015)
- [Foto Foligno 17 gennaio 2016](https://www.atleticaavissansepolcro.it/run/running/foto-foligno-17-gennaio-2016)
- [Foto Golden Gala - Roma 4 giugno 2015](https://www.atleticaavissansepolcro.it/run/running/foto-golden-gala-roma-4-giugno-2015)
- [Foto Lamarina 2015](https://www.atleticaavissansepolcro.it/run/running/foto-lamarina-2015)
- [Foto - Lucca , campionati di Società di cross](https://www.atleticaavissansepolcro.it/run/running/foto-lucca-campionati-di-societ%C3%A0-di-cross)
- [Foto - Memorial Annetti 2015](https://www.atleticaavissansepolcro.it/run/running/foto-memorial-annetti-2015)
- [Foto Miniolimpiadi 2015](https://www.atleticaavissansepolcro.it/run/running/foto-miniolimpiadi-2015)
- [Foto Narni 13 dicembre 2015](https://www.atleticaavissansepolcro.it/run/running/foto-narni-13-dicembre-2015)
- [Foto Santa Fiora 2015](https://www.atleticaavissansepolcro.it/run/running/foto-santa-fiora-2015)
- [Foto Stramarzolina-Capanne](https://www.atleticaavissansepolcro.it/run/running/foto-stramarzolina-capanne)
- [Foto Strozzacapponi 13 marzo 2016](https://www.atleticaavissansepolcro.it/run/running/foto-strozzacapponi-13-marzo-2016)
- [Gestione Cookie](https://www.atleticaavissansepolcro.it/run/running/gestione-cookie)
- [Giro dei Tre Paesi 2015 - classifica e foto](https://www.atleticaavissansepolcro.it/run/running/giro-dei-tre-paesi-2015-classifica-e-foto)
- [Golden Gala 2016](https://www.atleticaavissansepolcro.it/run/running/golden-gala-2016-1)
- [Mezza Città di Castello 2015 - Foto e Classifiche](https://www.atleticaavissansepolcro.it/run/running/mezza-citt%C3%A0-di-castello-2015)
- [Notturna 2015 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-2015-classifiche)
- [Notturna 2016 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-2016-classifiche)
- [Notturna 2016 - foto](https://www.atleticaavissansepolcro.it/run/running/notturna-2016-foto)
- [Notturna 2017 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-2017-classifiche)
- [Notturna 2011 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-sansepolcro-2011-classifiche)
- [Notturna 2012 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-sansepolcro-2012-classifiche)
- [Notturna 2013 - classifiche](https://www.atleticaavissansepolcro.it/run/running/notturna-sansepolcro-2013-classifiche)
- [Classifiche Palio della Vittoria 2012](https://www.atleticaavissansepolcro.it/run/running/palio-della-vittoria-2012-classifica-generale)
- [Pieve S.Stefano 2015 - Classifica e foto](https://www.atleticaavissansepolcro.it/run/running/pieve-sstefano-2015-foto-e-classifica)
- [Sorci 2012 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2012-classifiche)
- [Sorci 2013 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2013-classifiche)
- [Sorci 2014 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2014-classifiche)
- [Sorci 2015 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2015-classifiche)
- [Sorci 2016 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2016-classifiche)
- [Sorci 2016 - Foto](https://www.atleticaavissansepolcro.it/run/running/sorci-2016-foto)
- [Sorci 2017 - classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2017-classifiche)
- [Sorci 2017 - Classifiche](https://www.atleticaavissansepolcro.it/run/running/sorci-2017-classifiche-0)
- [Sorci 2017 - Foto](https://www.atleticaavissansepolcro.it/run/running/sorci-2017-foto)
- [Statuto](https://www.atleticaavissansepolcro.it/run/running/statuto)
