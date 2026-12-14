import {defineArrayMember, defineField, defineType} from 'sanity'
import {testoRicco} from './shared'

export const stagioneGranPrix = defineType({
  name: 'stagioneGranPrix',
  title: 'Gran Prix - stagione',
  type: 'document',
  fields: [
    defineField({name: 'anno', title: 'Anno', type: 'number', validation: (r) => r.required().integer().min(2000).max(2100)}),
    defineField({name: 'dataInizio', title: 'Prima data valida', type: 'date', description: 'Esempio: 1 gennaio.', validation: (r) => r.required()}),
    defineField({name: 'dataFine', title: 'Ultima data valida', type: 'date', description: 'Esempio: 30 novembre.', validation: (r) => r.required()}),
    testoRicco('regolamento', 'Regolamento'),
    defineField({
      name: 'parametri',
      title: 'Come si calcolano i punti',
      type: 'object',
      description: 'Questi valori cambiano da un anno all’altro. Il sito li legge da qui.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'triathlonSprint', title: 'Triathlon sprint o duathlon', type: 'number', initialValue: 10}),
        defineField({name: 'triathlonOlimpico', title: 'Triathlon olimpico', type: 'number', initialValue: 20}),
        defineField({name: 'triathlon703', title: '70.3', type: 'number', initialValue: 50}),
        defineField({name: 'ironman', title: 'Ironman', type: 'number', initialValue: 100}),
        defineField({name: 'bonusGaraA', title: 'Bonus gara di società (A)', type: 'number', initialValue: 50}),
        defineField({
          name: 'bonusTraguardi',
          title: 'Bonus per numero di gare',
          type: 'array',
          description: 'Esempio: ogni 10 gare, 10 punti in più.',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'ogni', title: 'Ogni quante gare', type: 'number', validation: (r) => r.required().integer().min(1)}),
                defineField({name: 'punti', title: 'Punti in più', type: 'number', validation: (r) => r.required()}),
              ],
              preview: {select: {ogni: 'ogni', punti: 'punti'}, prepare: ({ogni, punti}) => ({title: `Ogni ${ogni} gare: +${punti} punti`})},
            }),
          ],
          initialValue: [
            {_type: 'object', _key: 'b10', ogni: 10, punti: 10},
            {_type: 'object', _key: 'b20', ogni: 20, punti: 20},
            {_type: 'object', _key: 'b30', ogni: 30, punti: 30},
          ],
        }),
      ],
    }),
    defineField({
      name: 'categorie',
      title: 'Categorie',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'codice', title: 'Codice', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'nataDal', title: 'Nati dall’anno', type: 'number'}),
            defineField({name: 'nataAl', title: 'Nati fino all’anno', type: 'number'}),
            defineField({name: 'soloDonne', title: 'Solo donne', type: 'boolean', initialValue: false}),
          ],
          preview: {select: {title: 'nome', subtitle: 'codice'}},
        }),
      ],
    }),
    defineField({
      name: 'podio',
      title: 'Podio finale (albo d’oro)',
      type: 'array',
      description: 'Si compila a fine stagione.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'categoria', title: 'Categoria', type: 'string', description: 'Esempio: assoluti, A, B, C, D, FiTri.', validation: (r) => r.required()}),
            defineField({name: 'posizione', title: 'Posizione', type: 'number', validation: (r) => r.required().integer().min(1).max(3)}),
            defineField({name: 'atleta', title: 'Atleta', type: 'reference', to: [{type: 'atleta'}], validation: (r) => r.required()}),
          ],
          preview: {select: {c: 'categoria', p: 'posizione', n: 'atleta.cognome'}, prepare: ({c, p, n}) => ({title: `${c} - ${p}°`, subtitle: n})},
        }),
      ],
    }),
  ],
  orderings: [{title: 'Anno', name: 'annoDesc', by: [{field: 'anno', direction: 'desc'}]}],
  preview: {select: {title: 'anno'}, prepare: ({title}) => ({title: `Gran Prix ${title}`})},
})
