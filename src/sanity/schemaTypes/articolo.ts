import {defineArrayMember, defineField, defineType} from 'sanity'
import {categorieArticolo, testoRicco} from './shared'

export const articolo = defineType({
  name: 'articolo',
  title: 'Articolo',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required().max(120)}),
    defineField({
      name: 'slug',
      title: 'Indirizzo della pagina',
      type: 'slug',
      options: {source: 'titolo', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({name: 'data', title: 'Data', type: 'datetime', initialValue: () => new Date().toISOString(), validation: (r) => r.required()}),
    defineField({
      name: 'categoria',
      title: 'Categoria',
      type: 'string',
      options: {list: categorieArticolo, layout: 'radio'},
      initialValue: 'gare',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'copertina',
      title: 'Foto di copertina',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Descrizione della foto', type: 'string', validation: (r) => r.required()})],
    }),
    defineField({name: 'sommario', title: 'Riga di sintesi', type: 'text', rows: 2, validation: (r) => r.max(200)}),
    testoRicco('corpo', 'Testo'),
    defineField({
      name: 'foto',
      title: 'Altre foto',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Descrizione della foto', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'didascalia', title: 'Didascalia', type: 'string'}),
          ],
        }),
      ],
      options: {layout: 'grid'},
    }),
    defineField({name: 'evento', title: 'Evento collegato', type: 'reference', to: [{type: 'evento'}]}),
    defineField({
      name: 'vecchioId',
      title: 'Numero nel vecchio sito',
      type: 'number',
      readOnly: true,
      description: 'Compilato dall’importazione. Non modificare.',
    }),
  ],
  orderings: [{title: 'Più recenti prima', name: 'dataDesc', by: [{field: 'data', direction: 'desc'}]}],
  preview: {
    select: {title: 'titolo', subtitle: 'data', media: 'copertina'},
    prepare: ({title, subtitle, media}) => ({title, subtitle: subtitle?.slice(0, 10), media}),
  },
})
