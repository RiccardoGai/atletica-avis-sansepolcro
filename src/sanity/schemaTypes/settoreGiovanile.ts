import { defineArrayMember, defineField, defineType } from 'sanity'
import { downloadsField, richTextField } from './shared'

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
    defineField({
      name: 'corsi',
      title: 'Corsi',
      type: 'array',
      description: 'Un riquadro per ogni gruppo di età. Trascinali per cambiarne l’ordine.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'corso',
          title: 'Corso',
          fields: [
            defineField({
              name: 'nome',
              title: 'Nome',
              type: 'string',
              description: 'Esempio: Scuola media.',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'eta',
              title: 'Anni di nascita',
              type: 'string',
              description: 'Esempio: Nati nel 2013, 2014 e 2015.',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'orari',
              title: 'Giorni e orari',
              type: 'text',
              rows: 2,
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'inizio',
              title: 'Inizio',
              type: 'string',
              description: 'Esempio: Da lunedì 7 settembre 2026.',
            }),
            defineField({ name: 'attivita', title: 'Cosa si fa', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'nome', subtitle: 'eta' } },
        }),
      ],
    }),
    defineField({ name: 'luogo', title: 'Luogo di allenamento', type: 'string' }),
    defineField({ name: 'quota', title: 'Quota di iscrizione', type: 'string' }),
    richTextField('corpo', 'Testo'),
    downloadsField('Volantini da scaricare'),
  ],
  preview: { prepare: () => ({ title: 'Settore giovanile' }) },
})
