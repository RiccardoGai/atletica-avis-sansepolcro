import {defineArrayMember, defineField, defineType} from 'sanity'

export const garaGranPrix = defineType({
  name: 'garaGranPrix',
  title: 'Gran Prix - gara',
  type: 'document',
  fields: [
    defineField({name: 'stagione', title: 'Stagione', type: 'reference', to: [{type: 'stagioneGranPrix'}], validation: (r) => r.required()}),
    defineField({name: 'nome', title: 'Nome della gara', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'data', title: 'Data', type: 'date', validation: (r) => r.required()}),
    defineField({
      name: 'disciplina',
      title: 'Tipo di gara',
      type: 'string',
      options: {
        list: [
          {title: 'Corsa (chilometri)', value: 'corsa'},
          {title: 'Triathlon sprint o duathlon', value: 'triathlonSprint'},
          {title: 'Triathlon olimpico', value: 'triathlonOlimpico'},
          {title: '70.3', value: 'triathlon703'},
          {title: 'Ironman', value: 'ironman'},
        ],
      },
      initialValue: 'corsa',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'km',
      title: 'Chilometri',
      type: 'number',
      description: 'Il punteggio è uguale ai chilometri, arrotondati.',
      hidden: ({parent}) => parent?.disciplina !== 'corsa',
      validation: (r) =>
        r.custom((value, context) => {
          const parent = context.parent as {disciplina?: string} | undefined
          if (parent?.disciplina === 'corsa' && (typeof value !== 'number' || value <= 0)) return 'Servono i chilometri della gara.'
          return true
        }),
    }),
    defineField({
      name: 'garaDiSocieta',
      title: 'Gara di società (A)',
      type: 'boolean',
      initialValue: false,
      description: 'Notturna, Cross sotto le Mura, Triathlon Altotevere: danno il bonus.',
    }),
    defineField({
      name: 'garaAmica',
      title: 'Gara amica (B)',
      type: 'boolean',
      initialValue: false,
      description: 'Le gare amiche indicate dal direttivo: punti raddoppiati.',
    }),
    defineField({
      name: 'partecipanti',
      title: 'Partecipanti',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'atleta', title: 'Atleta', type: 'reference', to: [{type: 'atleta'}], validation: (r) => r.required()}),
            defineField({
              name: 'ruolo',
              title: 'Ruolo',
              type: 'string',
              options: {
                list: [
                  {title: 'Atleta', value: 'atleta'},
                  {title: 'Organizzatore', value: 'organizzatore'},
                ],
                layout: 'radio',
              },
              initialValue: 'atleta',
              validation: (r) => r.required(),
            }),
          ],
          preview: {select: {n: 'atleta.cognome', m: 'atleta.nome', r: 'ruolo'}, prepare: ({n, m, r}) => ({title: `${n ?? ''} ${m ?? ''}`.trim(), subtitle: r})},
        }),
      ],
    }),
  ],
  orderings: [{title: 'Data', name: 'dataDesc', by: [{field: 'data', direction: 'desc'}]}],
  preview: {select: {title: 'nome', subtitle: 'data'}},
})
