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
        defineField({name: 'bonusGaraA', title: 'Bonus gara di società (gara A)', type: 'number', initialValue: 50}),
        defineField({
          name: 'moltiplicatoreGaraAmica',
          title: 'Moltiplicatore gara amica (gara B)',
          type: 'number',
          initialValue: 2,
          description: '2 = punti raddoppiati.',
        }),
        defineField({
          name: 'bonusOgniGare',
          title: 'Bonus: ogni quante gare',
          type: 'number',
          initialValue: 10,
          description: 'Con 10: a 10 gare +10 punti, a 20 gare altri +20, a 30 gare altri +30 e così via.',
        }),
        defineField({name: 'bonusPasso', title: 'Bonus: punti del primo traguardo', type: 'number', initialValue: 10}),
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
          ],
          preview: {select: {title: 'nome', subtitle: 'codice'}},
        }),
      ],
    }),
    defineField({
      name: 'classificaFinale',
      title: 'Classifica finale (stagioni passate)',
      type: 'array',
      description: 'Solo per le stagioni chiuse riprese dal vecchio sito. Se è compilata, il sito mostra questa invece di calcolarla dalle gare.',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'atleta', title: 'Atleta', type: 'reference', to: [{type: 'atleta'}], validation: (r) => r.required()}),
            defineField({
              name: 'categoria',
              title: 'Categoria',
              type: 'string',
              options: {list: ['A', 'B', 'C', 'D']},
            }),
            defineField({name: 'punti', title: 'Punti', type: 'number', validation: (r) => r.required()}),
            defineField({name: 'gare', title: 'Gare', type: 'number'}),
          ],
          preview: {
            select: {cognome: 'atleta.cognome', nome: 'atleta.nome', punti: 'punti', categoria: 'categoria'},
            prepare: ({cognome, nome, punti, categoria}) => ({title: `${cognome ?? ''} ${nome ?? ''}`.trim(), subtitle: `${punti} punti · ${categoria ?? ''}`}),
          },
        }),
      ],
    }),
    defineField({
      name: 'podio',
      title: 'Podio finale',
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
