import {defineField, defineType} from 'sanity'
import {testoRicco} from './shared'

export const pagina = defineType({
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
    testoRicco('corpo', 'Testo'),
    defineField({name: 'vecchioId', title: 'Numero nel vecchio sito', type: 'number', readOnly: true}),
  ],
  preview: {select: {title: 'titolo', subtitle: 'sezione'}},
})
