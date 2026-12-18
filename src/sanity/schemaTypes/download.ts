import {defineField, defineType} from 'sanity'

export const downloadType = defineType({
  name: 'documento',
  title: 'Documento da scaricare',
  type: 'document',
  fields: [
    defineField({name: 'titolo', title: 'Titolo', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'file', title: 'File', type: 'file', validation: (r) => r.required()}),
    defineField({
      name: 'categoria',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          {title: 'Modulo di tesseramento', value: 'modulo'},
          {title: 'Statuto e regolamenti', value: 'statuto'},
          {title: 'Informativa privacy', value: 'privacy'},
          {title: 'Altro', value: 'altro'},
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({name: 'anno', title: 'Anno di riferimento', type: 'number'}),
  ],
  preview: {select: {title: 'titolo', subtitle: 'categoria'}},
})
