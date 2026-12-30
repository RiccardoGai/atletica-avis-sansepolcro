import { defineArrayMember, defineField, defineType } from 'sanity'
import { richTextField } from './shared'

const triathlonCounts = (parent: unknown) =>
  Boolean((parent as { triathlonDaPunti?: boolean } | undefined)?.triathlonDaPunti)

/** Shown and required only in the seasons where triathlon gives points. */
const triathlonField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'number',
    hidden: ({ parent }) => !triathlonCounts(parent),
    validation: (r) =>
      r.custom((value, { parent }) => (triathlonCounts(parent) && value === undefined ? 'Serve il punteggio.' : true)),
  })

/** Gran Prix season: dates, regulations and point values. The races live in the athletes' cards. */
export const granPrixSeasonType = defineType({
  name: 'stagioneGranPrix',
  title: 'Gran Prix - stagione',
  type: 'document',
  fields: [
    defineField({
      name: 'anno',
      title: 'Anno',
      type: 'number',
      validation: (r) => r.required().integer().min(2000).max(2100),
    }),
    defineField({
      name: 'dataInizio',
      title: 'Prima data valida',
      type: 'date',
      description:
        'Esempio: 1 gennaio. Se una gara ha una data fuori dal periodo, la scheda dell’atleta mostra un avviso.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'dataFine',
      title: 'Ultima data valida',
      type: 'date',
      description: 'Esempio: 30 novembre. Dopo questa data il sito mostra la classifica come finale.',
      validation: (r) => r.required(),
    }),
    richTextField('regolamento', 'Regolamento'),
    defineField({
      name: 'parametri',
      title: 'Come si calcolano i punti',
      type: 'object',
      description:
        'Questi valori possono cambiare da un anno all’altro. Il sito li legge da qui: se ne manca uno la classifica non viene mostrata.',
      options: { collapsible: true, collapsed: true },
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'triathlonDaPunti',
          title: 'Il triathlon dà punti',
          type: 'boolean',
          initialValue: false,
          description: 'Fino al 2026 sì. Dal 2027 contano solo le gare di corsa.',
          validation: (r) => r.required(),
        }),
        triathlonField('triathlonSprint', 'Triathlon sprint o duathlon'),
        triathlonField('triathlonOlimpico', 'Triathlon olimpico'),
        triathlonField('triathlon703', '70.3'),
        triathlonField('ironman', 'Ironman'),
        defineField({
          name: 'puntiGaraA',
          title: 'Gara di società (A): punti fissi',
          type: 'number',
          initialValue: 50,
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'moltiplicatoreGaraAmica',
          title: 'Gara amica (B): moltiplicatore',
          type: 'number',
          initialValue: 2,
          validation: (r) => r.required(),
          description: '2 = punti raddoppiati.',
        }),
        defineField({
          name: 'bonusOgniGare',
          title: 'Bonus: ogni quante gare',
          type: 'number',
          initialValue: 10,
          validation: (r) => r.required(),
          description: 'Con 10: a 10 gare +10 punti, a 20 gare altri +20, a 30 gare altri +30 e così via.',
        }),
        defineField({
          name: 'bonusPasso',
          title: 'Bonus: punti del primo traguardo',
          type: 'number',
          initialValue: 10,
          validation: (r) => r.required(),
        }),
      ],
    }),
    defineField({
      name: 'categorie',
      title: 'Categorie',
      type: 'array',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'codice', title: 'Codice', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'nome', subtitle: 'codice' } },
        }),
      ],
    }),
  ],
  orderings: [{ title: 'Anno', name: 'annoDesc', by: [{ field: 'anno', direction: 'desc' }] }],
  preview: { select: { title: 'anno' }, prepare: ({ title }) => ({ title: `Gran Prix ${title}` }) },
})
