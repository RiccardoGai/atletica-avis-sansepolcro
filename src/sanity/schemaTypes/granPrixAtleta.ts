import {defineArrayMember, defineField, defineType} from 'sanity'
import {calcolaScheda, descriviRiga, puntiRiga, TIPI_GARA, type RigaGara} from '../../lib/granprix'

/**
 * Scheda Gran Prix di un atleta per una stagione.
 * L'operatore cerca l'atleta, aggiunge la gara (nome, data, tipo, chilometri) e il sito calcola punti, bonus e classifica.
 */
export const granPrixAtleta = defineType({
  name: 'granPrixAtleta',
  title: 'Gran Prix - scheda atleta',
  type: 'document',
  fields: [
    defineField({
      name: 'stagione',
      title: 'Stagione',
      type: 'reference',
      to: [{type: 'stagioneGranPrix'}],
      options: {disableNew: true},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'atleta',
      title: 'Atleta',
      type: 'reference',
      to: [{type: 'atleta'}],
      description: 'Scrivi il cognome per cercarlo.',
      options: {disableNew: true},
      validation: (r) =>
        r.required().custom(async (valore, context) => {
          const atleta = (valore as {_ref?: string} | undefined)?._ref
          const stagione = (context.document?.stagione as {_ref?: string} | undefined)?._ref
          if (!atleta || !stagione) return true
          const id = (context.document?._id ?? '').replace(/^drafts\./, '')
          const doppie = await context
            .getClient({apiVersion: '2026-12-01'})
            .fetch<number>(
              'count(*[_type == "granPrixAtleta" && stagione._ref == $stagione && atleta._ref == $atleta && !(_id in [$id, "drafts." + $id])])',
              {stagione, atleta, id},
            )
          return doppie > 0 ? 'Questo atleta ha già una scheda in questa stagione: aggiungi le gare lì.' : true
        }),
    }),
    defineField({
      name: 'categoria',
      title: 'Categoria per questa stagione',
      type: 'string',
      options: {list: ['A', 'B', 'C', 'D'], layout: 'radio', direction: 'horizontal'},
      description: 'Lascia vuoto per usare quella dell’atleta. Serve solo per le eccezioni.',
    }),
    defineField({
      name: 'gare',
      title: 'Gare',
      type: 'array',
      description: 'Una riga per ogni gara o evento. I punti e il bonus li calcola il sito.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'garaGP',
          title: 'Gara',
          fields: [
            defineField({name: 'gara', title: 'Gara', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'data', title: 'Data', type: 'date'}),
            defineField({
              name: 'tipo',
              title: 'Tipo',
              type: 'string',
              options: {list: TIPI_GARA, layout: 'dropdown'},
              initialValue: 'corsa',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'km',
              title: 'Chilometri',
              type: 'number',
              hidden: ({parent}) => (parent as RigaGara | undefined)?.tipo !== 'corsa',
              validation: (r) =>
                r.custom((km, context) => {
                  const riga = context.parent as RigaGara | undefined
                  if (riga?.tipo === 'corsa' && (typeof km !== 'number' || km <= 0)) return 'Servono i chilometri.'
                  return true
                }),
            }),
            defineField({
              name: 'amica',
              title: 'Gara amica (B): punti raddoppiati',
              type: 'boolean',
              initialValue: false,
              hidden: ({parent}) => (parent as RigaGara | undefined)?.tipo === 'garaA',
            }),
          ],
          preview: {
            select: {gara: 'gara', data: 'data', tipo: 'tipo', km: 'km', amica: 'amica'},
            prepare: (r: RigaGara) => ({
              title: `${r.gara ?? 'Gara'} · ${puntiRiga(r)} punti`,
              subtitle: [r.data, descriviRiga(r)].filter(Boolean).join(' · '),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {cognome: 'atleta.cognome', nome: 'atleta.nome', anno: 'stagione.anno', gare: 'gare'},
    prepare: ({cognome, nome, anno, gare}: {cognome?: string; nome?: string; anno?: number; gare?: RigaGara[]}) => {
      const s = calcolaScheda(gare)
      return {
        title: `${cognome ?? ''} ${nome ?? ''}`.trim() || 'Nuova scheda',
        subtitle: `${anno ?? ''} · ${s.gare} gare · ${s.punti} punti`,
      }
    },
  },
})
