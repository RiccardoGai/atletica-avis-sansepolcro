import { defineArrayMember, defineField, defineType } from 'sanity'

/** Singleton: Gran Prix winners year by year. */
export const granPrixHallOfFameType = defineType({
  name: 'alboDoroGranPrix',
  title: 'Gran Prix - albo d’oro',
  type: 'document',
  fields: [
    defineField({
      name: 'anni',
      title: 'Vincitori',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'anno', title: 'Anno', type: 'number', validation: (r) => r.required().integer() }),
            defineField({ name: 'uomini', title: 'Vincitore', type: 'string' }),
            defineField({ name: 'donne', title: 'Vincitrice', type: 'string' }),
          ],
          preview: {
            select: { year: 'anno', men: 'uomini', women: 'donne' },
            prepare: ({ year, men, women }) => ({
              title: String(year ?? ''),
              subtitle: [men, women].filter(Boolean).join(' · '),
            }),
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Albo d’oro del Gran Prix' }) },
})
