import type {StructureResolver} from 'sanity/structure'

const hidden = ['impostazioniSito', 'alboDoroGranPrix']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Impostazioni sito')
        .id('impostazioniSito')
        .child(S.document().schemaType('impostazioniSito').documentId('impostazioniSito')),
      S.listItem()
        .title('Gran Prix - albo d’oro')
        .id('alboDoroGranPrix')
        .child(S.document().schemaType('alboDoroGranPrix').documentId('alboDoroGranPrix')),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !hidden.includes(item.getId() ?? '')),
    ])
