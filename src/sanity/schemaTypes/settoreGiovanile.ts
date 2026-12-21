import { defineField, defineType } from 'sanity'
import { richTextField } from './shared'

/** Youth section page: text only. One document only. */
export const settoreGiovanileType = defineType({
  name: 'settoreGiovanile',
  title: 'Settore giovanile',
  type: 'document',
  fields: [
    defineField({
      name: 'titolo',
      title: 'Titolo',
      type: 'string',
      initialValue: 'Settore giovanile',
    }),
    richTextField('corpo', 'Testo'),
  ],
  preview: { prepare: () => ({ title: 'Settore giovanile' }) },
})
