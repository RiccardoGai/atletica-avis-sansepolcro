import type { StructureResolver } from 'sanity/structure'

/** Types reached through their own menu entries above, so they are left out of the generic list. */
const hidden = [
  'atleta',
  'impostazioniSito',
  'alboDoroGranPrix',
  'stagioneGranPrix',
  'granPrixAtleta',
  'tesseramento',
  'settoreGiovanile',
  'paginaSponsor',
]

const athleteViews = [
  {
    id: 'attivi',
    title: 'Tesserati attivi',
    description: 'In elenco sul sito',
    filter: '_type == "atleta" && attivo != false',
  },
  {
    id: 'ex',
    title: 'Ex tesserati',
    description: 'Fuori elenco sul sito',
    filter: '_type == "atleta" && attivo == false',
  },
  { id: 'tutti', title: 'Tutti gli atleti', description: 'Anagrafica completa', filter: '_type == "atleta"' },
]

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Impostazioni sito')
        .id('impostazioniSito')
        .child(S.document().schemaType('impostazioniSito').documentId('impostazioniSito')),
      S.listItem()
        .title('Tesseramento')
        .id('tesseramento')
        .child(S.document().schemaType('tesseramento').documentId('tesseramento')),
      S.listItem()
        .title('Settore giovanile')
        .id('settoreGiovanile')
        .child(S.document().schemaType('settoreGiovanile').documentId('settoreGiovanile')),
      S.listItem()
        .title('Pagina sponsor')
        .id('paginaSponsor')
        .child(S.document().schemaType('paginaSponsor').documentId('paginaSponsor')),
      S.listItem()
        .title('Gran Prix')
        .id('granPrix')
        .child(
          S.list()
            .title('Gran Prix')
            .items([
              S.listItem()
                .title('Schede atleti per stagione')
                .id('schede')
                .child(
                  S.documentTypeList('stagioneGranPrix')
                    .title('Scegli la stagione')
                    .child((seasonId) =>
                      S.documentList()
                        .title('Schede atleti')
                        .schemaType('granPrixAtleta')
                        .filter('_type == "granPrixAtleta" && stagione._ref == $season')
                        .params({ season: seasonId.replace(/^drafts\./, '') })
                        .initialValueTemplates([
                          S.initialValueTemplateItem('granPrixCard-season', {
                            seasonId: seasonId.replace(/^drafts\./, ''),
                          }),
                        ]),
                    ),
                ),
              S.documentTypeListItem('stagioneGranPrix').title('Stagioni e regolamento'),
              S.listItem()
                .title('Albo d’oro')
                .id('alboDoroGranPrix')
                .child(S.document().schemaType('alboDoroGranPrix').documentId('alboDoroGranPrix')),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Atleti')
        .id('atleti')
        .child(
          S.list()
            .title('Atleti')
            .items(
              athleteViews.flatMap(({ id, title, description, filter }) => [
                S.divider().title(description),
                S.listItem()
                  .id(id)
                  .title(title)
                  .child(
                    S.documentTypeList('atleta')
                      .title(title)
                      .filter(filter)
                      .defaultOrdering([
                        { field: 'cognome', direction: 'asc' },
                        { field: 'nome', direction: 'asc' },
                      ]),
                  ),
              ]),
            ),
        ),
      ...S.documentTypeListItems().filter((item) => !hidden.includes(item.getId() ?? '')),
    ])
