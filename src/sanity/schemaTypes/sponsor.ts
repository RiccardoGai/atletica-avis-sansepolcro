import { defineField, defineType } from 'sanity'

/** Error message when the link does not belong to the given social network. */
const linkTo = (domain: string, name: string) => (url?: string) =>
  !url || new RegExp(`^https?://([a-z-]+\\.)?${domain}/.+`, 'i').test(url)
    ? true
    : `Incolla il link completo della pagina ${name}, ad esempio https://www.${domain}/nome`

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
    defineField({
      name: 'instagram',
      title: 'Instagram',
      description: 'Link della pagina Instagram. Se manca, l’icona non si vede.',
      type: 'url',
      validation: (r) => r.custom(linkTo('instagram.com', 'Instagram')),
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook',
      description: 'Link della pagina Facebook. Se manca, l’icona non si vede.',
      type: 'url',
      validation: (r) => r.custom(linkTo('facebook.com', 'Facebook')),
    }),
    defineField({ name: 'descrizione', title: 'Convenzione per i soci', type: 'text', rows: 2 }),
    defineField({ name: 'ordine', title: 'Posizione nell’elenco', type: 'number', initialValue: 100 }),
  ],
  orderings: [{ title: 'Ordine', name: 'ordineAsc', by: [{ field: 'ordine', direction: 'asc' }] }],
  preview: { select: { title: 'nome', media: 'logo', subtitle: 'url' } },
})
