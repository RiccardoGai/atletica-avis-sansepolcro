import { defineField, defineType } from 'sanity'

/**
 * Warning: free Sanity datasets are public.
 * Never store date of birth, FIDAL photos, medical certificate expiry or other personal data here.
 */
export const athleteType = defineType({
  name: 'atleta',
  title: 'Atleta',
  type: 'document',
  description:
    'Informazioni degli atleti. I dati sono aggiornati automaticamente dalla pagina FIDAL. Da aggiungere eventuali atleti non competitivi manualmente.',
  fields: [
    defineField({
      name: 'cognome',
      title: 'Cognome',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'categoriaFidal',
      title: 'Categoria FIDAL',
      type: 'string',
      description: 'Esempio: SM40, SF, RF.',
    }),
    defineField({
      name: 'categoriaGranPrix',
      title: 'Categoria Gran Prix',
      type: 'string',
      options: {
        list: [
          { title: 'A', value: 'A' },
          { title: 'B', value: 'B' },
          { title: 'C', value: 'C' },
          { title: 'D (donne)', value: 'D' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'anno', title: 'Anno di tesseramento', type: 'number' }),
    defineField({
      name: 'attivo',
      title: 'Tesseramento attivo',
      type: 'boolean',
      initialValue: true,
      description:
        'Se attivo, l’atleta compare tra i tesserati sul sito. Se lo disattivi, passa tra gli ex tesserati e conserva gare e classifiche del Gran Prix. Per gli atleti importati, la sincronizzazione con FIDAL aggiorna questo campo automaticamente.',
    }),
  ],
  orderings: [
    {
      title: 'Cognome',
      name: 'cognome',
      by: [
        { field: 'cognome', direction: 'asc' },
        { field: 'nome', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { lastName: 'cognome', firstName: 'nome', category: 'categoriaFidal' },
    prepare: ({ lastName, firstName, category }) => ({
      title: `${lastName ?? ''} ${firstName ?? ''}`.trim(),
      subtitle: category,
    }),
  },
})
