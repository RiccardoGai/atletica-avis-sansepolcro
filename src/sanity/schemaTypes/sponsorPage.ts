import { defineField, defineType } from 'sanity'
import { downloadsField } from './shared'

/** "Become a sponsor" box at the bottom of the sponsor page. One document only. */
export const sponsorPageType = defineType({
  name: 'paginaSponsor',
  title: 'Pagina sponsor',
  type: 'document',
  fields: [
    defineField({
      name: 'titolo',
      title: 'Titolo',
      type: 'string',
      description: 'Titolo del riquadro in fondo alla pagina Sponsor.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'testo',
      title: 'Testo',
      type: 'text',
      rows: 4,
      description: 'Invito alle aziende. Se manca, il riquadro non si vede.',
    }),
    downloadsField('Presentazione da scaricare'),
  ],
  preview: { prepare: () => ({ title: 'Pagina sponsor' }) },
})
