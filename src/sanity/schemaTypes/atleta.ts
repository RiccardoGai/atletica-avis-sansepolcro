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
      description: 'Per chi non ha dato il consenso alla pubblicazione scrivere solo l’iniziale (esempio: R.). I dati di Sanity sono pubblici anche se il sito non li mostra.',
      validation: (r) => r.required(),
    }),
    defineField({name: 'nome', title: 'Nome', type: 'string', description: 'Come sopra: solo l’iniziale se manca il consenso.', validation: (r) => r.required()}),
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
    defineField({
      name: 'sezione',
      title: 'Sezione',
      type: 'string',
      options: {
        list: [
          {title: 'Atletica', value: 'atletica'},
          {title: 'Triathlon', value: 'triathlon'},
        ],
        layout: 'radio',
      },
      initialValue: 'atletica',
    }),
    defineField({name: 'anno', title: 'Anno di tesseramento', type: 'number'}),
  ],
  orderings: [{title: 'Cognome', name: 'cognome', by: [{field: 'cognome', direction: 'asc'}, {field: 'nome', direction: 'asc'}]}],
  preview: {
    select: {cognome: 'cognome', nome: 'nome', categoria: 'categoriaFidal'},
    prepare: ({cognome, nome, categoria}) => ({title: `${cognome ?? ''} ${nome ?? ''}`.trim(), subtitle: categoria}),
  },
})
