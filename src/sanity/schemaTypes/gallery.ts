import {defineArrayMember, defineField, defineType} from 'sanity'

export const galleryType = defineType({
  name: 'galleria',
  title: 'Galleria fotografica',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Indirizzo della pagina', type: 'slug', options: {source: 'titolo'}, validation: (r) => r.required()}),
    defineField({name: 'data', title: 'Data', type: 'date'}),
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
