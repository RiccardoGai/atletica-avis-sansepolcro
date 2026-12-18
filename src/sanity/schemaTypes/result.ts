import {defineField, defineType} from 'sanity'
import {richTextField} from './shared'

export const resultType = defineType({
  name: 'risultato',
  title: 'Risultato',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', description: 'Esempio: "5° Cross sotto le Mura - Classifiche"', validation: (r) => r.required()}),
    defineField({name: 'anno', title: 'Anno', type: 'number', validation: (r) => r.required().integer().min(2000).max(2100)}),
    defineField({name: 'file', title: 'File dei risultati', type: 'file', description: 'PDF o altro file con la classifica.'}),
    defineField({name: 'linkEsterno', title: 'Link ai risultati', type: 'url', description: 'In alternativa al file.'}),
    richTextField('corpo', 'Classifica scritta qui (facoltativo)'),
  ],
  validation: (rule) =>
    rule.custom((doc) =>
      doc?.file || doc?.linkEsterno || (Array.isArray(doc?.corpo) && doc.corpo.length > 0)
        ? true
        : 'Serve un file, un link oppure il testo della classifica.',
    ),
  orderings: [{title: 'Anno, più recenti prima', name: 'annoDesc', by: [{field: 'anno', direction: 'desc'}]}],
  preview: {select: {title: 'titolo', subtitle: 'anno'}, prepare: ({title, subtitle}) => ({title, subtitle: String(subtitle ?? '')})},
})
