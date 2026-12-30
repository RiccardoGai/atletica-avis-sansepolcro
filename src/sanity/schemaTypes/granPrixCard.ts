import { defineArrayMember, defineField, defineType } from 'sanity'
import {
  completeParams,
  describeRace,
  isTriathlon,
  outsideSeason,
  RACE_TYPES,
  scoreCard,
  type RaceEntry,
  type StoredParams,
} from '../../lib/granPrix'

/** A race row as stored in Sanity (Italian field names). */
type StoredRace = {
  _key?: string
  gara?: string
  data?: string | null
  tipo?: string
  km?: number | null
  amica?: boolean
}

const toRaceEntry = (r: StoredRace): RaceEntry => ({
  race: r.gara,
  date: r.data,
  type: r.tipo,
  km: r.km,
  friendly: r.amica,
})

/** Point values as stored in the season (Italian field names). */
type StoredSeasonParams = Partial<
  Record<
    | 'triathlonSprint'
    | 'triathlonOlimpico'
    | 'triathlon703'
    | 'ironman'
    | 'puntiGaraA'
    | 'moltiplicatoreGaraAmica'
    | 'bonusOgniGare'
    | 'bonusPasso',
    number
  >
> & { triathlonDaPunti?: boolean }

const toParams = (p?: StoredSeasonParams): StoredParams => ({
  triathlonCounts: p?.triathlonDaPunti,
  triathlon: {
    sprint: p?.triathlonSprint,
    olympic: p?.triathlonOlimpico,
    half: p?.triathlon703,
    ironman: p?.ironman,
  },
  clubRacePoints: p?.puntiGaraA,
  friendlyRaceMultiplier: p?.moltiplicatoreGaraAmica,
  bonusEvery: p?.bonusOgniGare,
  bonusStep: p?.bonusPasso,
})

/**
 * Gran Prix card of one athlete for one season.
 * The editor looks up the athlete, adds the race (name, date, type, kilometres) and the site computes points, bonus and standings.
 */
export const granPrixCardType = defineType({
  name: 'granPrixAtleta',
  title: 'Gran Prix - scheda atleta',
  type: 'document',
  fields: [
    defineField({
      name: 'stagione',
      title: 'Stagione',
      type: 'reference',
      to: [{ type: 'stagioneGranPrix' }],
      options: { disableNew: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'atleta',
      title: 'Atleta',
      type: 'reference',
      to: [{ type: 'atleta' }],
      description: 'Scrivi il cognome per cercarlo.',
      options: { disableNew: true },
      validation: (r) =>
        r.required().custom(async (value, context) => {
          const athlete = (value as { _ref?: string } | undefined)?._ref
          const season = (context.document?.stagione as { _ref?: string } | undefined)?._ref
          if (!athlete || !season) return true
          const id = (context.document?._id ?? '').replace(/^drafts\./, '')
          const duplicates = await context
            .getClient({ apiVersion: '2026-12-01' })
            .fetch<number>(
              'count(*[_type == "granPrixAtleta" && stagione._ref == $season && atleta._ref == $athlete && !(_id in [$id, "drafts." + $id])])',
              { season, athlete, id },
            )
          return duplicates > 0 ? 'Questo atleta ha già una scheda in questa stagione: aggiungi le gare lì.' : true
        }),
    }),
    defineField({
      name: 'categoria',
      title: 'Categoria per questa stagione',
      type: 'string',
      options: { list: ['A', 'B', 'C', 'D'], layout: 'radio', direction: 'horizontal' },
      description: 'Lascia vuoto per usare quella dell’atleta. Serve solo per le eccezioni.',
    }),
    defineField({
      name: 'gare',
      title: 'Gare',
      type: 'array',
      description: 'Una riga per ogni gara o evento. I punti e il bonus li calcola il sito.',
      // Checked on the whole list, so the season is read once and not once per race.
      validation: (r) => [
        r.custom(async (value, context) => {
          const races = ((value ?? []) as StoredRace[]).filter((race) => race._key && isTriathlon(race.tipo))
          const season = (context.document?.stagione as { _ref?: string } | undefined)?._ref
          if (!races.length || !season) return true
          const counts = await context
            .getClient({ apiVersion: '2026-12-01' })
            .fetch<boolean | null>('*[_type == "stagioneGranPrix" && _id == $season][0].parametri.triathlonDaPunti', {
              season,
            })
          if (counts !== false) return true
          return races.map((race) => ({
            message: 'In questa stagione il triathlon non dà punti: contano solo le gare di corsa.',
            path: [{ _key: race._key! }, 'tipo'],
          }))
        }),
        r
          .custom(async (value, context) => {
            const races = ((value ?? []) as StoredRace[]).filter((race) => race._key && race.data)
            const season = (context.document?.stagione as { _ref?: string } | undefined)?._ref
            if (!races.length || !season) return true
            const dates = await context
              .getClient({ apiVersion: '2026-12-01' })
              .fetch<{ start?: string; end?: string } | null>(
                '*[_type == "stagioneGranPrix" && _id == $season][0]{"start": dataInizio, "end": dataFine}',
                { season },
              )
            const outside = races.filter((race) => outsideSeason(race.data, dates ?? {}))
            if (!outside.length) return true
            return outside.map((race) => ({
              message:
                'La data è fuori dal periodo valido della stagione. Controllala: la gara viene contata lo stesso.',
              path: [{ _key: race._key! }, 'data'],
            }))
          })
          .warning(),
      ],
      of: [
        defineArrayMember({
          type: 'object',
          name: 'garaGP',
          title: 'Gara',
          fields: [
            defineField({ name: 'gara', title: 'Gara', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'data', title: 'Data', type: 'date' }),
            defineField({
              name: 'tipo',
              title: 'Tipo',
              type: 'string',
              options: { list: RACE_TYPES, layout: 'dropdown' },
              initialValue: 'corsa',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'km',
              title: 'Chilometri',
              type: 'number',
              hidden: ({ parent }) => (parent as StoredRace | undefined)?.tipo !== 'corsa',
              validation: (r) =>
                r.custom((km, context) => {
                  const race = context.parent as StoredRace | undefined
                  if (race?.tipo === 'corsa' && (typeof km !== 'number' || km <= 0)) return 'Servono i chilometri.'
                  return true
                }),
            }),
            defineField({
              name: 'amica',
              title: 'Gara amica (B): punti raddoppiati',
              type: 'boolean',
              initialValue: false,
              hidden: ({ parent }) => (parent as StoredRace | undefined)?.tipo === 'garaA',
            }),
          ],
          preview: {
            select: { race: 'gara', date: 'data', type: 'tipo', km: 'km', friendly: 'amica' },
            prepare: (r: RaceEntry) => ({
              title: r.race ?? 'Gara',
              subtitle: [r.date, describeRace(r)].filter(Boolean).join(' · '),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      lastName: 'atleta.cognome',
      firstName: 'atleta.nome',
      year: 'stagione.anno',
      races: 'gare',
      params: 'stagione.parametri',
    },
    prepare: ({
      lastName,
      firstName,
      year,
      races,
      params,
    }: {
      lastName?: string
      firstName?: string
      year?: number
      races?: StoredRace[]
      params?: StoredSeasonParams
    }) => {
      const p = completeParams(toParams(params))
      const points = p ? `${scoreCard(races?.map(toRaceEntry), p).points} punti` : 'mancano i valori dei punti'
      return {
        title: `${lastName ?? ''} ${firstName ?? ''}`.trim() || 'Nuova scheda',
        subtitle: `${year ?? ''} · ${races?.length ?? 0} gare · ${points}`,
      }
    },
  },
})
