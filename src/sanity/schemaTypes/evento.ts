import {defineField, defineType} from 'sanity'

export const evento = defineType({
  name: 'evento',
  title: 'Evento',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Indirizzo della pagina', type: 'slug', options: {source: 'titolo'}, validation: (r) => r.required()}),
    defineField({name: 'data', title: 'Data e ora', type: 'datetime', validation: (r) => r.required()}),
    defineField({name: 'luogo', title: 'Luogo', type: 'string'}),
    defineField({
      name: 'tipo',
      title: 'Tipo',
      type: 'string',
      options: {
        list: [
          {title: 'Gara di società', value: 'gara-societa'},
          {title: 'Gara amica', value: 'gara-amica'},
          {title: 'Allenamento', value: 'allenamento'},
          {title: 'Altro', value: 'altro'},
        ],
      },
      initialValue: 'gara-societa',
    }),
    defineField({name: 'descrizione', title: 'Descrizione', type: 'text', rows: 4}),
    defineField({
      name: 'locandina',
      title: 'Locandina',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Descrizione della locandina', type: 'string', validation: (r) => r.required()})],
    }),
    defineField({name: 'linkIscrizione', title: 'Link di iscrizione', type: 'url'}),
  ],
  orderings: [{title: 'Data', name: 'dataAsc', by: [{field: 'data', direction: 'desc'}]}],
  preview: {
    select: {title: 'titolo', subtitle: 'data'},
    prepare: ({title, subtitle}) => ({title, subtitle: subtitle?.slice(0, 10)}),
  },
})
