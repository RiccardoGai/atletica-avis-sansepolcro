import {defineArrayMember, defineField, defineType} from 'sanity'

export const galleria = defineType({
  name: 'galleria',
  title: 'Galleria fotografica',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Indirizzo della pagina', type: 'slug', options: {source: 'titolo'}, validation: (r) => r.required()}),
    defineField({name: 'data', title: 'Data', type: 'date'}),
    defineField({name: 'evento', title: 'Evento', type: 'reference', to: [{type: 'evento'}]}),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'array',
      options: {layout: 'grid'},
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Descrizione della foto', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'didascalia', title: 'Didascalia', type: 'string', description: 'Senza nomi di minorenni.'}),
          ],
        }),
      ],
    }),
  ],
  preview: {select: {title: 'titolo', subtitle: 'data', media: 'foto.0'}},
})
