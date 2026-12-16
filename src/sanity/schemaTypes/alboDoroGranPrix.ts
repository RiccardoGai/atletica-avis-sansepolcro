import {defineArrayMember, defineField, defineType} from 'sanity'

/** Documento unico: i vincitori del Gran Prix anno per anno. */
export const alboDoroGranPrix = defineType({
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
            defineField({name: 'anno', title: 'Anno', type: 'number', validation: (r) => r.required().integer()}),
            defineField({name: 'uomini', title: 'Vincitore', type: 'string'}),
            defineField({name: 'donne', title: 'Vincitrice', type: 'string'}),
          ],
          preview: {
            select: {anno: 'anno', uomini: 'uomini', donne: 'donne'},
            prepare: ({anno, uomini, donne}) => ({title: String(anno ?? ''), subtitle: [uomini, donne].filter(Boolean).join(' · ')}),
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Albo d’oro del Gran Prix'})},
})
