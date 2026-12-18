import {defineField, defineType} from 'sanity'
import {richTextField} from './shared'

export const pageType = defineType({
  name: 'pagina',
  title: 'Pagina',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Indirizzo della pagina', type: 'slug', options: {source: 'titolo'}, validation: (r) => r.required()}),
    defineField({
      name: 'sezione',
      title: 'Sezione del menu',
      type: 'string',
      options: {
        list: [
          {title: 'La società', value: 'societa'},
          {title: 'Tesseramento', value: 'tesseramento'},
          {title: 'Settore giovanile', value: 'giovanile'},
          {title: 'Informative', value: 'informative'},
        ],
      },
    }),
    richTextField('corpo', 'Testo'),
  ],
  preview: {select: {title: 'titolo', subtitle: 'sezione'}},
})
