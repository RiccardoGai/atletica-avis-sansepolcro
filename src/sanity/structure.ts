import type {StructureResolver} from 'sanity/structure'

const hidden = ['impostazioniSito']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Impostazioni sito')
        .id('impostazioniSito')
        .child(S.document().schemaType('impostazioniSito').documentId('impostazioniSito')),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !hidden.includes(item.getId() ?? '')),
    ])
