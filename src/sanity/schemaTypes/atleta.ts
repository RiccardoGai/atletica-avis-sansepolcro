import {defineField, defineType} from 'sanity'

/**
 * Attenzione: i dataset gratuiti di Sanity sono pubblici.
 * Qui non vanno mai data di nascita, foto FIDAL, scadenza del certificato medico o altri dati personali.
 */
export const atleta = defineType({
  name: 'atleta',
  title: 'Atleta',
  type: 'document',
  fields: [
    defineField({
      name: 'cognome',
      title: 'Cognome',
      type: 'string',
      description: 'Come nell’elenco FIDAL. I dati di Sanity sono pubblici: niente date di nascita o dati sanitari.',
      validation: (r) => r.required(),
    }),
    defineField({name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'categoriaFidal', title: 'Categoria FIDAL', type: 'string', description: 'Esempio: SM40, SF, RF.'}),
    defineField({
      name: 'categoriaGranPrix',
      title: 'Categoria Gran Prix',
      type: 'string',
      options: {
        list: [
          {title: 'A', value: 'A'},
          {title: 'B', value: 'B'},
          {title: 'C', value: 'C'},
          {title: 'D (donne)', value: 'D'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'anno', title: 'Anno di tesseramento', type: 'number'}),
    defineField({
      name: 'attivo',
      title: 'Tesserato in questa stagione',
      type: 'boolean',
      initialValue: true,
      description: 'Se è spento l’atleta non compare nell’elenco del sito, ma resta nelle classifiche del Gran Prix. Lo aggiorna anche il comando npm run tesserati.',
    }),
  ],
  orderings: [{title: 'Cognome', name: 'cognome', by: [{field: 'cognome', direction: 'asc'}, {field: 'nome', direction: 'asc'}]}],
  preview: {
    select: {cognome: 'cognome', nome: 'nome', categoria: 'categoriaFidal'},
    prepare: ({cognome, nome, categoria}) => ({title: `${cognome ?? ''} ${nome ?? ''}`.trim(), subtitle: categoria}),
  },
})
