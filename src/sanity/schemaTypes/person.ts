import {defineField, defineType} from 'sanity'

export const personType = defineType({
  name: 'persona',
  title: 'Persona (direttivo e tecnici)',
  type: 'document',
  fields: [
    defineField({name: 'nome', title: 'Nome e cognome', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'ruolo', title: 'Ruolo', type: 'string', description: 'Esempio: Presidente, Consigliere, Tecnico.', validation: (r) => r.required()}),
    defineField({name: 'ordine', title: 'Posizione nell’elenco', type: 'number', initialValue: 100}),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      description: 'Solo con il consenso della persona.',
      fields: [defineField({name: 'alt', title: 'Descrizione', type: 'string'})],
    }),
    defineField({name: 'contatto', title: 'Contatto (facoltativo)', type: 'string'}),
  ],
  orderings: [{title: 'Posizione', name: 'ordine', by: [{field: 'ordine', direction: 'asc'}]}],
  preview: {select: {title: 'nome', subtitle: 'ruolo', media: 'foto'}},
})
