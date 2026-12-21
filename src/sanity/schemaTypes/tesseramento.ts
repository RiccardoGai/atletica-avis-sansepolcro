import { defineArrayMember, defineField, defineType } from 'sanity'
import { richTextField } from './shared'

/** Membership page: prices, text, what the fee includes and forms to download. One document only. */
export const tesseramentoType = defineType({
  name: 'tesseramento',
  title: 'Tesseramento',
  type: 'document',
  fields: [
    defineField({
      name: 'titolo',
      title: 'Titolo',
      type: 'string',
      initialValue: 'Tesseramento',
    }),
    defineField({
      name: 'quote',
      title: 'Quote di tesseramento',
      type: 'array',
      description: 'I prezzi mostrati in cima alla pagina. Trascinali per cambiarne l’ordine.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'quota',
          title: 'Quota',
          fields: [
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'prezzo',
              title: 'Prezzo in euro',
              type: 'number',
              validation: (r) => r.required().min(0),
            }),
            defineField({
              name: 'nota',
              title: 'Nota',
              type: 'string',
              description: 'Esempio: "Conviene: risparmi 10 €".',
            }),
            defineField({
              name: 'inEvidenza',
              title: 'In evidenza',
              type: 'boolean',
              initialValue: false,
              description: 'Riquadro blu, per l’opzione in offerta.',
            }),
          ],
          preview: {
            select: { title: 'nome', price: 'prezzo', note: 'nota' },
            prepare: ({ title, price, note }) => ({
              title: `${title ?? 'Quota'} · ${price ?? 0} €`,
              subtitle: note,
            }),
          },
        }),
      ],
    }),
    richTextField('corpo', 'Testo'),
    defineField({
      name: 'incluso',
      title: 'Cosa comprende la quota',
      type: 'array',
      description: 'Una riga per ogni cosa inclusa: maglietta, campo, spogliatoi…',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'aPagamento',
      title: 'Disponibile a pagamento',
      type: 'array',
      description: 'Esempio: tuta della società, body triathlon.',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'moduli',
      title: 'Moduli da scaricare',
      type: 'array',
      description: 'Compaiono nel riquadro "Da scaricare". Trascinali per cambiarne l’ordine.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'modulo',
          title: 'Modulo',
          fields: [
            defineField({ name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'file', title: 'File', type: 'file', validation: (r) => r.required() }),
          ],
          preview: {
            select: { title: 'titolo', filename: 'file.asset.originalFilename' },
            prepare: ({ title, filename }) => ({ title: title || 'Modulo', subtitle: filename }),
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Tesseramento' }) },
})
