import { defineArrayMember, defineField } from 'sanity'

/** Photo with a required description: needed for accessibility and to know what the image shows. */
export const photoField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Descrizione della foto',
        type: 'string',
        description: 'Una frase breve che dice cosa si vede. Esempio: "Le atlete alla partenza della Notturna".',
        validation: (rule) => rule.required().min(5).warning('Meglio una descrizione di almeno 5 caratteri'),
      }),
    ],
  })

/** Rich text with headings, lists, links and photos. */
export const richTextField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          { title: 'Testo', value: 'normal' },
          { title: 'Titolo', value: 'h2' },
          { title: 'Sottotitolo', value: 'h3' },
        ],
        lists: [
          { title: 'Elenco', value: 'bullet' },
          { title: 'Elenco numerato', value: 'number' },
        ],
        marks: {
          decorators: [
            { title: 'Grassetto', value: 'strong' },
            { title: 'Corsivo', value: 'em' },
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                defineField({
                  name: 'href',
                  type: 'url',
                  title: 'Indirizzo',
                  validation: (r) => r.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
                }),
              ],
            },
          ],
        },
      }),
      defineArrayMember({
        type: 'image',
        options: { hotspot: true },
        fields: [
          defineField({
            name: 'alt',
            title: 'Descrizione della foto',
            type: 'string',
            validation: (r) => r.required(),
          }),
          defineField({ name: 'didascalia', title: 'Didascalia', type: 'string' }),
        ],
      }),
    ],
  })

/** Article categories: Italian labels, values stored in Sanity. */
export const articleCategories = [
  { title: 'Società', value: 'societa' },
  { title: 'Gare', value: 'gare' },
  { title: 'Settore giovanile', value: 'giovanile' },
  { title: 'Triathlon', value: 'triathlon' },
]
