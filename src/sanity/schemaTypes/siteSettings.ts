import { defineArrayMember, defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'impostazioniSito',
  title: 'Impostazioni del sito',
  type: 'document',
  fields: [
    defineField({
      name: 'nomeSocieta',
      title: 'Nome della società',
      type: 'string',
      initialValue: 'Atletica Avis Sansepolcro',
    }),
    defineField({
      name: 'federazioni',
      title: 'Federazioni e affiliazioni',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'testo', title: 'Testo', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'sottotitolo', title: 'Sottotitolo', type: 'string' }),
            defineField({
              name: 'tipo',
              title: 'Tipo',
              type: 'string',
              options: {
                list: [
                  { title: 'Federazione', value: 'federazione' },
                  { title: 'Circuito di gare', value: 'circuito' },
                ],
                layout: 'radio',
              },
              initialValue: 'federazione',
            }),
            defineField({
              name: 'immagine',
              title: 'Immagine',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Descrizione', type: 'string' })],
            }),
            defineField({ name: 'link', title: 'Link', type: 'url' }),
          ],
          preview: { select: { title: 'testo', media: 'immagine' } },
        }),
      ],
    }),
    defineField({
      name: 'logo',
      title: 'Logo del sito',
      type: 'image',
      options: { hotspot: true },
      description: 'Se vuoto viene usato il logo predefinito.',
      fields: [defineField({ name: 'alt', title: 'Descrizione', type: 'string' })],
    }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'telefono', title: 'Telefono', type: 'string' }),
    defineField({
      name: 'impianto',
      title: 'Impianto sportivo',
      type: 'text',
      rows: 3,
      description: 'Indirizzo e orari.',
    }),
    defineField({
      name: 'social',
      title: 'Social',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'url', title: 'Indirizzo', type: 'url', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'nome', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'linkTriathlon',
      title: 'Sito del triathlon',
      type: 'url',
      initialValue: 'https://www.triathlonaltotevere.it/',
    }),
    defineField({ name: 'testoHome', title: 'Testo di presentazione in home', type: 'text', rows: 4 }),
  ],
  preview: { prepare: () => ({ title: 'Impostazioni del sito' }) },
})
