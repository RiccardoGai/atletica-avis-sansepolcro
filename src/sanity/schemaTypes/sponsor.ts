import { defineField, defineType } from 'sanity'

/** A sponsor of the club, shown on the sponsor page and in the footer strip. */
export const sponsorType = defineType({
  name: 'sponsor',
  title: 'Sponsor',
  type: 'document',
  fields: [
    defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Descrizione', type: 'string' })],
    }),
    defineField({ name: 'url', title: 'Sito', type: 'url' }),
    defineField({ name: 'descrizione', title: 'Convenzione per i soci', type: 'text', rows: 2 }),
    defineField({ name: 'ordine', title: 'Posizione nell’elenco', type: 'number', initialValue: 100 }),
  ],
  orderings: [{ title: 'Ordine', name: 'ordineAsc', by: [{ field: 'ordine', direction: 'asc' }] }],
  preview: { select: { title: 'nome', media: 'logo', subtitle: 'url' } },
})
