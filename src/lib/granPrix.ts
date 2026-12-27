/**
 * Club Gran Prix scoring.
 * Pure functions: no Sanity access, so they can be tested.
 *
 * Each athlete has one card per season listing their races. Rules (2026 regulations):
 * - running: one point per kilometre. Up to ,5 rounds down (10.5 km = 10), from ,6 rounds up (10.6 km = 11);
 * - triathlon: sprint and duathlon 10, olympic 20, 70.3 50, Ironman 100 (values read from the season in Sanity);
 * - club race (race A: Notturna, Cross sotto le Mura, Triathlon Altotevere): 50 fixed points, for runners and organisers;
 * - friendly race (race B): race points doubled;
 * - bonus for number of races: at 10 races +10, at 20 another +20, at 30 another +30 and so on. Every card row counts as a race.
 */

/** Race types. The values are stored in Sanity, so they stay in Italian. */
export type RaceType = 'corsa' | 'garaA' | 'triathlonSprint' | 'triathlonOlimpico' | 'triathlon703' | 'ironman'

/** Race types with their Italian labels (shown in the Studio and on the site). */
export const RACE_TYPES: { value: RaceType; title: string }[] = [
  { value: 'corsa', title: 'Corsa (chilometri)' },
  { value: 'garaA', title: 'Gara di società (A), anche da organizzatore' },
  { value: 'triathlonSprint', title: 'Triathlon sprint o duathlon' },
  { value: 'triathlonOlimpico', title: 'Triathlon olimpico' },
  { value: 'triathlon703', title: 'Triathlon 70.3' },
  { value: 'ironman', title: 'Ironman' },
]

export type ScoringParams = {
  sprintTriathlon?: number
  olympicTriathlon?: number
  halfIronman?: number
  ironman?: number
  clubRacePoints?: number
  friendlyRaceMultiplier?: number
  bonusEvery?: number
  bonusStep?: number
}

export type GpAthlete = {
  _id: string
  lastName?: string
  firstName?: string
  gpCategory?: string | null
}

export type RaceEntry = {
  _key?: string
  race?: string
  date?: string | null
  type?: RaceType | string
  km?: number | null
  friendly?: boolean
}

export type SeasonCard = {
  _id: string
  athlete?: GpAthlete | null
  /** Category for this season; when missing, the athlete's own category applies. */
  category?: string | null
  races?: RaceEntry[] | null
}

export type ScoredRace = RaceEntry & { points: number }

export type StandingsRow = {
  position: number
  athlete: GpAthlete
  points: number
  races: number
  bonus: number
  details: ScoredRace[]
}

export const DEFAULT_PARAMS: Required<ScoringParams> = {
  sprintTriathlon: 10,
  olympicTriathlon: 20,
  halfIronman: 50,
  ironman: 100,
  clubRacePoints: 50,
  friendlyRaceMultiplier: 2,
  bonusEvery: 10,
  bonusStep: 10,
}

export function completeParams(p?: ScoringParams | null): Required<ScoringParams> {
  const value = (v: number | undefined, fallback: number) =>
    typeof v === 'number' && Number.isFinite(v) ? v : fallback
  return {
    sprintTriathlon: value(p?.sprintTriathlon, DEFAULT_PARAMS.sprintTriathlon),
    olympicTriathlon: value(p?.olympicTriathlon, DEFAULT_PARAMS.olympicTriathlon),
    halfIronman: value(p?.halfIronman, DEFAULT_PARAMS.halfIronman),
    ironman: value(p?.ironman, DEFAULT_PARAMS.ironman),
    clubRacePoints: value(p?.clubRacePoints, DEFAULT_PARAMS.clubRacePoints),
    friendlyRaceMultiplier: value(p?.friendlyRaceMultiplier, DEFAULT_PARAMS.friendlyRaceMultiplier),
    bonusEvery: value(p?.bonusEvery, DEFAULT_PARAMS.bonusEvery),
    bonusStep: value(p?.bonusStep, DEFAULT_PARAMS.bonusStep),
  }
}

/** Points for a running race: up to ,5 rounds down, from ,6 rounds up. */
export function kmPoints(km: number): number {
  if (!Number.isFinite(km) || km <= 0) return 0
  const whole = Math.floor(km)
  const tenths = Math.round((km - whole) * 10)
  return tenths <= 5 ? whole : whole + 1
}

/** Points for one card row. */
export function racePoints(race: RaceEntry, params?: ScoringParams | null): number {
  const p = completeParams(params)
  const x = race.friendly ? p.friendlyRaceMultiplier : 1
  switch (race.type) {
    case 'corsa':
      return kmPoints(race.km ?? 0) * x
    case 'garaA':
      return p.clubRacePoints
    case 'triathlonSprint':
      return p.sprintTriathlon * x
    case 'triathlonOlimpico':
      return p.olympicTriathlon * x
    case 'triathlon703':
      return p.halfIronman * x
    case 'ironman':
      return p.ironman * x
    default:
      return 0
  }
}

/** Bonus for number of races: at 10 races +10, at 20 another +20, at 30 another +30 and so on. */
export function milestoneBonus(races: number, params?: ScoringParams | null): number {
  const p = completeParams(params)
  if (p.bonusEvery <= 0) return 0
  const milestones = Math.floor(races / p.bonusEvery)
  return (p.bonusStep * milestones * (milestones + 1)) / 2
}

/** Card total: race points, bonus and row-by-row details. */
export function scoreCard(races: RaceEntry[] | null | undefined, params?: ScoringParams | null) {
  const p = completeParams(params)
  const details: ScoredRace[] = (races ?? []).map((r) => ({ ...r, points: racePoints(r, p) }))
  const bonus = milestoneBonus(details.length, p)
  const points = details.reduce((sum, r) => sum + r.points, 0) + bonus
  return { points, races: details.length, bonus, details }
}

/** Overall standings from the season's cards. Equal points share the same position. */
export function computeStandings(cards: SeasonCard[], params?: ScoringParams | null): StandingsRow[] {
  const rows = cards
    .filter((c) => c.athlete?._id)
    .map((c) => {
      const athlete = { ...c.athlete!, gpCategory: c.category || c.athlete!.gpCategory || null }
      return { athlete, ...scoreCard(c.races, params) }
    })
    .filter((r) => r.races > 0)
  rows.sort((a, b) => b.points - a.points || fullName(a.athlete).localeCompare(fullName(b.athlete), 'it'))
  return withPositions(rows)
}

/** Standings for one category (A, B, C, D), with positions recalculated. */
export function categoryStandings(standings: StandingsRow[], category: string): StandingsRow[] {
  return withPositions(standings.filter((r) => r.athlete.gpCategory === category))
}

function withPositions(rows: Omit<StandingsRow, 'position'>[]): StandingsRow[] {
  const list: StandingsRow[] = []
  rows.forEach((row, i) => {
    const previous = list[i - 1]
    const position = previous && previous.points === row.points ? previous.position : i + 1
    list.push({ ...row, position })
  })
  return list
}

/** True when a race date (YYYY-MM-DD) falls outside the season. Only used to warn the editor: it does not change the points. */
export function outsideSeason(
  date: string | null | undefined,
  season: { start?: string | null; end?: string | null },
): boolean {
  if (!date) return false
  return Boolean((season.start && date < season.start) || (season.end && date > season.end))
}

export function fullName(athlete: GpAthlete): string {
  return `${athlete.lastName ?? ''} ${athlete.firstName ?? ''}`.trim()
}

/** Short Italian description of a row: "12 km", "Gara di società", "Triathlon olimpico"… */
export function describeRace(race: RaceEntry): string {
  const friendly = race.friendly ? ' · gara amica' : ''
  if (race.type === 'corsa') return `${String(race.km ?? 0).replace('.', ',')} km${friendly}`
  if (race.type === 'garaA') return 'Gara di società'
  const type = RACE_TYPES.find((t) => t.value === race.type)
  return `${type?.title ?? ''}${friendly}`
}
