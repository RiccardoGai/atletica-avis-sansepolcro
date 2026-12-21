import { defineField, defineType } from 'sanity'
import { richTextField } from './shared'

/** Youth section page: One document only. */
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
    defineField({ name: 'eta', title: 'Fasce di età', type: 'string' }),
    defineField({ name: 'luogo', title: 'Luogo di allenamento', type: 'string' }),
    defineField({ name: 'orari', title: 'Giorni e orari', type: 'text', rows: 3 }),
    defineField({ name: 'quota', title: 'Quota di iscrizione', type: 'string' }),
    richTextField('corpo', 'Testo'),
  ],
  preview: { prepare: () => ({ title: 'Settore giovanile' }) },
})
