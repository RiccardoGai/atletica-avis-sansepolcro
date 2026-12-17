import type {StructureResolver} from 'sanity/structure'

const hidden = ['impostazioniSito', 'alboDoroGranPrix', 'stagioneGranPrix', 'granPrixAtleta']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Impostazioni sito')
        .id('impostazioniSito')
        .child(S.document().schemaType('impostazioniSito').documentId('impostazioniSito')),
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
                    .child((stagioneId) =>
                      S.documentList()
                        .title('Schede atleti')
                        .schemaType('granPrixAtleta')
                        .filter('_type == "granPrixAtleta" && stagione._ref == $stagione')
                        .params({stagione: stagioneId.replace(/^drafts\./, '')})
                        .initialValueTemplates([
                          S.initialValueTemplateItem('granPrixAtleta-stagione', {stagioneId: stagioneId.replace(/^drafts\./, '')}),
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
      ...S.documentTypeListItems().filter((item) => !hidden.includes(item.getId() ?? '')),
    ])
