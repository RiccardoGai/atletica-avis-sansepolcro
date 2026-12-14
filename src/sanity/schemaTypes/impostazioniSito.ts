import {defineArrayMember, defineField, defineType} from 'sanity'

export const impostazioniSito = defineType({
  name: 'impostazioniSito',
  title: 'Impostazioni del sito',
  type: 'document',
  fields: [
    defineField({name: 'nomeSocieta', title: 'Nome della società', type: 'string', initialValue: 'Atletica Avis Sansepolcro'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'telefono', title: 'Telefono', type: 'string'}),
    defineField({name: 'impianto', title: 'Impianto sportivo', type: 'text', rows: 3, description: 'Indirizzo e orari.'}),
    defineField({
      name: 'social',
      title: 'Social',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'url', title: 'Indirizzo', type: 'url', validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'nome', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({name: 'linkTriathlon', title: 'Sito del triathlon', type: 'url', initialValue: 'https://www.triathlonaltotevere.it/'}),
    defineField({
      name: 'sponsor',
      title: 'Sponsor e convenzioni',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required()}),
            defineField({
              name: 'logo',
              title: 'Logo',
              type: 'image',
              fields: [defineField({name: 'alt', title: 'Descrizione', type: 'string'})],
            }),
            defineField({name: 'url', title: 'Sito', type: 'url'}),
            defineField({name: 'descrizione', title: 'Convenzione per i soci', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'nome', media: 'logo'}},
        }),
      ],
    }),
    defineField({name: 'testoHome', title: 'Testo di presentazione in home', type: 'text', rows: 4}),
  ],
  preview: {prepare: () => ({title: 'Impostazioni del sito'})},
})
